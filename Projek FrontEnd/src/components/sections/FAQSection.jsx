import { useState, useEffect } from 'react';
import axios from 'axios';

// Mock data for when server is not available
const mockFAQsData = [
  {
    id: 1,
    question: "Berapa lama waktu yang dibutuhkan untuk menyelesaikan proyek?",
    answer: "Durasi proyek bervariasi tergantung kompleksitas dan ruang lingkup proyek. Untuk proyek website sederhana, waktu yang dibutuhkan sekitar 2-4 minggu, sedangkan proyek kompleks bisa mencapai 2-3 bulan."
  },
  {
    id: 2,
    question: "Apa saja teknologi yang Anda gunakan?",
    answer: "Saya menggunakan teknologi modern seperti React, JavaScript, HTML, CSS, Node.js, dan banyak lagi tergantung kebutuhan proyek khususnya."
  },
  {
    id: 3,
    question: "Apakah Anda menyediakan dukungan setelah proyek selesai?",
    answer: "Ya, saya menyediakan dukungan pasca-proyek termasuk perbaikan bug dan pemeliharaan minor untuk jangka waktu tertentu."
  },
  {
    id: 4,
    question: "Bagaimana cara kerja kolaborasi dengan Anda?",
    answer: "Saya bekerja secara iteratif dan transparan, memberikan pembaruan berkala dan melibatkan klien dalam proses review untuk memastikan hasil sesuai harapan."
  }
];

const FAQSection = () => {
  const [faqs, setFaqs] = useState(null);
  const [activeIndex, setActiveIndex] = useState(null);

  useEffect(() => {
    axios.get('http://localhost:3000/faq')
      .then(res => setFaqs(res.data))
      .catch(error => {
        console.error("Failed to fetch FAQs data, using mock data:", error);
        setFaqs(mockFAQsData);
      });
  }, []);

  if (!faqs) {
    return (
      <section id="faq" className="py-20 bg-gradient-to-b from-[var(--color-section-bg-start)] to-[var(--color-section-bg-end)] relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="text-white text-xl">Loading...</div>
        </div>
      </section>
    );
  }

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 bg-gradient-to-b from-gray-800 to-gray-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-purple-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-5 animate-blob"></div>
        <div className="absolute top-2/3 left-1/4 w-64 h-64 bg-indigo-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-5 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16 fadeIn">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-400">
            Frequently Asked Questions
          </h2>
          <div className="w-12 md:w-16 h-1 bg-gradient-to-r from-purple-400 to-indigo-400 mx-auto rounded-full mb-4"></div>
          <p className="text-white/70 max-w-2xl mx-auto">Temukan jawaban untuk pertanyaan-pertanyaan umum tentang layanan dan proses kerja saya</p>
        </div>

        <div className="max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <div
              key={faq.id}
              className="mb-4 bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl border border-white/20 overflow-hidden"
            >
              <button
                className="w-full p-6 text-left flex justify-between items-center"
                onClick={() => toggleFAQ(index)}
                aria-expanded={activeIndex === index}
              >
                <span className="text-lg font-semibold text-white">{faq.question}</span>
                <svg
                  className={`w-6 h-6 text-purple-400 transform transition-transform duration-300 ${
                    activeIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                </svg>
              </button>

              <div
                className={`transition-all duration-300 ease-in-out overflow-hidden ${
                  activeIndex === index ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-6 pb-6 text-white/80 border-t border-white/10">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;