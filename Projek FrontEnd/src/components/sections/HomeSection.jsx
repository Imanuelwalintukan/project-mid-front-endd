import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import useParallax from '../../hooks/useParallax';
import TypingEffect from '../ui/TypingEffect';

// Mock data for when server is not available
const mockProfileData = {
  name: "Imanuel Walintukan",
  title: "Frontend Developer",
  image: "/react.svg", // Fixed path to default image in public folder
  social: {
    github: "#",
    linkedin: "#",
    instagram: "#"
  }
};

const mockHomeData = {
  typing_words: ["Web Developer", "UI/UX Designer", "React Specialist"]
};

const HomeSection = () => {
  const [profile, setProfile] = useState(null);
  const [homeData, setHomeData] = useState(null);

  const blob1Ref = useRef(null);
  const blob2Ref = useRef(null);
  const blob3Ref = useRef(null);
  
  // Parallax effect refs
  const titleRef = useParallax(0.1);
  const subtitleRef = useParallax(0.05);
  const profileRef = useParallax(0.02);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, homeRes] = await Promise.all([
          axios.get('http://localhost:3000/profile'),
          axios.get('http://localhost:3000/home')
        ]);
        const profileData = profileRes.data;
        const homeData = homeRes.data;
        setProfile(profileData);
        setHomeData(homeData);
      } catch (error) {
        console.error("Failed to fetch home data, using mock data:", error);
        // Use mock data when API calls fail
        setProfile(mockProfileData);
        setHomeData(mockHomeData);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    const handleMouseMove = (event) => {
      const { clientX, clientY } = event;
      const x = (clientX / window.innerWidth) * 2 - 1;
      const y = (clientY / window.innerHeight) * 2 - 1;

      if (blob1Ref.current) {
        blob1Ref.current.style.transform = `translate(${x * 30}px, ${y * 30}px)`;
      }
      if (blob2Ref.current) {
        blob2Ref.current.style.transform = `translate(${x * 50}px, ${y * 50}px)`;
      }
      if (blob3Ref.current) {
        blob3Ref.current.style.transform = `translate(${x * 20}px, ${y * 20}px)`;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Conditional rendering after all hooks are declared
  if (!profile || !homeData) {
    return (
      <section id="home" className="min-h-screen flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </section>
    );
  }

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 p-4">
      {/* Animated background elements */}
      <div className="absolute inset-0 z-0">
        <div ref={blob1Ref} className="absolute top-20 left-20 w-72 h-72 bg-purple-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-30 animate-blob transition-transform duration-700 ease-out"></div>
        <div ref={blob2Ref} className="absolute top-40 right-20 w-72 h-72 bg-indigo-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-30 animate-blob animation-delay-2000 transition-transform duration-700 ease-out"></div>
        <div ref={blob3Ref} className="absolute -bottom-10 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-30 animate-blob animation-delay-4000 transition-transform duration-700 ease-out"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10 w-full flex-grow flex flex-col items-center justify-center text-center">

        <div className="relative mb-8">
          <div className="w-40 h-40 md:w-48 md:h-48 lg:w-56 lg:h-56 rounded-full overflow-hidden border-4 border-white/30 shadow-2xl">
            <img
              src={profile?.image || '/src/assets/react.svg'}
              alt={profile?.name || 'Profile'}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-4 -right-4 bg-gradient-to-r from-purple-500 to-indigo-500 text-white px-4 py-1 rounded-full font-bold text-xs md:text-sm">
            {profile?.title || 'Developer'}
          </div>
        </div>

        <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-3">
          Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-400">{profile?.name || 'Guest'}</span>
        </h1>

        <div className="text-lg md:text-xl lg:text-2xl text-white/80 mb-8 h-8">
          <TypingEffect
            words={homeData?.typing_words || ["Web Developer", "UI/UX Designer", "React Specialist"]}
            className="font-light"
          />
        </div>

        <div className="flex justify-center gap-6 mb-8">
          <a href={profile?.social?.github || '#'} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-purple-400 transition-colors duration-300">
            <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.168 6.839 9.49.5.092.682-.217.682-.482 0-.237-.009-.868-.014-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.031-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.378.203 2.398.1 2.651.64.7 1.03 1.595 1.03 2.688 0 3.848-2.338 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.001 10.001 0 0022 12c0-5.523-4.477-10-10-10z" clipRule="evenodd" /></svg>
          </a>
          <a href={profile?.social?.linkedin || '#'} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-purple-400 transition-colors duration-300">
            <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5V5c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm2.027-15.974c-.68.114-1.21.766-1.21 1.766v11.208h3.973v-6.958c0-2.085 3.707-2.11 3.707 0V19H18v-7.417c0-3.646-4.005-3.7-4.968-1.974h.022V8.583h-3.055V19z" /></svg>
          </a>
          <a href={profile?.social?.instagram || '#'} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-purple-400 transition-colors duration-300">
            <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path fillRule="evenodd" d="M12.315 2c2.43 0 2.784.013 3.808.06 1.064.049 1.791.218 2.427.465a4.902 4.902 0 011.772 1.153 4.902 4.902 0 011.153 1.772c.247.636.416 1.363.465 2.427.048 1.067.06 1.407.06 4.123v.08c0 2.643-.012 2.987-.06 4.043-.049 1.064-.218 1.791-.465 2.427a4.902 4.902 0 01-1.153 1.772 4.902 4.902 0 01-1.772 1.153c-.636.247-1.363.416-2.427.465-1.067.048-1.407.06-4.123.06h-.08c-2.643 0-2.987-.012-4.043-.06-1.064-.049-1.791-.218-2.427-.465a4.902 4.902 0 01-1.772-1.153 4.902 4.902 0 01-1.153-1.772c-.247-.636-.416-1.363-.465-2.427-.047-1.024-.06-1.379-.06-3.808v-.63c0-2.43.013-2.784.06-3.808.049-1.064.218-1.791.465-2.427a4.902 4.902 0 011.153-1.772A4.902 4.902 0 015.45 2.525c.636-.247 1.363-.416 2.427-.465C8.901 2.013 9.255 2 11.685 2h.63zm-.081 1.802h-.468c-2.456 0-2.784.011-3.807.058-.975.045-1.504.207-1.857.344-.467.182-.8.398-1.15.748-.35.35-.566.683-.748 1.15-.137.353-.3.882-.344 1.857-.047 1.023-.058 1.351-.058 3.807v.468c0 2.456.011 2.784.058 3.807.045.975.207 1.504.344 1.857.182.466.399.8.748 1.15.35.35.683.566 1.15.748.353.137.882.3 1.857.344 1.054.048 1.37.058 4.041.058h.08c2.597 0 2.917-.01 3.96-.058.976-.045 1.505-.207 1.858-.344.466-.182.8-.398 1.15-.748.35-.35.566-.683.748-1.15.137-.353.3-.882.344-1.857.048-1.055.058-1.37.058-4.041v-.08c0-2.597-.01-2.917-.058-3.96-.045-.976-.207-1.505-.344-1.858a3.097 3.097 0 00-.748-1.15 3.098 3.098 0 00-1.15-.748c-.353-.137-.882-.3-1.857-.344-1.023-.047-1.351-.058-3.807-.058zM12 6.865a5.135 5.135 0 110 10.27 5.135 5.135 0 010-10.27zm0 1.802a3.333 3.333 0 100 6.666 3.333 3.333 0 000-6.666zm5.338-3.205a1.2 1.2 0 110 2.4 1.2 1.2 0 010-2.4z" clipRule="evenodd" /></svg>
          </a>
        </div>

        <button
          onClick={() => scrollToSection('contact')}
          className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-3 rounded-full font-bold text-base transition-all duration-300 transform hover:scale-110 shadow-xl hover:shadow-purple-500/30"
        >
          Hubungi Saya
        </button>
      </div>

      <div
        onClick={() => scrollToSection('about')}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 cursor-pointer group"
      >
        <div className="w-6 h-10 border-2 border-white/50 rounded-full flex justify-center items-start p-1">
          <div className="w-1 h-2 rounded-full bg-white animate-bounce-slow"></div>
        </div>
        <div className="text-white/50 text-xs mt-2 group-hover:text-purple-400 transition-colors">Scroll Down</div>
      </div>
    </section>
  );
};

export default HomeSection;