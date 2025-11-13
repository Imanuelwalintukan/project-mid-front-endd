import { useState, useEffect } from 'react';
import axios from 'axios';

// Mock data for when server is not available
const mockPortfolioData = {
  description: "Berikut adalah kumpulan karya-karya terbaik saya dalam berbagai bidang pengembangan perangkat lunak.",
  items: [
    {
      id: 1,
      title: "E-Commerce Website",
      category: "Web Development",
      image: "/src/assets/react.svg",
      description: "Website e-commerce modern dengan fitur keranjang belanja dan sistem pembayaran.",
      technologies: ["React", "Node.js", "MongoDB"]
    },
    {
      id: 2,
      title: "Task Management App",
      category: "Web Application",
      image: "/src/assets/react.svg",
      description: "Aplikasi manajemen tugas kolaboratif untuk tim kerja.",
      technologies: ["React", "Firebase", "Material UI"]
    },
    {
      id: 3,
      title: "Dashboard Analytics",
      category: "Data Visualization",
      image: "/src/assets/react.svg",
      description: "Dashboard analitik real-time dengan grafik interaktif.",
      technologies: ["React", "D3.js", "Express"]
    }
  ]
};

const PortfolioSection = () => {
  const [portfolio, setPortfolio] = useState(null);
  const [filter, setFilter] = useState('all');
  const [filteredItems, setFilteredItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Handle Escape key press - moved here to ensure it's called on every render
  useEffect(() => {
    const handleEsc = (event) => {
      if (event.keyCode === 27 && lightboxOpen) {
        closeLightbox();
      }
    };

    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [lightboxOpen, lightboxOpen]); // Added dependency to ensure consistent behavior

  useEffect(() => {
    axios.get('http://localhost:3000/portfolio')
      .then(res => {
        setPortfolio(res.data);
        setFilteredItems(res.data.items);
      })
      .catch(error => {
        console.error("Failed to fetch portfolio data, using mock data:", error);
        setPortfolio(mockPortfolioData);
        setFilteredItems(mockPortfolioData.items);
      });
  }, []);

  useEffect(() => {
    if (portfolio) {
      if (filter === 'all') {
        setFilteredItems(portfolio.items);
      } else {
        setFilteredItems(portfolio.items.filter(item => item.category === filter));
      }
    }
  }, [filter, portfolio]);

  if (!portfolio) {
    return (
      <section id="portfolio" className="py-20 bg-gradient-to-b from-[var(--color-section-bg-end)] to-[var(--color-section-bg-start)] relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="text-white text-xl">Loading...</div>
        </div>
      </section>
    );
  }

  const filters = ['all', ...new Set(portfolio.items.map(item => item.category))];

  const openLightbox = (item) => {
    setSelectedItem(item);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    setSelectedItem(null);
    document.body.style.overflow = 'auto'; // Re-enable scrolling
  };

  return (
    <section id="portfolio" className="py-20 bg-gradient-to-b from-gray-900 to-gray-800 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/3 left-1/4 w-64 h-64 bg-[var(--color-primary)] rounded-full mix-blend-soft-light filter blur-3xl opacity-5 animate-blob"></div>
        <div className="absolute top-2/3 right-1/4 w-64 h-64 bg-[var(--color-secondary)] rounded-full mix-blend-soft-light filter blur-3xl opacity-5 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16 fadeIn">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-[var(--color-primary-light)] to-[var(--color-secondary)]">
            Portfolio
          </h2>
          <div className="w-12 md:w-16 h-1 bg-gradient-to-r from-[var(--color-primary-light)] to-[var(--color-secondary)] mx-auto rounded-full"></div>
          <p className="text-white/70 mt-4 max-w-2xl mx-auto">{portfolio.description}</p>
        </div>

        <div className="flex justify-center flex-wrap gap-2 md:gap-4 mb-12 fadeIn delay-100">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 text-sm md:text-base font-semibold rounded-full transition-colors duration-300 capitalize ${
                filter === f
                  ? 'bg-gradient-to-r from-[var(--color-primary)] to-[var(--color-secondary)] text-white shadow-lg'
                  : 'bg-white/10 text-white/80 hover:bg-white/20'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Scrollable container for portfolio items */}
        <div className="overflow-x-auto pb-4 -mx-4 px-4">
          <div className="flex gap-4 md:gap-6 min-w-max">
            {filteredItems.map((item, index) => (
              <div
                key={item.id}
                className={`group relative overflow-hidden rounded-lg shadow-lg border-2 border-white/20 flex-shrink-0 w-64 h-64 cursor-pointer transition-transform duration-300 hover:scale-105 ${
                  index === 0 ? 'fadeIn delay-200' :
                  index === 1 ? 'fadeIn delay-300' :
                  index === 2 ? 'fadeIn delay-400' :
                  index === 3 ? 'fadeIn delay-500' :
                  index === 4 ? 'fadeIn delay-600' :
                  index === 5 ? 'fadeIn delay-700' :
                  index === 6 ? 'fadeIn delay-800' :
                  index === 7 ? 'fadeIn delay-900' :
                  'fadeIn delay-1000'
                }`}
                onClick={() => openLightbox(item)}
              >
                <img src={item.image} alt={item.title} className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
                  <p className="text-sm text-[var(--color-primary-light)] capitalize">{item.category}</p>
                </div>
                {/* Lightbox icon overlay */}
                <div className="absolute top-3 right-3 bg-black/50 rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxOpen && selectedItem && (
        <div
          className="fixed inset-0 bg-black/90 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={closeLightbox}
        >
          <div
            className="relative bg-slate-900 rounded-xl max-w-4xl max-h-[90vh] w-full overflow-hidden border border-white/20"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 z-10 text-white bg-black/50 rounded-full p-2 hover:bg-black/70 transition-colors"
              onClick={closeLightbox}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
              </svg>
            </button>

            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/2 flex items-center justify-center p-4">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="max-h-[70vh] object-contain rounded-lg"
                />
              </div>

              <div className="md:w-1/2 p-6 overflow-y-auto max-h-[70vh]">
                <h3 className="text-2xl font-bold text-white mb-2">{selectedItem.title}</h3>
                <p className="text-[var(--color-primary-light)] capitalize mb-4">{selectedItem.category}</p>

                <p className="text-white/80 mb-4">{selectedItem.description}</p>

                <div className="mt-4">
                  <h4 className="text-lg font-semibold text-white mb-2">Teknologi:</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedItem.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className="bg-gradient-to-r from-[var(--color-primary)]/20 to-[var(--color-secondary)]/20 text-white/90 text-sm px-3 py-1 rounded-full border border-white/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default PortfolioSection;