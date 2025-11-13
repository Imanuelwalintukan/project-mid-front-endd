import { useState, useEffect } from 'react';
import axios from 'axios';

// Mock data for when server is not available
const mockAchievementsData = [
  {
    id: 1,
    icon: "Projects",
    number: "50+",
    label: "Proyek Selesai"
  },
  {
    id: 2,
    icon: "Clients",
    number: "30+",
    label: "Klien Puas"
  },
  {
    id: 3,
    icon: "Experience",
    number: "4+",
    label: "Tahun Pengalaman"
  },
  {
    id: 4,
    icon: "Support",
    number: "24/7",
    label: "Dukungan"
  }
];

const AchievementStatsSection = () => {
  const [achievements, setAchievements] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:3000/achievements')
      .then(res => setAchievements(res.data))
      .catch(error => {
        console.error("Failed to fetch achievements data, using mock data:", error);
        setAchievements(mockAchievementsData);
      });
  }, []);

  if (!achievements) {
    return (
      <section id="achievements" className="py-20 bg-gradient-to-b from-[var(--color-section-bg-end)] to-[var(--color-section-bg-start)] relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="text-white text-xl">Loading...</div>
        </div>
      </section>
    );
  }

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Projects':
        return (
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        );
      case 'Clients':
        return (
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        );
      case 'Experience':
        return (
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
        );
      case 'Support':
        return (
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192L5.636 18.364M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"></path>
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section id="achievements" className="py-20 bg-gradient-to-b from-gray-900 to-gray-800 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-purple-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-5 animate-blob"></div>
        <div className="absolute top-2/3 left-1/4 w-64 h-64 bg-indigo-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-5 animate-blob animation-delay-2000"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16 fadeIn">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[var(--color-primary-light)] to-[var(--color-secondary)]">
            Achievement Statistics
          </h2>
          <div className="w-12 md:w-16 h-1 bg-gradient-to-r from-[var(--color-primary-light)] to-[var(--color-secondary)] mx-auto rounded-full mb-4"></div>
          <p className="text-white/70 max-w-2xl mx-auto">Beberapa statistik yang mencerminkan pengalaman dan keberhasilan saya dalam menyelesaikan berbagai proyek</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {achievements.map((achievement, index) => (
            <div
              key={achievement.id}
              className={`bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-6 text-center border border-white/20 transform transition-all duration-500 hover:scale-105 hover:shadow-2xl ${
                index === 0 ? 'fadeIn delay-200' :
                index === 1 ? 'fadeIn delay-300' :
                index === 2 ? 'fadeIn delay-400' :
                'fadeIn delay-500'
              }`}
            >
              <div className="text-[var(--color-primary-light)] flex justify-center mb-4">
                <div className="p-3 rounded-full bg-gradient-to-r from-[var(--color-primary)]/20 to-[var(--color-secondary)]/20">
                  {getIcon(achievement.icon)}
                </div>
              </div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-2 bg-clip-text text-transparent bg-gradient-to-r from-[var(--color-primary-light)] to-[var(--color-secondary)]">
                {achievement.number}
              </div>
              <div className="text-white/80 text-sm md:text-base">
                {achievement.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementStatsSection;