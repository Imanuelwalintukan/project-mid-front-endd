import { useState } from 'react';

const Navigation = ({ activeSection = '' }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'resume', label: 'Resume' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'contact', label: 'Contact' }
  ];

  const scrollToSection = (sectionId) => {
    // Remove any active classes from navigation items
    document.querySelectorAll('.nav-link').forEach(el => {
      el.classList.remove('text-white', 'bg-gradient-to-r');
      el.classList.add('text-white/80');
    });
    
    // Add active class to clicked item
    const clickedLink = document.querySelector(`[data-section="${sectionId}"]`);
    if (clickedLink) {
      clickedLink.classList.remove('text-white/80');
      clickedLink.classList.add('text-white', 'bg-gradient-to-r', 'from-purple-600', 'to-indigo-600');
    }
    
    // Smooth scroll to section with enhanced animation
    const element = document.getElementById(sectionId);
    if (element) {
      const offsetTop = element.offsetTop - 80; // Adjust for fixed header height
      
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
    
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-black/20 backdrop-blur-md border-b border-white/10">
      <div className="container mx-auto px-4 md:px-6 py-4">
        <div className="flex justify-between items-center">
          <div className="text-xl font-bold text-white">
            Imanuel
          </div>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                data-section={item.id}
                className={`nav-link transition-all duration-300 capitalize px-3 py-1 rounded-lg ${
                  activeSection === item.id
                    ? 'text-white bg-gradient-to-r from-purple-500/20 to-indigo-500/20'
                    : 'text-white/80 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
            </svg>
          </button>
        </div>
        
        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4">
            <div className="flex flex-col space-y-3">
              {navItems.map(item => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  data-section={item.id}
                  className={`nav-link transition-all duration-300 capitalize py-2 px-3 rounded-lg ${
                    activeSection === item.id
                      ? 'text-white bg-gradient-to-r from-purple-500/20 to-indigo-500/20'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;