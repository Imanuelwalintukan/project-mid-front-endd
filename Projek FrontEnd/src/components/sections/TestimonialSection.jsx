import { useState, useEffect } from 'react';
import axios from 'axios';

// Mock data for when server is not available
const mockTestimonialsData = [
  {
    id: 1,
    content: "Kualitas kerja yang luar biasa dan perhatian terhadap detail. Proyek selesai sesuai tenggat waktu dengan hasil yang melebihi ekspektasi.",
    avatar: "/src/assets/react.svg",
    name: "John Doe",
    role: "Product Manager, TechCorp",
    rating: 5
  },
  {
    id: 2,
    content: "Sangat profesional dan komunikatif. Merekomendasikan untuk proyek pengembangan web yang kompleks.",
    avatar: "/src/assets/react.svg",
    name: "Jane Smith",
    role: "CEO, StartupX",
    rating: 5
  },
  {
    id: 3,
    content: "Pemecahan masalah yang kreatif dan solusi teknis yang inovatif. Menyediakan nilai tambah yang luar biasa.",
    avatar: "/src/assets/react.svg",
    name: "Robert Johnson",
    role: "CTO, Innovate Inc.",
    rating: 4
  }
];

const TestimonialSection = () => {
  const [testimonials, setTestimonials] = useState(null);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    axios.get('http://localhost:3000/testimonials')
      .then(res => setTestimonials(res.data))
      .catch(error => {
        console.error("Failed to fetch testimonials data, using mock data:", error);
        setTestimonials(mockTestimonialsData);
      });
  }, []);

  useEffect(() => {
    let interval;
    
    // Only set interval when testimonials exist and have data
    if (testimonials && testimonials.length > 0) {
      interval = setInterval(() => {
        setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
      }, 5000); // Change testimonial every 5 seconds
    }

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [testimonials]);

  if (!testimonials) {
    return (
      <section id="testimonials" className="py-20 bg-gradient-to-b from-[var(--color-section-bg-start)] to-[var(--color-section-bg-end)] relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="text-white text-xl">Loading...</div>
        </div>
      </section>
    );
  }

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <svg
        key={i}
        className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-white/30'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-gray-800 to-gray-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-purple-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-5 animate-blob"></div>
        <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-indigo-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-5 animate-blob animation-delay-4000"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16 fadeIn">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-400">
            Testimonials
          </h2>
          <div className="w-12 md:w-16 h-1 bg-gradient-to-r from-purple-400 to-indigo-400 mx-auto rounded-full mb-4"></div>
          <p className="text-white/70 max-w-2xl mx-auto">Apa yang dikatakan klien saya tentang pengalaman kerja sama dengan saya</p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-8 md:p-12 shadow-2xl border border-white/20 relative">
            <div className="absolute top-0 left-8 -translate-y-1/2 text-6xl text-[var(--color-secondary)]/20 font-serif">"</div>

            <div className="flex flex-col md:flex-row items-center gap-8">
              <div className="flex-shrink-0">
                <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-[var(--color-primary)]/30">
                  <img
                    src={testimonials[currentTestimonial].avatar}
                    alt={testimonials[currentTestimonial].name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              <div className="text-center md:text-left">
                <p className="text-white/90 italic text-lg mb-6">"{testimonials[currentTestimonial].content}"</p>
                <div className="flex justify-center md:justify-start mb-2">
                  {renderStars(testimonials[currentTestimonial].rating)}
                </div>
                <h4 className="font-bold text-white text-lg">{testimonials[currentTestimonial].name}</h4>
                <p className="text-[var(--color-primary-light)]">{testimonials[currentTestimonial].role}</p>
              </div>
            </div>

            {/* Testimonial indicators */}
            <div className="flex justify-center mt-8 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full ${
                    index === currentTestimonial
                      ? 'bg-[var(--color-primary)]'
                      : 'bg-white/30'
                  }`}
                  aria-label={`View testimonial ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;