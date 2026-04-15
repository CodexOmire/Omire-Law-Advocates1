import { useState, useEffect } from 'react';
import { Phone, X, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
        setIsExpanded(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappNumber = '+254719208803';
  const whatsappMessage = 'Hello, I would like to inquire about legal services.';
  const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(whatsappMessage)}`;

  if (!isVisible) return null;

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        {isExpanded && (
          <div className="bg-white rounded-2xl shadow-2xl p-4 w-64 animate-slideUp border-2 border-[#BFA14A]/20">
            <div className="flex justify-between items-start mb-3">
              <h3 className="font-bold text-[#003366] text-sm">Quick Contact</h3>
              <button
                onClick={() => setIsExpanded(false)}
                className="text-[#777777] hover:text-[#003366] transition-colors"
                aria-label="Close menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-2">
              <a
                href={`tel:${whatsappNumber}`}
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#F4F4F4] transition-colors group"
              >
                <div className="w-10 h-10 bg-[#003366] rounded-full flex items-center justify-center group-hover:bg-[#BFA14A] transition-colors">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-[#777777]">Call Us</p>
                  <p className="text-sm font-semibold text-[#003366]">+254 719 208 803</p>
                </div>
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-[#F4F4F4] transition-colors group"
              >
                <div className="w-10 h-10 bg-green-600 rounded-full flex items-center justify-center group-hover:bg-green-700 transition-colors">
                  <MessageSquare className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-xs text-[#777777]">WhatsApp</p>
                  <p className="text-sm font-semibold text-[#003366]">Chat with us</p>
                </div>
              </a>

              <Link
                to="/contact"
                className="block text-center bg-[#BFA14A] text-white py-2.5 rounded-lg font-semibold text-sm hover:bg-[#234F1E] transition-colors"
              >
                Book Consultation
              </Link>
            </div>
          </div>
        )}

        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="ml-auto w-14 h-14 bg-gradient-to-br from-[#BFA14A] to-[#234F1E] text-white rounded-full shadow-2xl hover:shadow-[#BFA14A]/50 hover:scale-110 transition-all duration-300 flex items-center justify-center group"
          aria-label="Contact us"
        >
          {isExpanded ? (
            <X className="w-6 h-6 group-hover:rotate-90 transition-transform" />
          ) : (
            <Phone className="w-6 h-6 group-hover:rotate-12 transition-transform" />
          )}
        </button>
      </div>

      <style>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideUp {
          animation: slideUp 0.3s ease-out;
        }
      `}</style>
    </>
  );
}
