import { useEffect, useRef } from 'react';

const useParallax = (speed = 0.5) => {
  const element = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (element.current) {
        const scrollPosition = window.scrollY;
        const elementOffsetTop = element.current.offsetTop;
        const relativePosition = scrollPosition - elementOffsetTop;
        const parallaxValue = relativePosition * speed;

        element.current.style.transform = `translateY(${parallaxValue}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [speed]);

  return element;
};

export default useParallax;