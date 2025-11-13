import { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import useParallax from '../../hooks/useParallax';
import { UniversityIcon, CodeIcon } from '../ui/Icons';

// Mock data for when server is not available
const mockAboutData = {
  personal_info: {
    image: "/src/assets/react.svg", 
    details: {
      "Usia": "22 Tahun",
      "Alamat": "Manado, Indonesia",
      "Email": "imanuel@example.com",
      "Telepon": "+62 123 4567 890"
    }
  },
  bio: {
    title: "Tentang Saya",
    paragraphs: [
      "Saya adalah seorang <strong>Frontend Developer</strong> yang bersemangat dan berdedikasi tinggi dalam menciptakan pengalaman pengguna yang luar biasa melalui teknologi web.",
      "Saya memiliki pengalaman dalam pengembangan antarmuka pengguna menggunakan React, JavaScript, dan teknologi web modern lainnya."
    ],
    closing: "Saya senang belajar teknologi baru dan menerapkannya dalam proyek nyata."
  },
  timeline: [
    {
      year: "2020-2024",
      title: "Sarjana Teknik Informatika",
      description: "Universitas Sam Ratulangi Manado",
      icon: 'UniversityIcon'
    },
    {
      year: "2021-Sekarang",
      title: "Frontend Developer",
      description: "Freelancer Project",
      icon: 'CodeIcon'
    }
  ],
  fun_facts: [
    {
      title: "Usia",
      description: "22 Tahun",
      icon: "🎂"
    },
    {
      title: "Email",
      description: "imanuel@example.com",
      icon: "📧"
    },
    {
      title: "Alamat",
      description: "Manado, Indonesia",
      icon: "📍"
    }
  ]
};

const AboutSection = () => {
  const [about, setAbout] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:3000/about')
      .then(res => setAbout(res.data))
      .catch(error => {
        console.error("Failed to fetch about data, using mock data:", error);
        setAbout(mockAboutData);
      });
  }, []);

  // Parallax effect refs for About section - these must be called on every render,
  // regardless of whether data has loaded or not
  const aboutTitleRef = useParallax(0.1);
  const aboutImageRef = useParallax(0.05);

  if (!about) {
    return (
      <section id="about" className="py-20 bg-gradient-to-b from-[var(--color-section-bg-start)] to-[var(--color-section-bg-end)]">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="text-white text-xl">Loading...</div>
        </div>
      </section>
    );
  }

  const techLogos = [
    { name: 'React', svg: <svg viewBox="0 0 128 128"><path fill="#61dafb" d="M64 111.5s24.4-4.9 35.4-20.5c11-15.6 11.2-35.6 11.2-35.6s-24.4 4.9-35.4 20.5c-11 15.6-11.2 35.6-11.2 35.6zm18.8-41.1c-11-15.6-35.4-20.5-35.4-20.5s4.9-24.4 20.5-35.4c15.6-11 35.6-11.2 35.6-11.2s-4.9 24.4-20.5 35.4c-15.6 11-35.6 11.2-35.6 11.2zM64 64a8.5 8.5 0 100-17a8.5 8.5 0 000 17z"></path></svg> },
    { name: 'JavaScript', svg: <svg viewBox="0 0 128 128"><path fill="#f7df1e" d="M0 0h128v128H0z"></path><path d="M108.4 94.3c1.5-2.6 2.3-5.3 2.3-8.4c0-6.5-2.5-12.3-7.6-16.8c-5.2-4.5-11.8-6.7-19.8-6.7c-8.9 0-16.3 3.2-22.2 9.7l6.6 4.9c4.4-5.2 9.9-7.8 16.5-7.8c5.3 0 9.6 1.3 12.9 4c3.3 2.7 5 6.1 5 10.3c0 3.1-.9 5.8-2.8 8.1c-1.9 2.3-4.5 3.5-7.9 3.5c-4.4 0-8.2-1.6-11.4-4.7l-6.7 5.3c5.4 5.4 12.4 8.1 21.1 8.1c7.2 0 13.3-2.1 18.1-6.4c4.8-4.2 7.2-9.5 7.2-15.8c0-3.5-.8-6.8-2.3-9.9zM49.3 94.5c3.3 2.5 7.3 3.8 11.9 3.8c4.9 0 8.8-1.3 11.6-4c2.8-2.7 4.2-6.2 4.2-10.5c0-4.2-1.4-7.6-4.1-10.3c-2.7-2.7-6.4-4-11-4c-3.7 0-7.1 1-10.1 3l-1.8-18.2h30.2v-7.8H42.5l3.6 40.3c.3 3.4.4 6 .4 7.7c0 2.9-.4 5-1.1 6.3c-.8 1.3-2.2 2-4.3 2c-1.7 0-3.2-.5-4.5-1.4l2.3-6.8z"></path></svg> },
    { name: 'Python', svg: <svg viewBox="0 0 128 128"><path fill="#3776ab" d="M64 0C49.5 0 41 3.2 41 3.2V41h46V3.2S78.5 0 64 0zM3.2 41C3.2 41 0 49.5 0 64s3.2 23 3.2 23h37.8V41H3.2z"></path><path fill="#ffc43d" d="M87 124.8V87H41v37.8s8.5 3.2 23 3.2s23-3.2 23-3.2zM124.8 87c0 0 3.2-8.5 3.2-23s-3.2-23-3.2-23H87v46h37.8z"></path><g fill="#fff"><circle cx="24" cy="24" r="7"></circle><circle cx="104" cy="104" r="7"></circle></g></svg> },
    { name: 'Figma', svg: <svg viewBox="0 0 128 128"><path fill="#f24e1e" d="M42.5 106.5a21.2 21.2 0 01-21.2-21.2V64h21.2v21.3a21.2 21.2 0 1042.4 0V64h21.2v21.3a21.2 21.2 0 01-21.2 21.2h-42.4z"></path><path fill="#ff7262" d="M21.3 64a21.2 21.2 0 0121.2-21.2h21.3v42.4H42.5A21.2 21.2 0 0121.3 64z"></path><path fill="#a259ff" d="M42.5 21.5h21.3v42.4H42.5a21.2 21-2 0 110-42.4z"></path><path fill="#1abcfe" d="M85.1 21.5h21.2v21.2a21.2 21.2 0 11-21.2-21.2z"></path><path fill="#0acf83" d="M85.1 64a21.2 21.2 0 0121.2-21.2v42.4a21.2 21.2 0 11-21.2-21.2z"></path></svg> },
  ];

  const timelineEvents = about.timeline.map(event => ({
    ...event,
    icon: event.icon === 'UniversityIcon' ? <UniversityIcon /> : <CodeIcon />
  }));

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-gray-800 to-gray-900">
      <div className="container mx-auto px-4 md:px-6">
        {/* Title */}
        <div ref={aboutTitleRef} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-400">
            About Me
          </h2>
          <div className="w-16 md:w-20 h-1 bg-gradient-to-r from-purple-400 to-indigo-400 mx-auto rounded-full"></div>
        </div>

        {/* Two-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-center mb-24">
          <div className="lg:col-span-1 flex flex-col items-center text-center lg:text-left">
            <div ref={aboutImageRef} className="w-64 h-64 rounded-full overflow-hidden border-4 border-purple-500/50 shadow-2xl p-2 bg-slate-800 mb-8">
              <img src={about.personal_info.image} alt="Imanuel Walintukan Professional" className="w-full h-full object-cover rounded-full" />
            </div>
            <div className="w-full max-w-xs">
              <ul className="text-white/80 space-y-2">
                {Object.entries(about.personal_info.details).map(([key, value]) => (
                  <li key={key} className="flex justify-between items-center">
                    <span className="font-semibold text-purple-400">{key}:</span>
                    <span>{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="lg:col-span-2">
            <h3 className="text-2xl font-bold text-white mb-4">{about.bio.title}</h3>
            {about.bio.paragraphs.map((p, i) => (
              <p key={i} className="text-white/80 leading-relaxed mb-4" dangerouslySetInnerHTML={{ __html: p }}></p>
            ))}
            <p className="text-white/80 leading-relaxed mt-8 text-center italic">
              {about.bio.closing}
            </p>
          </div>
        </div>

        {/* Technologies Section */}
        <div className="mb-24">
          <h3 className="text-2xl font-bold text-white text-center mb-12">Technologies I Use</h3>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {techLogos.map((tech, index) => (
              <div key={tech.name} className="group relative text-center animate-float" style={{ animationDelay: `${index * 150}ms` }}>
                <div className="w-16 h-16 md:w-20 md:h-20 transition-transform duration-300 group-hover:scale-125">{tech.svg}</div>
                <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm text-white/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline and Fun Facts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Timeline */}
          <div>
            <h3 className="text-2xl font-bold text-white text-center mb-8">My Journey</h3>
            <div className="relative pl-8 timeline">
              {timelineEvents.map((event, index) => (
                <div key={index} className="relative pb-8 timeline-item flex gap-4">
                  <div className="text-purple-400 mt-1">{event.icon}</div>
                  <div>
                    <p className="text-sm text-indigo-400 mb-1">{event.year}</p>
                    <h4 className="font-bold text-white">{event.title}</h4>
                    <p className="text-sm text-white/70">{event.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Fun Facts */}
          <div>
            <h3 className="text-2xl font-bold text-white text-center mb-8">Fun Facts</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {about.fun_facts.map((fact, index) => (
                <div 
                  key={index} 
                  className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/20 hover:border-purple-500/50 transition-all duration-300 hover:transform hover:scale-105 cursor-default"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="text-4xl mb-3">{fact.icon}</div>
                    <h4 className="font-bold text-lg text-white mb-2">{fact.title}</h4>
                    <p className="text-sm text-white/80">{fact.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;