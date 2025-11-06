
import React from 'react';
import { Message, MessageRole } from '../types';
import { HeartIcon, UserIcon } from './icons';

interface ChatMessageProps {
  message: Message;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message }) => {
  const isModel = message.role === MessageRole.MODEL;
  
  // Basic markdown-like formatting for newlines
  const formattedContent = message.content.split('\n').map((line, i) => (
    <span key={i}>
      {line}
      <br />
    </span>
  ));

  if (isModel) {
    return (
      <div className="flex items-start space-x-3 max-w-2xl">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center flex-shrink-0 mt-1 shadow-md">
          <HeartIcon className="w-6 h-6 text-white" />
        </div>
        <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-md border border-gray-100">
          <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">{message.content === '...' ? <TypingIndicator /> : message.content}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start justify-end space-x-3 max-w-2xl ml-auto">
      <div className="bg-pink-500 text-white p-4 rounded-2xl rounded-tr-none shadow-md">
        <p className="leading-relaxed whitespace-pre-wrap">{message.content}</p>
      </div>
      <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center flex-shrink-0 mt-1 shadow-md">
        <UserIcon className="w-6 h-6 text-gray-500" />
      </div>
    </div>
  );
};

const TypingIndicator: React.FC = () => (
  <div className="flex items-center space-x-1.5">
    <div className="w-2 h-2 bg-pink-300 rounded-full animate-pulse"></div>
    <div className="w-2 h-2 bg-pink-300 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
    <div className="w-2 h-2 bg-pink-300 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
  </div>
);

export default ChatMessage;
