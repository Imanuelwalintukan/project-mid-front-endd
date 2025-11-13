import { useState, useEffect } from 'react';
import axios from 'axios';

// Mock data for when server is not available
const mockContactData = {
  description: "Silakan kirim pesan kepada saya melalui formulir di bawah ini. Saya akan segera merespons pesan Anda.",
  email: "imanuel@example.com",
  social: {
    whatsapp: "https://wa.me/123456789",
    messenger: "#",
  }
};

const ContactSection = () => {
  const [contact, setContact] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [formErrors, setFormErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    axios.get('http://localhost:3000/contact')
      .then(res => setContact(res.data))
      .catch(error => {
        console.error("Failed to fetch contact data, using mock data:", error);
        setContact(mockContactData);
      });
  }, []);

  if (!contact) {
    return (
      <section id="contact" className="py-20 bg-gradient-to-b from-[var(--color-section-bg-start)] to-[var(--color-section-bg-end)] relative overflow-hidden">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="text-white text-xl">Loading...</div>
        </div>
      </section>
    );
  }

  const validateField = (name, value) => {
    switch (name) {
      case 'name':
        return value.trim() ? '' : 'Nama harus diisi';
      case 'email':
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(value) ? '' : 'Email tidak valid';
      case 'subject':
        return value.trim() ? '' : 'Subjek harus diisi';
      case 'message':
        return value.trim() ? '' : 'Pesan harus diisi';
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });

    // Validate field as user types
    const error = validateField(name, value);
    setFormErrors({
      ...formErrors,
      [name]: error
    });
  };

  const validateForm = () => {
    const errors = {};
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key]);
      if (error) errors[key] = error;
    });
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      setIsSubmitting(true);
      setSubmitError('');

      // Simulate API call
      setTimeout(() => {
        setIsSubmitting(false);
        setSubmitSuccess(true);
        setFormData({ name: '', email: '', subject: '', message: '' });

        // Reset success message after 5 seconds
        setTimeout(() => setSubmitSuccess(false), 5000);
      }, 1500);
    }
  };

  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-gray-800 to-gray-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-purple-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-5 animate-blob"></div>
        <div className="absolute top-3/4 left-1/4 w-64 h-64 bg-indigo-500 rounded-full mix-blend-soft-light filter blur-3xl opacity-5 animate-blob animation-delay-2000"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center mb-16 fadeIn">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-400">
            Contact Me
          </h2>
          <div className="w-12 md:w-16 h-1 bg-gradient-to-r from-purple-400 to-indigo-400 mx-auto rounded-full mb-2"></div>
          <p className="text-white/70 max-w-2xl mx-auto">{contact.description}</p>
        </div>

        <div className="max-w-3xl mx-auto bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-xl rounded-2xl p-6 md:p-8 shadow-2xl border border-white/20">
          {submitSuccess && (
            <div className="mb-6 p-4 bg-green-500/20 border border-green-500/30 rounded-lg text-green-300 text-center fadeIn">
              Pesan Anda telah berhasil dikirim! Saya akan segera menghubungi Anda.
            </div>
          )}

          {submitError && (
            <div className="mb-6 p-4 bg-red-500/20 border border-red-500/30 rounded-lg text-red-300 text-center">
              {submitError}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="relative">
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`w-full bg-white/10 border ${
                    formErrors.name ? 'border-red-500' : 'border-white/20'
                  } rounded-lg py-3 px-4 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all`}
                />
                {formErrors.name && (
                  <p className="text-red-400 text-sm mt-1 absolute">{formErrors.name}</p>
                )}
              </div>

              <div className="relative">
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`w-full bg-white/10 border ${
                    formErrors.email ? 'border-red-500' : 'border-white/20'
                  } rounded-lg py-3 px-4 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all`}
                />
                {formErrors.email && (
                  <p className="text-red-400 text-sm mt-1 absolute">{formErrors.email}</p>
                )}
              </div>
            </div>

            <div className="mb-6">
              <div className="relative">
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  className={`w-full bg-white/10 border ${
                    formErrors.subject ? 'border-red-500' : 'border-white/20'
                  } rounded-lg py-3 px-4 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all`}
                />
                {formErrors.subject && (
                  <p className="text-red-400 text-sm mt-1 absolute">{formErrors.subject}</p>
                )}
              </div>
            </div>

            <div className="mb-6">
              <div className="relative">
                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  className={`w-full bg-white/10 border ${
                    formErrors.message ? 'border-red-500' : 'border-white/20'
                  } rounded-lg py-3 px-4 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-purple-400 transition-all`}
                ></textarea>
                {formErrors.message && (
                  <p className="text-red-400 text-sm mt-1 absolute">{formErrors.message}</p>
                )}
              </div>
            </div>

            <div className="text-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className={`bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-3 rounded-full font-bold text-base transition-all duration-300 transform hover:scale-110 shadow-xl hover:shadow-purple-500/30 flex items-center justify-center ${
                  isSubmitting ? 'opacity-70 cursor-not-allowed' : ''
                }`}
              >
                {isSubmitting ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Sending...
                  </>
                ) : (
                  'Send Message'
                )}
              </button>
            </div>
          </form>

          <div className="mt-8 text-center">
            <p className="text-white/70 mb-4">Or contact me via:</p>
            <div className="flex justify-center gap-6">
              <a href={contact.social.whatsapp} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-purple-400 transition-colors duration-300 group">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-r from-purple-500/20 to-indigo-500/20 group-hover:from-purple-500/40 group-hover:to-indigo-500/40 transition-all">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.89-5.451 0-9.887 4.434-9.889 9.884-.001 2.225.651 4.315 1.919 6.066l-1.225 4.429 4.52-1.186z"/></svg>
                </div>
              </a>
              <a href={contact.social.messenger} target="_blank" rel="noopener noreferrer" className="text-white/70 hover:text-purple-400 transition-colors duration-300 group">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-r from-purple-500/20 to-indigo-500/20 group-hover:from-purple-500/40 group-hover:to-indigo-500/40 transition-all">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12c2.463 0 4.765-.733 6.69-2.002L24 24l-1.307-5.307A11.953 11.953 0 0024 12c0-6.627-5.373-12-12-12zm1.14 16.422l-2.36-2.664-4.92 2.664 5.46-5.94-2.36-2.664 4.92 2.664-5.46-5.94 7.5 8.1-2.84 2.784z"/></svg>
                </div>
              </a>
              <a href={`mailto:${contact.email}`} className="text-white/70 hover:text-purple-400 transition-colors duration-300 group">
                <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-r from-purple-500/20 to-indigo-500/20 group-hover:from-purple-500/40 group-hover:to-indigo-500/40 transition-all">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M22 6c0-1.1-.9-2-2-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6zm-2 0l-8 5-8-5h16zm0 12H4V8l8 5 8-5v10z"/></svg>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;