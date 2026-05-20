import React, { useState, useRef } from 'react';
import { messageAPI } from '../../utils/api';
import { useSocket } from '../../hooks/useSocket';
import { useAuth } from '../../hooks/useAuth';
import toast from 'react-hot-toast';
import { Send, Smile, Paperclip } from 'lucide-react';
import EmojiPicker from 'emoji-picker-react';

const MessageInput = ({ conversationId, onMessageSent }) => {
  const [content, setContent] = useState('');
  const [loading, setLoading] = useState(false);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const socket = useSocket();
  const { user } = useAuth();
  const inputRef = useRef(null);

  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (!content.trim()) {
      toast.error('Message cannot be empty');
      return;
    }

    setLoading(true);
    try {
      const response = await messageAPI.send({
        conversationId,
        content,
        mediaUrls: [],
      });

      // Emit message through Socket.IO
      socket?.emit('send_message', {
        conversationId,
        message: response.data.data,
      });

      setContent('');
      inputRef.current?.focus();
      onMessageSent?.(response.data.data);
    } catch (error) {
      toast.error('Failed to send message');
    } finally {
      setLoading(false);
    }
  };

  const handleEmojiClick = (emojiObject) => {
    setContent((prev) => prev + emojiObject.emoji);
    setShowEmojiPicker(false);
  };

  const handleTyping = () => {
    socket?.emit('typing', {
      conversationId,
      userId: user?.id,
      username: user?.username,
    });
  };

  const handleStopTyping = () => {
    socket?.emit('stop_typing', {
      conversationId,
      userId: user?.id,
    });
  };

  return (
    <div className="border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 p-4">
      <form onSubmit={handleSendMessage} className="space-y-2">
        <div className="flex items-end gap-3">
          <button
            type="button"
            onClick={() => setShowEmojiPicker(!showEmojiPicker)}
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition"
          >
            <Smile size={24} className="text-gray-600 dark:text-gray-400" />
          </button>

          <div className="flex-1 relative">
            <input
              ref={inputRef}
              type="text"
              value={content}
              onChange={(e) => {
                setContent(e.target.value);
                handleTyping();
              }}
              onBlur={handleStopTyping}
              placeholder="Type a message..."
              className="input-base"
              disabled={loading}
            />
          </div>

          <button
            type="button"
            className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition"
          >
            <Paperclip size={24} className="text-gray-600 dark:text-gray-400" />
          </button>

          <button
            type="submit"
            disabled={loading || !content.trim()}
            className="btn-primary px-4 py-2 flex items-center gap-2 disabled:opacity-50"
          >
            <Send size={20} />
          </button>
        </div>
      </form>

      {showEmojiPicker && (
        <div className="mt-2 w-full">
          <EmojiPicker onEmojiClick={handleEmojiClick} width="100%" />
        </div>
      )}
    </div>
  );
};

export default MessageInput;
