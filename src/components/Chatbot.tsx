import { useState, useEffect, useRef } from 'react';
import { MessageCircle, X, Send, Phone, Mail, FileText, Building2, Home, Users } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [showQuickOptions, setShowQuickOptions] = useState(true);
  const nextId = useRef(1);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      setMessages([{
        id: nextId.current++,
        text: "Welcome to Omire Law Advocates! For immediate assistance with your legal matters, please contact our team directly using the information provided. How may we direct your inquiry?",
        sender: 'bot',
        timestamp: new Date()
      }]);
    }
  }, [isOpen, messages.length]);

  const quickOptions = [
    { icon: Building2, label: 'Corporate Law', message: 'I need assistance with corporate law matters' },
    { icon: Home, label: 'Real Estate', message: 'I have questions about real estate law' },
    { icon: Users, label: 'Employment Law', message: 'I need help with employment law issues' },
    { icon: FileText, label: 'Contract Review', message: 'I would like a contract reviewed' },
    { icon: Phone, label: 'Schedule Call', message: 'I would like to schedule a consultation call' },
    { icon: Mail, label: 'Email Inquiry', message: 'I prefer to communicate via email' },
  ];

  const handleQuickOption = (message: string) => {
    handleSend(message);
    setShowQuickOptions(false);
  };

  const handleSend = (messageText?: string) => {
    const text = messageText || inputValue.trim();
    if (!text) return;

    const userMessage: Message = {
      id: nextId.current++,
      text,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    setTimeout(() => {
      const botMessage: Message = {
        id: nextId.current++,
        text: "Thank you for reaching out! For personalized legal assistance, please contact us directly:\n\n📞 +254 719 208 803\n📧 info@omirelawadvocates.co.ke\n📍 Concert House, Wood Avenue, Nairobi (P.O Box 1536-00100)\n\nOur team is available Monday-Friday: 9:00 AM - 5:00 PM",
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-8 right-8 z-50 bg-[#003366] text-white p-4 rounded-full shadow-2xl hover:bg-[#BFA14A] transition-all duration-300 hover:scale-110 animate-pulse-glow ${isOpen ? 'hidden' : 'flex'} items-center justify-center group`}
        aria-label="Open chat"
      >
        <MessageCircle className="w-7 h-7" />
        <span className="absolute -top-2 -right-2 bg-[#BFA14A] text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center animate-pulse">
          1
        </span>
      </button>

      {isOpen && (
        <div className="fixed bottom-8 right-8 z-50 w-[95vw] sm:w-[450px] h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col overflow-hidden border-2 border-[#003366]/20 animate-slide-up">
          <div className="bg-gradient-to-r from-[#003366] to-[#002244] text-white p-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#BFA14A] rounded-full flex items-center justify-center">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Legal Assistant</h3>
                <p className="text-sm text-white/80">Online - Ready to help</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-2 hover:bg-white/10 rounded-lg transition-colors"
              aria-label="Close chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 bg-[#F4F4F4] space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-4 rounded-2xl ${
                    message.sender === 'user'
                      ? 'bg-[#003366] text-white rounded-br-none'
                      : 'bg-white text-[#222222] rounded-bl-none shadow-md'
                  }`}
                >
                  <p className="text-sm leading-relaxed whitespace-pre-line">{message.text}</p>
                  <p className={`text-xs mt-2 ${message.sender === 'user' ? 'text-white/70' : 'text-[#777777]'}`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
            ))}

            {showQuickOptions && messages.length <= 1 && (
              <div className="space-y-3">
                <p className="text-sm text-[#777777] font-semibold">Quick Options:</p>
                <div className="grid grid-cols-2 gap-3">
                  {quickOptions.map((option, index) => {
                    const Icon = option.icon;
                    return (
                      <button
                        key={index}
                        onClick={() => handleQuickOption(option.message)}
                        className="flex flex-col items-center gap-2 p-4 bg-white rounded-xl border-2 border-[#003366]/10 hover:border-[#BFA14A] hover:bg-[#BFA14A]/5 transition-all duration-300 hover:scale-105 group"
                      >
                        <Icon className="w-6 h-6 text-[#003366] group-hover:text-[#BFA14A] transition-colors" />
                        <span className="text-xs font-semibold text-[#222222] text-center">{option.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-white border-t border-[#F4F4F4]">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 px-4 py-3 border-2 border-[#003366]/20 rounded-lg focus:outline-none focus:border-[#BFA14A] text-[#222222] placeholder:text-[#777777] transition-colors"
              />
              <button
                onClick={() => handleSend()}
                className="bg-[#003366] text-white p-3 rounded-lg hover:bg-[#BFA14A] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={!inputValue.trim()}
                aria-label="Send message"
              >
                <Send className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
