import React, { useState, useEffect } from 'react';
import { Plus, Search, Settings, Menu, X, Bell } from 'lucide-react';
import UsersList from './UsersList';
import ConversationsList from './ConversationsList';
import UserProfile from '../Profile/UserProfile';
import { useAuth } from '../../hooks/useAuth';

const Sidebar = ({ onSelectConversation }) => {
  const { user } = useAuth();
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [activeTab, setActiveTab] = useState('conversations');

  return (
    <div className="flex flex-col h-full bg-white dark:bg-gray-800">
      {/* Header */}
      <div className="p-4 border-b border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
            Meet Me
          </h1>
          <div className="flex items-center gap-2">
            <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
              <Bell size={20} className="text-gray-600 dark:text-gray-400" />
            </button>
            <button
              onClick={() => setShowProfileModal(true)}
              className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
            >
              <Settings size={20} className="text-gray-600 dark:text-gray-400" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('conversations')}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
              activeTab === 'conversations'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
            }`}
          >
            Chats
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition flex items-center gap-1 ${
              activeTab === 'users'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
            }`}
          >
            <Plus size={16} />
            Add
          </button>
        </div>
      </div>

      {/* Content */}
      {activeTab === 'conversations' ? (
        <ConversationsList onSelectConversation={onSelectConversation} />
      ) : (
        <UsersList onSelectUser={onSelectConversation} />
      )}

      {/* Profile Modal */}
      <UserProfile isOpen={showProfileModal} onClose={() => setShowProfileModal(false)} />
    </div>
  );
};

export default Sidebar;
