import Message from '../models/Message.js';

export const setupMessageSocket = (io) => {
  io.on('connection', (socket) => {
    console.log(`📱 User connected: ${socket.id}`);

    // Join conversation room
    socket.on('join_room', (conversationId) => {
      socket.join(`conversation_${conversationId}`);
      console.log(`👤 User ${socket.id} joined room: conversation_${conversationId}`);
    });

    // Leave conversation room
    socket.on('leave_room', (conversationId) => {
      socket.leave(`conversation_${conversationId}`);
      console.log(`👤 User ${socket.id} left room: conversation_${conversationId}`);
    });

    // Send message
    socket.on('send_message', async (data) => {
      try {
        const { conversationId, message } = data;
        io.to(`conversation_${conversationId}`).emit('receive_message', message);
        console.log(`💬 Message sent in ${conversationId}`);
      } catch (error) {
        console.error('Error sending message:', error);
      }
    });

    // Typing indicator
    socket.on('typing', (data) => {
      const { conversationId, userId, username } = data;
      socket.to(`conversation_${conversationId}`).emit('user_typing', {
        userId,
        username,
      });
    });

    // Stop typing
    socket.on('stop_typing', (data) => {
      const { conversationId, userId } = data;
      socket.to(`conversation_${conversationId}`).emit('user_stopped_typing', {
        userId,
      });
    });

    // Mark message as read
    socket.on('message_read', (data) => {
      const { conversationId, messageId } = data;
      socket.to(`conversation_${conversationId}`).emit('message_read_receipt', {
        messageId,
      });
    });

    // Disconnect
    socket.on('disconnect', () => {
      console.log(`📴 User disconnected: ${socket.id}`);
    });
  });
};

export default setupMessageSocket;
