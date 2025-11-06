
import React from 'react';
import { HeartIcon } from './icons';

const Header: React.FC = () => {
  return (
    <header className="p-4 bg-white/80 backdrop-blur-lg shadow-sm border-b border-pink-100 flex items-center space-x-3 sticky top-0 z-10">
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center shadow-lg">
        <HeartIcon className="w-7 h-7 text-white" />
      </div>
      <div>
        <h1 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-purple-600">
          Alicia
        </h1>
        <p className="text-sm text-gray-500">Sua amiga de apoio Oncoguard</p>
      </div>
    </header>
  );
};

export default Header;
