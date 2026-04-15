import { ArrowRight, MessageCircle, Phone, Calendar, Sparkles, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

interface CTAButtonProps {
  variant?: 'primary' | 'secondary' | 'gold';
  to?: string;
  onClick?: () => void;
  children: React.ReactNode;
  icon?: 'arrow' | 'message' | 'phone' | 'calendar';
  className?: string;
}

export function CTAButton({ variant = 'primary', to, onClick, children, icon, className = '' }: CTAButtonProps) {
  const baseClasses = variant === 'primary' ? 'btn-primary' : variant === 'gold' ? 'btn-cta-gold' : 'btn-secondary';

  const IconComponent = icon === 'arrow' ? ArrowRight :
                       icon === 'message' ? MessageCircle :
                       icon === 'phone' ? Phone :
                       icon === 'calendar' ? Calendar : null;

  const content = (
    <>
      {children}
      {IconComponent && <IconComponent className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={`${baseClasses} group ${className}`}>
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={`${baseClasses} group ${className}`}>
      {content}
    </button>
  );
}

export function CTASection() {
  return (
    <section className="py-28 bg-gradient-to-br from-[#003366] via-[#002244] to-[#001a33] relative overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-[#BFA14A] rounded-full blur-3xl opacity-10 animate-blob"></div>
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#234F1E] rounded-full blur-3xl opacity-10 animate-blob animation-delay-2000"></div>
        <div className="absolute bottom-0 left-1/2 w-[600px] h-[600px] bg-[#BFA14A] rounded-full blur-3xl opacity-10 animate-blob animation-delay-4000"></div>
      </div>

      <div className="absolute top-0 left-0 w-full h-full opacity-20">
        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-white rounded-full animate-float"></div>
        <div className="absolute top-1/3 right-1/4 w-2 h-2 bg-[#BFA14A] rounded-full animate-float animation-delay-1000"></div>
        <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-white rounded-full animate-float animation-delay-2000"></div>
        <div className="absolute top-2/3 right-1/3 w-2 h-2 bg-[#BFA14A] rounded-full animate-float animation-delay-3000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md rounded-full mb-6 border border-white/20">
            <Sparkles className="w-4 h-4 text-[#BFA14A]" />
            <span className="text-white/90 text-sm font-medium">Get Started Today</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
            Ready for <span className="bg-gradient-to-r from-[#BFA14A] via-[#d4b560] to-[#BFA14A] bg-clip-text text-transparent">Expert Legal</span> Guidance?
          </h2>

          <p className="text-xl md:text-2xl text-white/80 max-w-3xl mx-auto leading-relaxed mb-8">
            Our experienced legal team is ready to provide you with tailored solutions for your unique challenges.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="flex items-center gap-2 text-white/90">
              <CheckCircle className="w-5 h-5 text-[#BFA14A]" />
              <span className="text-sm">Initial Consultation Available</span>
            </div>
            <div className="flex items-center gap-2 text-white/90">
              <CheckCircle className="w-5 h-5 text-[#BFA14A]" />
              <span className="text-sm">24/7 Support Available</span>
            </div>
            <div className="flex items-center gap-2 text-white/90">
              <CheckCircle className="w-5 h-5 text-[#BFA14A]" />
              <span className="text-sm">Confidential & Secure</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
          <CTAButton variant="gold" to="/contact" icon="calendar">
            <span className="text-lg px-4">Request Consultation</span>
          </CTAButton>
          <CTAButton variant="secondary" to="/contact" icon="message">
            <span className="text-lg px-4">Chat With a Lawyer</span>
          </CTAButton>
        </div>

        <div className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-white/10 max-w-2xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                <Phone className="w-5 h-5 text-[#BFA14A]" />
                <span className="text-white/70 text-sm font-medium">Call Us Directly</span>
              </div>
              <a href="tel:+254719208803" className="text-white text-xl font-bold hover:text-[#BFA14A] transition-colors block">
                +254 719 208 803
              </a>
            </div>

            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                <Calendar className="w-5 h-5 text-[#BFA14A]" />
                <span className="text-white/70 text-sm font-medium">Office Hours</span>
              </div>
              <p className="text-white text-lg font-semibold">
                Mon - Sat, 8:00 AM - 6:00 PM
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
