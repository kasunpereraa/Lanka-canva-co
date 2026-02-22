import { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from '@google/genai';
import { MessageSquare, X, Send, Sparkles, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';
import { paintings } from '../data/paintings';

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

export default function CuratorChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string }[]>([
    { role: 'model', text: "Welcome to Lanka Canva Co. I am your personal art curator. How can I assist you in finding the perfect piece for your collection today?" }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      const model = "gemini-3-flash-preview";
      const systemInstruction = `
        You are "The Curator" for Lanka Canva Co., a luxury fine art marketplace. 
        Your goal is to help users find paintings from our collection that match their taste, room decor, or emotional needs.
        
        Our current collection includes:
        ${JSON.stringify(paintings.map(p => ({ 
          id: p.id, 
          title: p.title, 
          artist: p.artist, 
          category: p.category, 
          description: p.description,
          price: p.price
        })))}

        Guidelines:
        - Be sophisticated, knowledgeable, and helpful.
        - Use art terminology (e.g., brushwork, palette, composition, atmosphere).
        - If a user describes a room (e.g., "minimalist living room with grey walls"), suggest specific pieces.
        - If a user mentions a mood (e.g., "I want something calming"), recommend relevant works.
        - Always mention the artist and why the piece fits their request.
        - Keep responses concise but elegant.
        - Use markdown for formatting.
      `;

      const response = await ai.models.generateContent({
        model,
        contents: messages.concat({ role: 'user', text: userMessage }).map(m => ({
          role: m.role,
          parts: [{ text: m.text }]
        })),
        config: { systemInstruction }
      });

      const text = response.text || "I apologize, but I'm having trouble connecting to my art database. How else can I help?";
      setMessages(prev => [...prev, { role: 'model', text }]);
    } catch (error) {
      console.error('AI Error:', error);
      setMessages(prev => [...prev, { role: 'model', text: "I'm sorry, I encountered an error. Please try again in a moment." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Toggle Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-8 right-8 z-50 bg-art-ink text-white p-4 rounded-full shadow-2xl hover:bg-art-gold transition-all duration-300 group"
      >
        <Sparkles className="group-hover:scale-110 transition-transform" size={24} />
      </button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-8 z-50 w-[400px] h-[600px] bg-white shadow-2xl flex flex-col border border-art-ink/10 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-art-ink text-white p-6 flex justify-between items-center">
              <div>
                <h3 className="font-serif text-xl">The Curator</h3>
                <p className="text-[10px] uppercase tracking-widest text-art-gold">Personal Art Advisor</p>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:text-art-gold transition-colors">
                <X size={20} />
              </button>
            </div>

            {/* Messages */}
            <div 
              ref={scrollRef}
              className="flex-grow overflow-y-auto p-6 space-y-6 bg-art-bg/30"
            >
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[85%] p-4 text-sm leading-relaxed ${
                    m.role === 'user' 
                      ? 'bg-art-ink text-white rounded-tl-2xl rounded-tr-2xl rounded-bl-2xl' 
                      : 'bg-white border border-art-ink/5 rounded-tl-2xl rounded-tr-2xl rounded-br-2xl shadow-sm'
                  }`}>
                    <div className="markdown-body">
                      <ReactMarkdown>{m.text}</ReactMarkdown>
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="bg-white border border-art-ink/5 p-4 rounded-2xl shadow-sm">
                    <Loader2 size={16} className="animate-spin text-art-gold" />
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-art-ink/10 bg-white">
              <div className="relative">
                <input 
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask for a recommendation..."
                  className="w-full bg-art-bg border border-art-ink/10 pl-4 pr-12 py-3 text-sm focus:outline-none focus:border-art-gold transition-colors"
                />
                <button 
                  onClick={handleSend}
                  disabled={isLoading}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-art-ink hover:text-art-gold transition-colors disabled:opacity-50"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
