import { useState, useEffect } from 'react';
import { Menu, X, Search, Facebook, Twitter, Linkedin, Mail } from 'lucide-react';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Our Team', href: '#team' },
    { name: 'Practice & Resources', href: '#services' },
    { name: 'Contact Us', href: '#contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-white'
      }`}
    >
      <div className="border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="flex items-center justify-between h-12">
            <div className="text-xs text-slate-600">
              Excellence in Legal Services
            </div>
            <div className="flex items-center space-x-4">
              <a href="#" className="text-slate-600 hover:text-amber-600 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="text-slate-600 hover:text-amber-600 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="text-slate-600 hover:text-amber-600 transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="mailto:info@omirelawadvocates.co.ke" className="text-slate-600 hover:text-amber-600 transition-colors">
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <a href="#home" className="group relative">
              <img
                src="/OLA LOGO2.png"
                alt="Omire Law Advocates"
                className="h-24 w-auto object-contain group-hover:opacity-80 transition-opacity duration-300 brightness-110"
                style={{
                  mixBlendMode: 'multiply',
                  filter: 'brightness(1.1) contrast(1.05)'
                }}
              />
            </a>
            <div className="flex gap-1">
              <div className="w-1 h-16 bg-black animate-sequence-1" />
              <div className="w-1 h-16 bg-red-600 animate-sequence-2" />
              <div className="w-1 h-16 bg-green-600 animate-sequence-3" />
            </div>
          </div>

          <div className="hidden lg:flex items-center space-x-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="px-4 py-2 text-slate-700 hover:text-amber-600 font-medium text-sm transition-colors duration-200 relative group"
              >
                {link.name}
              </a>
            ))}
            <button className="ml-4 p-2 text-slate-700 hover:text-amber-600 transition-colors">
              <Search className="w-5 h-5" />
            </button>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-slate-900 hover:text-amber-600 transition-colors"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200">
          <div className="max-w-7xl mx-auto px-6 py-6 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-slate-700 hover:text-amber-600 font-medium py-3 px-4 hover:bg-slate-50 rounded transition-colors"
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 border-t border-slate-200 flex items-center justify-center space-x-6">
              <a href="#" className="text-slate-600 hover:text-amber-600 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-600 hover:text-amber-600 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-slate-600 hover:text-amber-600 transition-colors">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:info@omirelawadvocates.co.ke" className="text-slate-600 hover:text-amber-600 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
