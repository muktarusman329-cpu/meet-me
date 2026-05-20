import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar/Sidebar';
import ChatWindow from '../components/Chat/ChatWindow';
import { useChat } from '../hooks/useChat';

const ChatPage = () => {
  const { currentConversation, setCurrentConversation } = useChat();
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="flex h-screen bg-white dark:bg-gray-900">
      {/* Sidebar */}
      <div
        className={`${
          isSidebarOpen ? 'w-72' : 'w-0'
        } lg:w-72 border-r border-gray-200 dark:border-gray-700 transition-all duration-300 overflow-hidden flex flex-col`}
      >
        <Sidebar onSelectConversation={setCurrentConversation} />
      </div>

      {/* Chat Window */}
      <div className="flex-1 flex flex-col">
        <ChatWindow
          conversation={currentConversation}
          onBack={() => setIsSidebarOpen(true)}
        />
      </div>
    </div>
  );
};

export default ChatPage;
