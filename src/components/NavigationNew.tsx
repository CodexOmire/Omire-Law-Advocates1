import { Menu, X, ChevronDown, BookOpen } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function NavigationNew() {
  const [isOpen, setIsOpen] = useState(false);
  const [_isScrolled, setIsScrolled] = useState(false);
  const [showPracticeAreas, setShowPracticeAreas] = useState(false);
  const [showTeam, setShowTeam] = useState(false);
  const [displayText, setDisplayText] = useState('');
  const [isTyping, setIsTyping] = useState(true);
  const location = useLocation();

  const fullText = 'OMIRE LAW ADVOCATES';

  const practiceAreas = [
    { name: 'Corporate & Commercial Law', href: '/practice-areas/corporate-commercial', description: 'Company formation, mergers, and acquisitions' },
    { name: 'Real Estate & Property Law', href: '/practice-areas/real-estate', description: 'Property transactions and land disputes' },
    { name: 'Immigration Law', href: '/practice-areas/immigration', description: 'Work permits, visas, and citizenship' },
    { name: 'Litigation & Dispute Resolution', href: '/practice-areas/litigation', description: 'Civil litigation and arbitration' },
    { name: 'Family & Matrimonial Law', href: '/practice-areas/family-law', description: 'Divorce, custody, and matrimonial property' },
    { name: 'Employment & Labour Law', href: '/practice-areas/employment-labour', description: 'Employment contracts and disputes' },
  ];

  const teamMembers = [
    { name: 'Omire Cheryl', href: '/team/omire-cheryl' },
    { name: 'Odhiambo Awuor Veralucy', href: '/team/odhiambo-awuor' },
    { name: 'Nyamita Iver Aska', href: '/team/nyamita-iver' },
  ];

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== '/') {
      setDisplayText(fullText);
      setIsTyping(false);
      return;
    }

    let typingTimeout: NodeJS.Timeout;
    let fadeTimeout: NodeJS.Timeout;
    let resetTimeout: NodeJS.Timeout;

    const startAnimation = () => {
      setIsTyping(true);
      setDisplayText('');

      let currentIndex = 0;
      const typeNextChar = () => {
        if (currentIndex < fullText.length) {
          setDisplayText(fullText.slice(0, currentIndex + 1));
          currentIndex++;
          typingTimeout = setTimeout(typeNextChar, 100);
        } else {
          fadeTimeout = setTimeout(() => {
            setIsTyping(false);
            resetTimeout = setTimeout(() => {
              startAnimation();
            }, 1000);
          }, 2000);
        }
      };

      typeNextChar();
    };

    startAnimation();

    return () => {
      clearTimeout(typingTimeout);
      clearTimeout(fadeTimeout);
      clearTimeout(resetTimeout);
    };
  }, [location.pathname]);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/95 backdrop-blur-md shadow-lg border-b border-[#003366]/10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-3">
            <Link to="/" className="group relative">
              <img
                src="/ola-logo-smooth.svg"
                alt="Omire Law Advocates"
                className="h-20 w-auto object-contain transition-all duration-300 group-hover:scale-105"
                style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }}
              />
            </Link>
            <div className="flex gap-1 transition-opacity duration-300">
              <div className="w-1 h-16 bg-black animate-sequence-1" />
              <div className="w-1 h-16 bg-red-600 animate-sequence-2" />
              <div className="w-1 h-16 bg-green-600 animate-sequence-3" />
            </div>
            <div className="hidden md:block ml-4 min-w-[300px]">
              <span
                className={`text-xl font-bold text-[#003366] tracking-wide transition-opacity duration-1000 ${
                  isTyping ? 'opacity-100' : 'opacity-0'
                }`}
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                {displayText}
                <span className="animate-pulse ml-0.5">|</span>
              </span>
            </div>
          </div>

          <div className="hidden lg:flex items-center space-x-1">
            <Link to="/" className="relative px-4 py-2 text-sm font-medium transition-all duration-300 text-[#222222] hover:text-[#BFA14A]"><span className="relative z-10">Home</span></Link>
            <Link to="/about" className="relative px-4 py-2 text-sm font-medium transition-all duration-300 text-[#222222] hover:text-[#BFA14A]"><span className="relative z-10">About Us</span></Link>

            <div className="relative" onMouseEnter={() => setShowPracticeAreas(true)} onMouseLeave={() => setShowPracticeAreas(false)}>
              <button onClick={() => setShowPracticeAreas(!showPracticeAreas)} className="relative px-4 py-2 text-sm font-medium transition-all duration-300 flex items-center text-[#222222] hover:text-[#BFA14A]"><span className="relative z-10">Practice Areas</span><ChevronDown className={`ml-1 w-4 h-4 transition-transform duration-300 ${showPracticeAreas ? 'rotate-180' : ''}`} /></button>
              {showPracticeAreas && (
                <div className="absolute top-full left-0 mt-2 w-96 bg-white rounded-lg shadow-2xl border-2 border-[#003366]/10 py-4 animate-fadeIn">
                  {practiceAreas.map((area) => (
                    <Link key={area.href} to={area.href} onClick={() => setShowPracticeAreas(false)} className="block px-6 py-3 hover:bg-[#BFA14A]/5 transition-colors group">
                      <div className="font-semibold text-[#003366] group-hover:text-[#BFA14A] text-sm transition-colors">{area.name}</div>
                      <div className="text-xs text-[#777777] mt-1">{area.description}</div>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="relative" onMouseEnter={() => setShowTeam(true)} onMouseLeave={() => setShowTeam(false)}>
              <button onClick={() => setShowTeam(!showTeam)} className="relative px-4 py-2 text-sm font-medium transition-all duration-300 flex items-center text-[#222222] hover:text-[#BFA14A]"><span className="relative z-10">Our Team</span><ChevronDown className={`ml-1 w-4 h-4 transition-transform duration-300 ${showTeam ? 'rotate-180' : ''}`} /></button>
              {showTeam && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-2xl border-2 border-[#003366]/10 py-2 animate-fadeIn">
                  <Link to="/team" onClick={() => setShowTeam(false)} className="block px-6 py-3 text-sm font-semibold text-[#003366] hover:bg-[#BFA14A]/5 hover:text-[#BFA14A] transition-colors">Meet Our Team</Link>
                  <div className="border-t border-[#F4F4F4] my-2"></div>
                  {teamMembers.map((member) => (
                    <Link key={member.href} to={member.href} onClick={() => setShowTeam(false)} className="block px-6 py-2 text-sm text-[#777777] hover:bg-[#BFA14A]/5 hover:text-[#BFA14A] transition-colors">{member.name}</Link>
                  ))}
                </div>
              )}
            </div>

            <Link to="/blog" className="relative px-4 py-2 text-sm font-medium transition-all duration-300 text-[#222222] hover:text-[#BFA14A] flex items-center gap-1"><BookOpen className="w-4 h-4" /><span className="relative z-10">Blog</span></Link>
            <Link to="/contact" className="relative px-4 py-2 text-sm font-medium transition-all duration-300 text-[#222222] hover:text-[#BFA14A]"><span className="relative z-10">Contact Us</span></Link>
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden p-2 rounded-lg transition-colors text-slate-800 hover:bg-slate-100">{isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}</button>
        </div>
      </div>

      {isOpen && (
        <div className="lg:hidden bg-white/98 backdrop-blur-lg border-t border-slate-200 shadow-xl max-h-[80vh] overflow-y-auto">
          <div className="max-w-7xl mx-auto px-6 py-4 space-y-2">
            <Link to="/" onClick={() => setIsOpen(false)} className="block px-4 py-3 text-slate-800 font-medium rounded-lg hover:bg-professional-blue-50 hover:text-professional-blue-600 transition-all">Home</Link>
            <Link to="/about" onClick={() => setIsOpen(false)} className="block px-4 py-3 text-slate-800 font-medium rounded-lg hover:bg-professional-blue-50 hover:text-professional-blue-600 transition-all">About Us</Link>
            <div className="border-t border-slate-200 my-2 pt-2">
              <div className="px-4 py-2 text-sm font-semibold text-slate-500">Practice Areas</div>
              {practiceAreas.map((area) => (
                <Link key={area.href} to={area.href} onClick={() => setIsOpen(false)} className="block px-4 py-2 ml-4 text-slate-700 rounded-lg hover:bg-professional-blue-50 hover:text-professional-blue-600 transition-all text-sm">{area.name}</Link>
              ))}
            </div>
            <div className="border-t border-slate-200 my-2 pt-2">
              <Link to="/team" onClick={() => setIsOpen(false)} className="block px-4 py-3 text-slate-800 font-medium rounded-lg hover:bg-professional-blue-50 hover:text-professional-blue-600 transition-all">Our Team</Link>
              {teamMembers.map((member) => (
                <Link key={member.href} to={member.href} onClick={() => setIsOpen(false)} className="block px-4 py-2 ml-4 text-slate-700 rounded-lg hover:bg-professional-blue-50 hover:text-professional-blue-600 transition-all text-sm">{member.name}</Link>
              ))}
            </div>
            <Link to="/blog" onClick={() => setIsOpen(false)} className="block px-4 py-3 text-slate-800 font-medium rounded-lg hover:bg-professional-blue-50 hover:text-professional-blue-600 transition-all">Blog</Link>
            <Link to="/contact" onClick={() => setIsOpen(false)} className="block px-4 py-3 text-slate-800 font-medium rounded-lg hover:bg-professional-blue-50 hover:text-professional-blue-600 transition-all">Contact Us</Link>
          </div>
        </div>
      )}
    </nav>
  );
}
