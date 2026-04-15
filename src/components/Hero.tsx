import { ArrowRight, Scale, Award, TrendingUp, Sparkles, Gavel, FileText, Shield, Briefcase } from 'lucide-react';
import { CTAButton } from './CTAButtons';
import { useState, useEffect } from 'react';
import { useTypewriter } from '../hooks/useTypewriter';

export default function Hero() {
  const services = [
    { text: 'Corporate Law & Compliance', color: 'text-[#003366]' },
    { text: 'Real Estate & Property Law', color: 'text-green-500' },
    { text: 'Litigation & Dispute Resolution', color: 'text-red-500' },
    { text: 'Immigration & Employment Law', color: 'text-black' }
  ];

  const [currentService, setCurrentService] = useState(0);

  const title1 = useTypewriter({ text: 'Redefining Legal', speed: 80, delay: 500 });
  const title2 = useTypewriter({ text: 'Excellence Worldwide', speed: 80, delay: 1800 });

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentService((prev) => (prev + 1) % services.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: "url('/OLA Hero2.jpeg')"
        }}
      ></div>

      <div className="absolute inset-0 bg-gradient-to-br from-[#003366]/35 via-[#003366]/30 to-[#001a33]/35"></div>

      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-20 w-72 h-72 bg-[#BFA14A] rounded-full mix-blend-multiply filter blur-3xl animate-blob"></div>
        <div className="absolute top-40 right-20 w-72 h-72 bg-[#234F1E] rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-20 left-40 w-72 h-72 bg-[#BFA14A] rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"></div>
      </div>

      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-[#BFA14A] rounded-full animate-float"></div>
        <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-white rounded-full animate-float animation-delay-1000"></div>
        <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-[#BFA14A] rounded-full animate-float animation-delay-2000"></div>
        <div className="absolute top-2/3 right-1/3 w-2 h-2 bg-white rounded-full animate-float animation-delay-3000"></div>

        <Scale className="hidden md:block absolute top-20 left-10 w-12 md:w-16 h-12 md:h-16 text-white/10 animate-rotate-slow" />
        <Gavel className="hidden md:block absolute bottom-32 right-16 w-16 md:w-20 h-16 md:h-20 text-[#BFA14A]/10 animate-rotate-slow animation-delay-2000" />
        <FileText className="hidden sm:block absolute top-1/2 right-10 w-10 sm:w-14 h-10 sm:h-14 text-white/10 animate-rotate-slow animation-delay-1000" />
        <Shield className="hidden lg:block absolute bottom-20 left-20 w-14 lg:w-18 h-14 lg:h-18 text-[#BFA14A]/10 animate-rotate-slow animation-delay-3000" />
        <Briefcase className="hidden sm:block absolute top-40 right-1/4 w-10 sm:w-12 h-10 sm:h-12 text-white/10 animate-rotate-slow animation-delay-4000" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-32 text-center z-10">
        <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md rounded-full mb-8 border border-white/20 animate-slide-down">
          <Sparkles className="w-4 h-4 text-[#BFA14A]" />
          <span className="text-white/90 text-sm font-medium">Premier Legal Excellence | International Standards</span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-white mb-8 leading-[1.1] animate-hero-title">
          <span className="block mb-3">
            {title1.displayedText}
            {!title1.isComplete && <span className="animate-pulse">|</span>}
          </span>
          <span className="block bg-gradient-to-r from-[#BFA14A] via-[#d4b560] to-[#BFA14A] bg-clip-text text-transparent bg-[length:200%_auto] animate-shimmer">
            {title2.displayedText}
            {!title2.isComplete && title1.isComplete && <span className="animate-pulse">|</span>}
          </span>
        </h1>

        <div className="mb-6 flex justify-center">
          <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl text-white/90 leading-relaxed font-light animate-hero-subtitle overflow-hidden border-r-4 border-[#BFA14A] inline-block animate-typewriter px-2 text-center sm:whitespace-nowrap whitespace-normal max-w-full">
            Trusted Legal Partners for Business Success
          </p>
        </div>

        <div className="mb-12 min-h-[4rem] flex items-center justify-center px-4">
          <div className="relative w-full max-w-2xl min-h-[4rem]">
            {services.map((service, index) => (
              <p
                key={service.text}
                className={`absolute inset-0 text-base sm:text-lg md:text-xl lg:text-2xl font-semibold flex items-center justify-center transition-opacity duration-500 px-2 text-center ${service.color} ${
                  index === currentService ? 'opacity-100 animate-service-cycle' : 'opacity-0'
                }`}
              >
                {service.text}
              </p>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-hero-cta mb-20">
          <a
            href="/contact"
            className="group relative bg-[#BFA14A] text-white px-10 py-5 rounded-lg font-bold text-lg transition-all duration-300 hover:scale-105 inline-flex items-center gap-3 animate-glow-pulse hover:animate-none overflow-hidden"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></span>
            <span className="relative z-10">Ask a Lawyer Now</span>
            <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform" />
          </a>
          <CTAButton variant="secondary" to="/about" icon="arrow">
            <span className="text-lg px-4">Discover Our Expertise</span>
          </CTAButton>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-5xl mx-auto">
          <div className="group relative bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:bg-white/10 hover:border-[#BFA14A]/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl">
            <div className="absolute inset-0 bg-gradient-to-br from-[#BFA14A]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
            <Scale className="w-12 h-12 text-[#BFA14A] mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
            <div className="text-4xl font-bold text-white mb-2 group-hover:text-[#BFA14A] transition-colors duration-300">300+</div>
            <div className="text-white/80 font-medium">Clients Served</div>
          </div>
          <div className="group relative bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:bg-white/10 hover:border-[#BFA14A]/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl animation-delay-200">
            <div className="absolute inset-0 bg-gradient-to-br from-[#BFA14A]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
            <Award className="w-12 h-12 text-[#BFA14A] mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
            <div className="text-4xl font-bold text-white mb-2 group-hover:text-[#BFA14A] transition-colors duration-300">10+</div>
            <div className="text-white/80 font-medium">Years Experience</div>
          </div>
          <div className="group relative bg-white/5 backdrop-blur-lg rounded-2xl p-8 border border-white/10 hover:bg-white/10 hover:border-[#BFA14A]/50 transition-all duration-500 hover:scale-105 hover:shadow-2xl animation-delay-400">
            <div className="absolute inset-0 bg-gradient-to-br from-[#BFA14A]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 rounded-2xl"></div>
            <TrendingUp className="w-12 h-12 text-[#BFA14A] mx-auto mb-4 group-hover:scale-110 transition-transform duration-300" />
            <div className="text-4xl font-bold text-white mb-2 group-hover:text-[#BFA14A] transition-colors duration-300">98%</div>
            <div className="text-white/80 font-medium">Client Satisfaction</div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-8 h-12 border-2 border-white/30 rounded-full flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-white/60 rounded-full animate-scroll"></div>
        </div>
      </div>
    </section>
  );
}
