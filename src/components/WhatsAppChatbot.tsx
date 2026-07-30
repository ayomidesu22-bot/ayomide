import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, X, Send, Sparkles, CheckCheck, PhoneCall, Bot, ArrowRight, Circle, Calendar } from 'lucide-react';

interface WhatsAppChatbotProps {
  phoneNumber?: string;
  onOpenCalendly?: () => void;
}

export const WhatsAppChatbot: React.FC<WhatsAppChatbotProps> = ({
  phoneNumber = '2348106039398',
  onOpenCalendly,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [hasUnread, setHasUnread] = useState(true);
  const [userMessage, setUserMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<{ id: string; sender: 'bot' | 'user'; text: string; time: string }[]>([
    {
      id: '1',
      sender: 'bot',
      text: "👋 Hi there! I'm Ayomide. Welcome to my portfolio! How can I help you elevate your web design or product today?",
      time: 'Just now',
    },
  ]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setHasUnread(false);
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatHistory, isOpen]);

  const starterPrompts = [
    "I need a high-converting website redesign 🚀",
    "I'd like to discuss a UI/UX project 🎨",
    "How much does a custom design system cost? 💰",
    "Are you available for freelance / contract work? 💼",
  ];

  const handleSendToWhatsApp = (customText?: string) => {
    const textToSend = customText || userMessage;
    if (!textToSend.trim()) return;

    // Add user message to mini chat preview
    const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const newUserMsg = {
      id: Date.now().toString(),
      sender: 'user' as const,
      text: textToSend,
      time: now,
    };

    setChatHistory((prev) => [...prev, newUserMsg]);
    setUserMessage('');

    // Open WhatsApp URL
    const encodedMessage = encodeURIComponent(textToSend);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    
    // Slight delay so user sees message added before opening WhatsApp tab
    setTimeout(() => {
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    }, 400);
  };

  const handleQuickPromptClick = (prompt: string) => {
    handleSendToWhatsApp(prompt);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Expanded Chat Widget Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.9, transformOrigin: 'bottom right' }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="mb-4 w-[340px] sm:w-[380px] bg-[#0c0d14] border border-white/15 rounded-3xl shadow-2xl shadow-emerald-950/50 overflow-hidden flex flex-col backdrop-blur-2xl"
          >
            {/* Widget Header */}
            <div className="p-4 bg-gradient-to-r from-emerald-900/80 via-teal-900/60 to-neutral-900/90 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-11 h-11 rounded-full overflow-hidden border-2 border-emerald-400/80 p-0.5 bg-emerald-950">
                    <img
                      src="https://res.cloudinary.com/qlpaofpk/image/upload/v1783688660/ChatGPT_Image_May_11_2026_04_39_09_PM_g5p17y.png"
                      alt="Ayomide Avatar"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover rounded-full"
                    />
                  </div>
                  <span className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full bg-emerald-500 border-2 border-[#0c0d14] animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-display font-bold text-white text-base">Ayomide</h3>
                    <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-wider border border-emerald-500/30">
                      Online
                    </span>
                  </div>
                  <p className="text-xs text-emerald-200/80 font-mono flex items-center gap-1 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping inline-block" />
                    Usually replies in minutes
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-xl text-neutral-400 hover:text-white hover:bg-white/10 transition-colors"
                aria-label="Close Chat"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Chat Body */}
            <div className="p-4 h-[320px] overflow-y-auto space-y-3.5 bg-gradient-to-b from-[#090a10] to-[#0d0e17] scrollbar-thin scrollbar-thumb-white/10">
              {/* Security/Direct Notice */}
              <div className="text-center py-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[11px] text-emerald-300 font-mono">
                  <Sparkles className="w-3 h-3 text-emerald-400" />
                  Direct WhatsApp Chat Channel
                </span>
              </div>

              {/* Chat Messages */}
              {chatHistory.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-lg ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-br-none font-medium'
                        : 'bg-neutral-900/90 border border-white/10 text-neutral-200 rounded-bl-none'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <div className="flex items-center gap-1 mt-1 text-[10px] text-neutral-400 font-mono px-1">
                    <span>{msg.time}</span>
                    {msg.sender === 'user' && <CheckCheck className="w-3 h-3 text-emerald-400" />}
                  </div>
                </div>
              ))}

              {/* Quick Prompt Suggestions */}
              {chatHistory.length <= 2 && (
                <div className="pt-2">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-neutral-400 mb-2 px-1">
                    Quick Suggestions:
                  </p>
                  <div className="flex flex-col gap-1.5">
                    {starterPrompts.map((prompt, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleQuickPromptClick(prompt)}
                        className="text-left px-3 py-2 rounded-xl bg-white/5 border border-white/10 hover:border-emerald-500/50 hover:bg-emerald-500/10 text-xs text-neutral-300 hover:text-emerald-300 transition-all flex items-center justify-between group"
                      >
                        <span className="line-clamp-1">{prompt}</span>
                        <ArrowRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all text-emerald-400 shrink-0 ml-2" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Chat Footer / Input Area */}
            <div className="p-3 bg-neutral-950/90 border-t border-white/10 flex flex-col gap-2">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendToWhatsApp();
                }}
                className="flex items-center gap-2"
              >
                <input
                  type="text"
                  value={userMessage}
                  onChange={(e) => setUserMessage(e.target.value)}
                  placeholder="Type your message..."
                  className="flex-1 bg-neutral-900 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all"
                />
                <button
                  type="submit"
                  disabled={!userMessage.trim()}
                  className="p-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white disabled:opacity-40 disabled:cursor-not-allowed shadow-lg shadow-emerald-500/20 transition-all shrink-0"
                  aria-label="Send Message"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>

              {/* Direct Quick Action Buttons */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                {onOpenCalendly ? (
                  <button
                    type="button"
                    onClick={() => {
                      onOpenCalendly();
                    }}
                    className="py-2 px-2.5 rounded-xl bg-cyan-600/20 hover:bg-cyan-600/30 border border-cyan-500/30 text-cyan-300 hover:text-cyan-200 text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all cursor-pointer"
                  >
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Book Call</span>
                  </button>
                ) : (
                  <a
                    href="https://calendly.com/ayomidesunday"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2 px-2.5 rounded-xl bg-cyan-600/20 hover:bg-cyan-600/30 border border-cyan-500/30 text-cyan-300 hover:text-cyan-200 text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all"
                  >
                    <Calendar className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Book Call</span>
                  </a>
                )}

                <a
                  href={`https://wa.me/${phoneNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-2.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/30 text-emerald-300 hover:text-emerald-200 text-[10px] font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all"
                >
                  <svg className="w-3.5 h-3.5 fill-current text-emerald-400" viewBox="0 0 24 24">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-1.157 4.228 4.228-1.111z" />
                  </svg>
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Toggle Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        data-cursor="hover"
        className="relative group p-4 rounded-full bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 text-white shadow-2xl shadow-emerald-500/40 border border-emerald-400/30 flex items-center justify-center transition-all duration-300"
        aria-label="Toggle WhatsApp Chatbot"
      >
        {/* Glowing pulse ring */}
        <span className="absolute -inset-1 rounded-full bg-emerald-500/30 blur-md group-hover:bg-emerald-500/60 transition-all duration-300 animate-pulse" />

        {/* Unread Message Notification Badge */}
        {hasUnread && !isOpen && (
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white shadow-lg border-2 border-[#050505]">
            1
          </span>
        )}

        {/* WhatsApp Icon */}
        <div className="relative z-10 flex items-center justify-center">
          {isOpen ? (
            <X className="w-6 h-6 text-white" />
          ) : (
            <svg className="w-6 h-6 fill-current text-white" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-1.157 4.228 4.228-1.111z" />
            </svg>
          )}
        </div>
      </motion.button>
    </div>
  );
};
