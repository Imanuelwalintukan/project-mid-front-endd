import { useState, useEffect } from 'react';

/**
 * Hook untuk mendeteksi bagian mana yang sedang aktif saat digulir
 * @param {string[]} sectionIds - Array dari ID bagian/section
 * @param {number} offset - Offset guliran untuk penyesuaian
 * @returns {string} ID bagian yang sedang aktif
 */
const useScrollSpy = (sectionIds, offset = 100) => {
  const [activeSection, setActiveSection] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + offset;

      for (const sectionId of sectionIds) {
        const element = document.getElementById(sectionId);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition <= offsetTop + offsetHeight) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Check active section on mount
    
    return () => window.removeEventListener('scroll', handleScroll);
  }, [offset, sectionIds]);

  return activeSection;
};

export default useScrollSpy;