import React, { useState, useEffect } from 'react';
import MessageList from '../Chat/MessageList';
import MessageInput from '../Chat/MessageInput';
import { ChevronLeft, Phone, Video, MoreVertical } from 'lucide-react';

const ChatWindow = ({ conversation, onBack }) => {
  const [otherUser, setOtherUser] = useState(null);

  useEffect(() => {
    if (conversation?.participants) {
      const userId = localStorage.getItem('userId');
      const other = conversation.participants.find((p) => p._id !== userId);
      setOtherUser(other);
    }
  }, [conversation]);

  if (!conversation) {
    return (
      <div className="flex items-center justify-center h-full text-gray-500">
        <p>Select a conversation to start chatting</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-800">
      {/* Header */}
      <div className="border-b border-gray-200 dark:border-gray-700 p-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="lg:hidden p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
          >
            <ChevronLeft size={24} />
          </button>

          {otherUser?.avatar ? (
            <img
              src={otherUser.avatar}
              alt={otherUser.username}
              className="w-12 h-12 rounded-full object-cover"
            />
          ) : (
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-500"></div>
          )}

          <div>
            <h2 className="font-bold text-gray-900 dark:text-white">
              {otherUser?.username}
            </h2>
            <p className="text-sm text-gray-500">
              {otherUser?.status === 'online' ? (
                <span className="text-green-500">● Online</span>
              ) : (
                <span className="text-gray-500">● Offline</span>
              )}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition">
            <Phone size={24} className="text-gray-600 dark:text-gray-400" />
          </button>
          <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition">
            <Video size={24} className="text-gray-600 dark:text-gray-400" />
          </button>
          <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition">
            <MoreVertical size={24} className="text-gray-600 dark:text-gray-400" />
          </button>
        </div>
      </div>

      {/* Messages */}
      <MessageList conversationId={conversation._id} />

      {/* Input */}
      <MessageInput conversationId={conversation._id} />
    </div>
  );
};

export default ChatWindow;
