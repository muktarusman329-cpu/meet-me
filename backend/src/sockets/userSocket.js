import User from '../models/User.js';

export const setupUserSocket = (io) => {
  io.on('connection', (socket) => {
    // User comes online
    socket.on('user_online', async (userId) => {
      try {
        await User.findByIdAndUpdate(userId, {
          status: 'online',
          lastSeen: new Date(),
        });
        io.emit('user_status_update', {
          userId,
          status: 'online',
        });
        console.log(`🟢 User ${userId} is online`);
      } catch (error) {
        console.error('Error updating user status:', error);
      }
    });

    // User goes offline
    socket.on('user_offline', async (userId) => {
      try {
        await User.findByIdAndUpdate(userId, {
          status: 'offline',
          lastSeen: new Date(),
        });
        io.emit('user_status_update', {
          userId,
          status: 'offline',
        });
        console.log(`🔴 User ${userId} is offline`);
      } catch (error) {
        console.error('Error updating user status:', error);
      }
    });

    // User is away
    socket.on('user_away', async (userId) => {
      try {
        await User.findByIdAndUpdate(userId, {
          status: 'away',
        });
        io.emit('user_status_update', {
          userId,
          status: 'away',
        });
        console.log(`🟡 User ${userId} is away`);
      } catch (error) {
        console.error('Error updating user status:', error);
      }
    });
  });
};

export default setupUserSocket;
