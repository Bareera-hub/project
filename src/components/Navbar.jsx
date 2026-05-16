import { useState } from 'react';
import { Link } from 'react-router-dom';
import { HomeIcon, PencilIcon, EyeIcon, ChatBubbleLeftIcon, Bars3Icon, XMarkIcon } from '@heroicons/react/24/solid';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-rainbow-nav-light dark:bg-rainbow-nav-dark p-4 shadow-lg transition-colors duration-300">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl sm:text-3xl font-extrabold text-white bg-linear-to-r from-red-500 to-purple-500 bg-clip-text">
          Portfolio Builder
        </h1>
        <div className="hidden md:flex space-x-6">
          <Link to="/" className="flex items-center text-white hover:text-yellow-300 transition-colors">
            <HomeIcon className="h-6 w-6 mr-2 text-red-400 animate-pulse" />
            Home
          </Link>
          <Link to="/editor" className="flex items-center text-white hover:text-yellow-300 transition-colors">
            <PencilIcon className="h-6 w-6 mr-2 text-green-400 animate-bounce" />
            Editor
          </Link>
          <Link to="/preview" className="flex items-center text-white hover:text-yellow-300 transition-colors">
            <EyeIcon className="h-6 w-6 mr-2 text-blue-400 animate-spin-slow" />
            Preview
          </Link>
          <Link to="/chatbot" className="flex items-center text-white hover:text-yellow-300 transition-colors">
            <ChatBubbleLeftIcon className="h-6 w-6 mr-2 text-purple-400 animate-pulse" />
            Chatbot
          </Link>
        </div>
        <button
          className="md:hidden text-white hover:text-yellow-300 transition-colors"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isOpen ? <XMarkIcon className="h-8 w-8" /> : <Bars3Icon className="h-8 w-8" />}
        </button>
      </div>
      {isOpen && (
        <div className="md:hidden mt-4 flex flex-col space-y-4 bg-linear-to-b from-red-500/20 to-purple-500/20 p-4 rounded-lg">
          <Link
            to="/"
            className="flex items-center text-white hover:text-yellow-300 transition-colors"
            onClick={toggleMenu}
          >
            <HomeIcon className="h-6 w-6 mr-2 text-red-400 animate-pulse" />
            Home
          </Link>
          <Link
            to="/editor"
            className="flex items-center text-white hover:text-yellow-300 transition-colors"
            onClick={toggleMenu}
          >
            <PencilIcon className="h-6 w-6 mr-2 text-green-400 animate-bounce" />
            Editor
          </Link>
          <Link
            to="/preview"
            className="flex items-center text-white hover:text-yellow-300 transition-colors"
            onClick={toggleMenu}
          >
            <EyeIcon className="h-6 w-6 mr-2 text-blue-400 animate-spin-slow" />
            Preview
          </Link>
          <Link
            to="/chatbot"
            className="flex items-center text-white hover:text-yellow-300 transition-colors"
            onClick={toggleMenu}
          >
            <ChatBubbleLeftIcon className="h-6 w-6 mr-2 text-purple-400 animate-pulse" />
            Chatbot
          </Link>
        </div>
      )}
    </nav>
  );
}

export default Navbar;