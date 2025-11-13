import { useState, useEffect } from 'react';
import axios from 'axios';

// Mock data for when server is not available
const mockResumeData = {
  education: {
    university: "Universitas Sam Ratulangi",
    period: "2020 - 2024",
    major: "Teknik Informatika",
    courses: [
      "Algoritma dan Pemrograman",
      "Struktur Data",
      "Basis Data",
      "Pemrograman Web",
      "Sistem Operasi"
    ]
  },
  experiences: [
    {
      title: "Frontend Developer",
      period: "2022 - Sekarang",
      description: "Mengembangkan antarmuka pengguna interaktif menggunakan React, JavaScript, dan teknologi web modern lainnya."
    },
    {
      title: "Web Design Freelancer",
      period: "2021 - 2022",
      description: "Merancang dan mengembangkan situs web untuk berbagai klien dengan fokus pada pengalaman pengguna yang optimal."
    }
  ],
  skills: {
    "Programming Languages": ["JavaScript", "Python", "Java"],
    "Frameworks & Libraries": ["React", "Vue", "Node.js", "Express"],
    "Tools & Technologies": ["Git", "Webpack", "RESTful APIs", "Responsive Design"],
    "Databases": ["MySQL", "MongoDB", "Firebase"]
  },
  testimonials: [
    {
      quote: "Kualitas kerja yang sangat tinggi dan perhatian terhadap detail. Saya sangat merekomendasikan!",
      author: "John Doe",
      title: "Klien"
    }
  ]
};

const ResumeSection = () => {
  const [resume, setResume] = useState(null);
  const [activeTab, setActiveTab] = useState(0);

  useEffect(() => {
    axios.get('http://localhost:3000/resume')
      .then(res => setResume(res.data))
      .catch(error => {
        console.error("Failed to fetch resume data, using mock data:", error);
        setResume(mockResumeData);
      });
  }, []);

  if (!resume) {
    return (
      <section id="resume" className="py-20 bg-gradient-to-b from-[var(--color-section-bg-end)] to-[var(--color-section-bg-start)]">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="text-white text-xl">Loading...</div>
        </div>
      </section>
    );
  }

  const { education, experiences, skills, testimonials } = resume;

  return (
    <section id="resume" className="py-20 bg-gradient-to-b from-gray-900 to-gray-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-indigo-400">
            My Resume
          </h2>
          <div className="w-12 md:w-16 h-1 bg-gradient-to-r from-purple-400 to-indigo-400 mx-auto rounded-full"></div>
        </div>

        {/* Education & Experience Grid */}
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Education Column */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-purple-400">Education</h3>
            <div className="bg-white/5 p-6 rounded-lg border border-white/20">
              <h4 className="text-lg font-semibold text-white">{education.university}</h4>
              <p className="text-indigo-400 text-sm mb-2">{education.period}</p>
              <p className="text-white/80 mb-4">{education.major}</p>

              <h5 className="font-semibold text-white/90 mb-2">Relevant Courses:</h5>
              <ul className="list-disc list-inside text-white/70 text-sm space-y-1">
                {education.courses.map(course => <li key={course}>{course}</li>)}
              </ul>
            </div>
          </div>

          {/* Experience Column with Tabs */}
          <div className="space-y-4">
            <h3 className="text-2xl font-bold text-purple-400 mb-4">Experience</h3>
            <div className="flex border-b border-white/20">
              {experiences.map((exp, index) => (
                <button
                  key={index}
                  onClick={() => setActiveTab(index)}
                  className={`py-2 px-4 text-sm font-medium transition-colors duration-300 ${activeTab === index ? 'text-purple-400 border-b-2 border-purple-400' : 'text-white/60 hover:text-white'}`}
                >
                  {exp.title}
                </button>
              ))}
            </div>
            <div className="bg-white/5 p-6 rounded-lg border border-white/20 min-h-[150px]">
              <h4 className="text-lg font-semibold text-white">{experiences[activeTab].title}</h4>
              <p className="text-indigo-400 text-sm mb-2">{experiences[activeTab].period}</p>
              <p className="text-white/80">{experiences[activeTab].description}</p>
            </div>
          </div>
        </div>

        {/* Skills Gallery */}
        <div className="max-w-5xl mx-auto mb-20">
          <h3 className="text-2xl font-bold text-purple-400 text-center mb-8">Skills</h3>
          <div className="space-y-6">
            {Object.entries(skills).map(([category, items]) => (
              <div key={category}>
                <h4 className="text-lg font-semibold text-white mb-3">{category}</h4>
                <div className="flex flex-wrap gap-3">
                  {items.map(skill => (
                    <span key={skill} className="bg-white/10 text-white/80 text-sm font-medium px-3 py-1 rounded-full border border-white/20">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-purple-400 text-center mb-8">Testimonials</h3>
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gradient-to-br from-white/10 to-white/5 p-8 rounded-2xl border border-white/20 text-center relative">
              <div className="absolute top-0 left-8 -translate-y-1/2 text-6xl text-indigo-400/30 font-serif">"</div>
              <p className="italic text-white/90 mb-4">{testimonial.quote}</p>
              <h4 className="font-bold text-white">{testimonial.author}</h4>
              <p className="text-sm text-white/60">{testimonial.title}</p>
            </div>
          ))}
        </div>

        {/* Download CV Button */}
        <div className="text-center mt-20">
          <a
            href="/CV_Imanuel_Walintukan.pdf"  /* File CV Anda di folder public */
            download="CV_Imanuel_Walintukan.pdf"  /* Nama file saat diunduh */
            className="inline-flex items-center gap-3 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-3 rounded-full font-bold text-base transition-all duration-300 transform hover:scale-110 shadow-xl hover:shadow-purple-500/30"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
            Download CV
          </a>
        </div>
      </div>
    </section>
  );
};

export default ResumeSection;