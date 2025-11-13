import { useState } from 'react';

const PortfolioAssistant = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { id: 1, text: 'Halo! Saya adalah asisten portfolio, ada yang bisa saya bantu?', sender: 'assistant' }
  ]);
  const [inputValue, setInputValue] = useState('');

  const sendMessages = (msg) => {
    if (!msg.trim()) return;

    const newMessage = {
      id: messages.length + 1,
      text: msg,
      sender: 'user'
    };

    const newMessages = [...messages, newMessage];
    setMessages(newMessages);
    setInputValue('');

    // Simulate assistant response
    setTimeout(() => {
      const responses = [
        'Terima kasih atas pertanyaan Anda!',
        'Saya akan mencoba membantu Anda dengan pertanyaan tersebut.',
        'Anda bisa menjelajahi portfolio saya untuk informasi lebih lanjut.',
        'Silakan lihat bagian resume untuk informasi pendidikan dan pengalaman saya.',
        'Silakan hubungi saya melalui form kontak jika Anda tertarik bekerja sama.'
      ];
      const assistantMessage = {
        id: newMessages.length + 1,
        text: responses[Math.floor(Math.random() * responses.length)],
        sender: 'assistant'
      };
      setMessages(prev => [...prev, assistantMessage]);
    }, 1000);
  };

  return (
    <div className="fixed bottom-4 right-4 z-50">
      {isOpen ? (
        <div className="w-80 bg-white/10 backdrop-blur-md rounded-lg shadow-lg border border-white/20 overflow-hidden">
          <div className="bg-purple-500/80 p-3 flex justify-between items-center">
            <span className="text-white font-bold">Portfolio Assistant</span>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-gray-300"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                      d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="h-64 overflow-y-auto p-3">
            {messages.map(msg => (
              <div 
                key={msg.id} 
                className={`mb-2 p-2 rounded-lg max-w-[80%] ${
                  msg.sender === 'user' 
                    ? 'bg-purple-500 text-white ml-auto' 
                    : 'bg-white/20 text-white'
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>
          
          <div className="p-3 border-t border-white/20">
            <div className="flex">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessages(inputValue)}
                placeholder="Ketik pesan..."
                className="flex-1 bg-white/10 text-white px-3 py-2 rounded-l focus:outline-none focus:ring-1 focus:ring-purple-500"
              />
              <button
                onClick={() => sendMessages(inputValue)}
                className="bg-purple-500 text-white px-4 py-2 rounded-r hover:bg-purple-500/90"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                        d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-[var(--color-primary)] text-white p-3 rounded-full shadow-lg hover:bg-[var(--color-primary)]/90 transition-all"
          aria-label="Open Portfolio Assistant"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" 
                  d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
          </svg>
        </button>
      )}
    </div>
  );
};

export default PortfolioAssistant;