import { useState } from 'react';

const ThemeCustomizer = ({ setTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  
  const themes = [
    { id: 'theme-1', name: 'Default', colors: '--color-primary: 88, 28, 135; --color-secondary: 168, 85, 247;' },
    { id: 'theme-2', name: 'Ocean', colors: '--color-primary: 59, 130, 246; --color-secondary: 103, 232, 249;' },
    { id: 'theme-3', name: 'Sunset', colors: '--color-primary: 249, 115, 22; --color-secondary: 251, 146, 60;' },
    { id: 'theme-4', name: 'Forest', colors: '--color-primary: 34, 197, 94; --color-secondary: 16, 185, 129;' },
  ];

  const applyTheme = (themeId) => {
    document.documentElement.setAttribute('data-theme', themeId);
    setTheme(themeId);
  };

  return (
    <div className="fixed top-1/2 right-0 z-50 transform -translate-y-1/2">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-purple-600 text-white p-3 rounded-l-lg shadow-lg"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" 
                />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </button>
      
      {isOpen && (
        <div className="absolute left-0 w-64 bg-white/10 backdrop-blur-md p-4 rounded-l-lg border border-white/20 shadow-xl">
          <h3 className="text-white font-bold mb-3">Pilih Tema</h3>
          <div className="grid grid-cols-2 gap-2">
            {themes.map(theme => (
              <button
                key={theme.id}
                onClick={() => applyTheme(theme.id)}
                className="p-2 rounded bg-white/10 hover:bg-white/20 text-white text-xs"
                style={{ cssText: theme.colors }}
              >
                {theme.name}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ThemeCustomizer;