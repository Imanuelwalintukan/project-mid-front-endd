import { useState, useEffect } from 'react';
import axios from 'axios';

// Mock data for when server is not available
const mockServicesData = [
  {
    id: 1,
    title: "Web Development",
    description: "Pengembangan aplikasi web modern menggunakan teknologi terbaru",
    detailedDescription: "Saya menyediakan layanan pengembangan web yang mencakup desain antarmuka yang responsif dan pengalaman pengguna yang optimal.",
    icon: "WebDevelopment"
  },
  {
    id: 2,
    title: "UI/UX Design",
    description: "Desain antarmuka dan pengalaman pengguna yang menarik",
    detailedDescription: "Menciptakan antarmuka yang intuitif dan pengalaman pengguna yang menyenangkan untuk aplikasi Anda.",
    icon: "UI/UX"
  },
  {
    id: 3,
    title: "Consultation",
    description: "Konsultasi terkait pengembangan perangkat lunak",
    detailedDescription: "Memberikan nasihat tentang arsitektur perangkat lunak, teknologi yang sesuai, dan praktik terbaik dalam pengembangan.",
    icon: "Backend"
  }
];

const ServicesSection = () => {
  const [services, setServices] = useState(null);
  const [expandedService, setExpandedService] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:3000/services')
      .then(res => setServices(res.data))
      .catch(error => {
        console.error("Failed to fetch services data, using mock data:", error);
        setServices(mockServicesData);
      });
  }, []);

  if (!services) {
    return (
      <section id="services" className="py-20 bg-gradient-to-b from-[var(--color-section-bg-start)] to-[var(--color-section-bg-end)] relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="text-white text-xl">Loading...</div>
        </div>
      </section>
    );
  }

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'WebDevelopment':
        return (
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"></path>
          </svg>
        );
      case 'UI/UX':
        return (
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"></path>
          </svg>
        );
      case 'MobileApps':
        return (
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path>
          </svg>
        );
      case 'Backend':
        return (
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"></path>
          </svg>
        );
      case 'Database':
        return (
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4"></path>
          </svg>
        );
      case 'SEO':
        return (
          <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-gray-800 to-gray-900 relative overflow-hidden">
      {/* Elegant background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-10 animate-blob"></div>
        <div className="absolute top-3/4 right-1/4 w-64 h-64 bg-indigo-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-400">
            Premium Services
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-purple-400 to-indigo-400 mx-auto rounded-full mb-4"></div>
          <p className="text-white/70 max-w-2xl mx-auto">Melayani dengan kualitas terbaik untuk membantu mewujudkan ide dan proyek Anda</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div
              key={index}
              className={`group relative bg-gradient-to-br from-white/5 via-white/5 to-white/5 backdrop-blur-lg p-8 rounded-2xl border border-white/20 transform transition-all duration-500 hover:scale-105 hover:shadow-2xl cursor-pointer overflow-hidden service-card ${
                expandedService === index ? 'scale-105 shadow-2xl z-10' : ''
              }`}
              onClick={() => setExpandedService(expandedService === index ? null : index)}
            >
              {/* Elegant overlay effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-indigo-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              <div className="relative z-10">
                <div className="text-purple-400 mb-6 flex justify-center transition-transform duration-300 group-hover:scale-110">
                  <div className="p-4 rounded-full bg-gradient-to-r from-purple-500/20 to-indigo-500/20 transition-all duration-300 group-hover:from-purple-500/30 group-hover:to-indigo-500/30">
                    {getIcon(service.icon)}
                  </div>
                </div>

                <h3 className="text-xl font-bold text-white mb-3 text-center transition-colors duration-300 group-hover:text-purple-400">{service.title}</h3>
                <p className="text-white/70 text-center mb-6 transition-colors duration-300 group-hover:text-white/90">{service.description}</p>

                {expandedService === index && (
                  <div className="mt-6 pt-6 border-t border-white/20 animate-fadeIn">
                    <p className="text-white/80 text-center text-sm">{service.detailedDescription}</p>
                  </div>
                )}

                {/* Elegant border glow effect */}
                <div className="absolute inset-0 rounded-2xl border border-transparent group-hover:border-purple-400/30 transition-all duration-300 pointer-events-none"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;