import { useState, useEffect } from 'react';
import axios from 'axios';

// Mock data for when server is not available
// Try different possible paths for certificate image
const mockCertificatesData = [
  {
    id: 1,
    title: "Certificate",
    image: "/certificate.png"  // Common path in public folder
  },
  {
    id: 2,
    title: "Certificate",
    image: "/IMG/certificate.png"  // Alternative with uppercase IMG
  },
  {
    id: 3,
    title: "Certificate",
    image: "/img/certificate.png"  // Alternative with lowercase img
  },
  {
    id: 4,
    title: "Certificate",
    image: "/img/certificates/certificate.png"  // Path in subfolder
  }
];

const CertificatesSection = () => {
  const [certificates, setCertificates] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:3000/certificates')
      .then(res => setCertificates(res.data))
      .catch(error => {
        console.error("Failed to fetch certificates data, using mock data:", error);
        setCertificates(mockCertificatesData);
      });
  }, []);

  if (!certificates) {
    return (
      <section id="certificates" className="py-20 bg-gradient-to-b from-[var(--color-section-bg-start)] to-[var(--color-section-bg-end)]">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="text-white text-xl">Loading...</div>
        </div>
      </section>
    );
  }

  return (
    <section id="certificates" className="py-20 bg-gradient-to-b from-gray-800 to-gray-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-400">
            My Certificates
          </h2>
          <div className="w-12 md:w-16 h-1 bg-gradient-to-r from-purple-400 to-indigo-400 mx-auto rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {certificates.map((cert, index) => (
            <div key={cert.id} className="group relative overflow-hidden rounded-lg shadow-lg border-2 border-white/20 aspect-video bg-slate-800">
              <img 
                src={cert.image} 
                alt={cert.title} 
                className="w-full h-full object-cover transform transition-transform duration-500 group-hover:scale-110" 
                onError={(e) => {
                  // Fallback jika gambar tidak ditemukan - menggunakan gambar dari public folder
                  e.target.src = "/assets/react.svg"; // fallback image dalam folder public
                  e.target.alt = "Certificate placeholder";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4">
                <h3 className="text-lg font-bold text-white text-center">{cert.title}</h3>
              </div>
            </div>
          ))}
        </div>
        <p className="text-center text-white/60 mt-8 text-sm">Note: Please place your certificate images in the `public/img/certificates/` directory.</p>
      </div>
    </section>
  );
};

export default CertificatesSection;