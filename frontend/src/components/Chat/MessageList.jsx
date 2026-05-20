import React, { useEffect, useState, useRef } from 'react';
import { messageAPI, conversationAPI } from '../../utils/api';
import { useSocket } from '../../hooks/useSocket';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';
import { formatDistanceToNow } from 'date-fns';
import { Check, CheckCheck, Trash2, Edit2 } from 'lucide-react';

const MessageList = ({ conversationId, onMessageReceive }) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editContent, setEditContent] = useState('');
  const messagesEndRef = useRef(null);
  const socket = useSocket();
  const { user } = useAuth();

  useEffect(() => {
    if (conversationId) {
      fetchMessages();
    }
  }, [conversationId]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (!socket) return;

    socket.on('receive_message', (message) => {
      setMessages((prev) => [...prev, message]);
      onMessageReceive?.(message);
    });

    return () => {
      socket.off('receive_message');
    };
  }, [socket, onMessageReceive]);

  const fetchMessages = async () => {
    setLoading(true);
    try {
      const response = await conversationAPI.getMessages(conversationId);
      setMessages(response.data.data);
    } catch (error) {
      toast.error('Failed to load messages');
    } finally {
      setLoading(false);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleDeleteMessage = async (messageId) => {
    try {
      await messageAPI.delete(messageId);
      setMessages((prev) => prev.filter((m) => m._id !== messageId));
      toast.success('Message deleted');
    } catch (error) {
      toast.error('Failed to delete message');
    }
  };

  const handleEditMessage = async (messageId) => {
    if (!editContent.trim()) return;

    try {
      const response = await messageAPI.edit(messageId, editContent);
      setMessages((prev) =>
        prev.map((m) => (m._id === messageId ? response.data.data : m))
      );
      setEditingId(null);
      setEditContent('');
      toast.success('Message edited');
    } catch (error) {
      toast.error('Failed to edit message');
    }
  };

  return (
    <div className="flex-1 overflow-y-auto bg-white dark:bg-gray-800 p-4 space-y-4">
      {loading ? (
        <div className="flex items-center justify-center h-full">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        </div>
      ) : messages.length === 0 ? (
        <div className="flex items-center justify-center h-full text-gray-500">
          <p>No messages yet. Start the conversation!</p>
        </div>
      ) : (
        messages.map((message) => (
          <div
            key={message._id}
            className={`flex ${
              message.senderId._id === user?.id ? 'justify-end' : 'justify-start'
            } message-bubble`}
          >
            <div
              className={`max-w-xs px-4 py-2 rounded-lg ${
                message.senderId._id === user?.id
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-900 dark:text-white'
              }`}
            >
              {editingId === message._id ? (
                <div className="space-y-2">
                  <textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    className="w-full px-2 py-1 bg-white dark:bg-gray-600 text-gray-900 dark:text-white rounded text-sm"
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleEditMessage(message._id)}
                      className="text-xs bg-green-500 px-2 py-1 rounded"
                    >
                      Save
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="text-xs bg-red-500 px-2 py-1 rounded"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <p>{message.content}</p>
                  <div className="flex items-center justify-between gap-2 mt-1 text-xs opacity-70">
                    <span>
                      {formatDistanceToNow(new Date(message.createdAt), {
                        addSuffix: false,
                      })}
                    </span>
                    {message.senderId._id === user?.id && (
                      <>
                        {message.isRead ? (
                          <CheckCheck size={12} />
                        ) : (
                          <Check size={12} />
                        )}
                      </>
                    )}
                  </div>

                  {message.senderId._id === user?.id && (
                    <div className="flex gap-2 mt-2">
                      <button
                        onClick={() => {
                          setEditingId(message._id);
                          setEditContent(message.content);
                        }}
                        className="text-xs hover:opacity-80"
                      >
                        <Edit2 size={12} />
                      </button>
                      <button
                        onClick={() => handleDeleteMessage(message._id)}
                        className="text-xs hover:opacity-80"
                      >
                        <Trash2 size={12} />
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        ))
      )}
      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageList;
