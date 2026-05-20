import React, { useState } from 'react';
import { Search, Plus, MessageCircle } from 'lucide-react';
import { userAPI, conversationAPI } from '../../utils/api';
import toast from 'react-hot-toast';

const UsersList = ({ onSelectUser }) => {
  const [users, setUsers] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSearch = async (query) => {
    setSearchQuery(query);
    if (!query) {
      setUsers([]);
      return;
    }

    setLoading(true);
    try {
      const response = await userAPI.searchUsers(query);
      setUsers(response.data.data);
    } catch (error) {
      toast.error('Failed to search users');
    } finally {
      setLoading(false);
    }
  };

  const handleStartConversation = async (userId) => {
    try {
      const response = await conversationAPI.createOrGet(userId);
      onSelectUser(response.data.data);
      setSearchQuery('');
      setUsers([]);
    } catch (error) {
      toast.error('Failed to start conversation');
    }
  };

  return (
    <div className="border-b border-gray-200 dark:border-gray-700 p-4">
      <div className="relative mb-4">
        <Search className="absolute left-3 top-3 text-gray-400" size={20} />
        <input
          type="text"
          placeholder="Search users..."
          value={searchQuery}
          onChange={(e) => handleSearch(e.target.value)}
          className="input-base pl-10"
        />
      </div>

      {users.length > 0 && (
        <div className="max-h-96 overflow-y-auto space-y-2">
          {users.map((user) => (
            <div
              key={user._id}
              className="flex items-center justify-between p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg cursor-pointer transition"
            >
              <div className="flex items-center gap-3 flex-1">
                {user.avatar ? (
                  <img
                    src={user.avatar}
                    alt={user.username}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-400 to-purple-500"></div>
                )}
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">
                    {user.username}
                  </p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">{user.email}</p>
                </div>
              </div>
              <button
                onClick={() => handleStartConversation(user._id)}
                className="p-2 hover:bg-blue-100 dark:hover:bg-blue-900 rounded-lg transition"
              >
                <MessageCircle size={20} className="text-blue-500" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default UsersList;
