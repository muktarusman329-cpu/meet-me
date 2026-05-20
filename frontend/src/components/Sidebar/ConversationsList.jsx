import React, { useEffect, useState } from 'react';
import { conversationAPI } from '../../utils/api';
import toast from 'react-hot-toast';
import { formatDistanceToNow } from 'date-fns';
import { Check, CheckCheck } from 'lucide-react';

const ConversationsList = ({ onSelectConversation, currentConversation }) => {
  const [conversations, setConversations] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchConversations();
  }, []);

  const fetchConversations = async () => {
    setLoading(true);
    try {
      const response = await conversationAPI.getAll();
      setConversations(response.data.data);
    } catch (error) {
      toast.error('Failed to load conversations');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto">
      {conversations.length === 0 ? (
        <div className="flex items-center justify-center h-full text-gray-500">
          <p>No conversations yet</p>
        </div>
      ) : (
        conversations.map((conversation) => {
          const otherUser = conversation.participants.find((p) => p._id !== localStorage.getItem('userId'));
          const lastMessage = conversation.lastMessage;

          return (
            <div
              key={conversation._id}
              onClick={() => onSelectConversation(conversation)}
              className={`p-3 border-b border-gray-200 dark:border-gray-700 cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition ${
                currentConversation?._id === conversation._id
                  ? 'bg-blue-50 dark:bg-blue-900/20'
                  : ''
              }`}
            >
              <div className="flex items-start gap-3">
                {otherUser?.avatar ? (
                  <img
                    src={otherUser.avatar}
                    alt={otherUser.username}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-purple-500"></div>
                )}
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-gray-900 dark:text-white truncate">
                    {otherUser?.username}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400 truncate">
                    {lastMessage?.content || 'No messages yet'}
                  </p>
                  {lastMessage && (
                    <p className="text-xs text-gray-500 dark:text-gray-500 mt-1">
                      {formatDistanceToNow(new Date(lastMessage.createdAt), { addSuffix: true })}
                    </p>
                  )}
                </div>
                {lastMessage && !lastMessage.isRead && (
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                )}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
};

export default ConversationsList;
