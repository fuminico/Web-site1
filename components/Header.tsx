
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="absolute top-0 left-0 right-0 z-20 bg-transparent text-white">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">
          FutureInnovate
        </div>
        <div className="hidden md:flex space-x-8 items-center">
          <a href="#features" className="hover:text-cyan-400 transition-colors duration-300">特徴</a>
          <a href="#about" className="hover:text-cyan-400 transition-colors duration-300">会社概要</a>
          <a href="#contact" className="hover:text-cyan-400 transition-colors duration-300">お問い合わせ</a>
          <button className="border border-cyan-400 rounded-full px-4 py-2 text-sm hover:bg-cyan-400 hover:text-gray-900 transition-colors duration-300">
            資料請求
          </button>
        </div>
        <div className="md:hidden">
          <button className="text-white focus:outline-none">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
            </svg>
          </button>
        </div>
      </nav>
    </header>
  );
};

export default Header;
