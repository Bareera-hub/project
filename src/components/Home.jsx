import { useState, useEffect } from 'react';
import { SunIcon, MoonIcon, SparklesIcon, CodeBracketIcon, PaintBrushIcon } from '@heroicons/react/24/solid';

function Home() {
  const [darkMode, setDarkMode] = useState(() => {
    return localStorage.getItem('theme') === 'dark' || (!localStorage.getItem('theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [darkMode]);

  const templates = [
    {
      id: 1,
      name: 'Minimal',
      bg: 'bg-gradient-to-br from-red-200 via-yellow-200 to-green-200 dark:from-red-600 dark:via-yellow-600 dark:to-green-600',
      text: 'text-gray-900 dark:text-white',
      icon: <SparklesIcon className="h-8 w-8 text-red-500 dark:text-red-400 animate-pulse" />
    },
    {
      id: 2,
      name: 'Modern',
      bg: 'bg-gradient-to-br from-green-200 via-blue-200 to-indigo-200 dark:from-green-600 dark:via-blue-600 dark:to-indigo-600',
      text: 'text-gray-900 dark:text-white',
      icon: <CodeBracketIcon className="h-8 w-8 text-blue-500 dark:text-blue-400 animate-bounce" />
    },
    {
      id: 3,
      name: 'Creative',
      bg: 'bg-gradient-to-br from-indigo-200 via-purple-200 to-pink-200 dark:from-indigo-600 dark:via-purple-600 dark:to-pink-600',
      text: 'text-gray-900 dark:text-white',
      icon: <PaintBrushIcon className="h-8 w-8 text-purple-500 dark:text-purple-400 animate-spin-slow" />
    },
  ];

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className="min-h-screen bg-rainbow-light dark:bg-rainbow-dark transition-colors duration-300">
      <div className="container mx-auto p-4 sm:p-6 lg:p-8">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 dark:text-white text-center flex-1">
            Choose Your Portfolio Template
          </h2>
          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full bg-linear-to-r from-red-400 to-purple-400 dark:from-red-600 dark:to-purple-600 text-white hover:from-red-500 hover:to-purple-500 dark:hover:from-red-700 dark:hover:to-purple-700 transition-colors"
            aria-label="Toggle dark mode"
          >
            {darkMode ? <SunIcon className="h-6 w-6" /> : <MoonIcon className="h-6 w-6" />}
          </button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template) => (
            <div
              key={template.id}
              className={`relative p-6 rounded-xl shadow-lg ${template.bg} ${template.text} transform hover:scale-105 transition-all duration-300 cursor-pointer overflow-hidden`}
              onClick={() => localStorage.setItem('template', JSON.stringify(template))}
            >
              <div className="absolute inset-0 bg-linear-to-r from-transparent to-black/10 dark:to-white/10 opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative flex flex-col items-center">
                {template.icon}
                <h3 className="text-xl sm:text-2xl font-semibold mt-4">{template.name}</h3>
                <p className="mt-2 text-center text-sm sm:text-base opacity-90">
                  A {template.name.toLowerCase()} template for a stunning portfolio.
                </p>
                <button
                  className="mt-4 bg-linear-to-r from-red-500 to-purple-500 dark:from-red-600 dark:to-purple-600 text-white px-4 py-2 rounded-full hover:from-red-600 hover:to-purple-600 dark:hover:from-red-700 dark:hover:to-purple-700 transition-colors text-sm sm:text-base"
                  onClick={() => localStorage.setItem('template', JSON.stringify(template))}
                >
                  Select Template
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;