import { Facebook, Twitter, Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#003366] text-slate-300" aria-label="Site footer">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <img src="/ola-logo-smooth.svg" alt="Omire Law Advocates Logo" className="h-16 w-auto" width="64" height="64" />
            </div>
            <p className="text-slate-300 mb-6 leading-relaxed text-sm">
              Trusted legal counsel since 2019. Delivering excellence, integrity, and results for clients across Kenya and the region.
            </p>
            {/* NAP — kept consistent with Contact page and schema */}
            <address className="not-italic text-sm text-slate-400 space-y-1 mb-6">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 text-[#BFA14A] flex-shrink-0" aria-hidden="true" />
                <span>Concert House, Wood Avenue, P.O Box 1536-00100, Nairobi, Kenya</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#BFA14A] flex-shrink-0" aria-hidden="true" />
                <a href="tel:+254719208803" className="hover:text-[#BFA14A] transition-colors">+254 719 208 803</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#BFA14A] flex-shrink-0" aria-hidden="true" />
                <a href="mailto:info@omirelawadvocates.co.ke" className="hover:text-[#BFA14A] transition-colors">info@omirelawadvocates.co.ke</a>
              </div>
            </address>
            <div className="flex space-x-4">
              <a href="#" aria-label="Facebook" className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-[#BFA14A] hover:text-white transition-all duration-300">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" aria-label="Twitter/X" className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-[#BFA14A] hover:text-white transition-all duration-300">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" aria-label="LinkedIn" className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-[#BFA14A] hover:text-white transition-all duration-300">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="mailto:info@omirelawadvocates.co.ke" aria-label="Email us" className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-[#BFA14A] hover:text-white transition-all duration-300">
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-4">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/" className="text-slate-300 hover:text-[#BFA14A] transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-slate-300 hover:text-[#BFA14A] transition-colors">About Us</Link></li>
              <li><Link to="/team" className="text-slate-300 hover:text-[#BFA14A] transition-colors">Our Team</Link></li>
              <li><Link to="/blog" className="text-slate-300 hover:text-[#BFA14A] transition-colors">Legal Blog</Link></li>
              <li><Link to="/contact" className="text-slate-300 hover:text-[#BFA14A] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Practice Areas */}
          <div>
            <h3 className="text-white font-bold mb-4">Practice Areas</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/practice-areas/corporate-commercial" className="text-slate-300 hover:text-[#BFA14A] transition-colors">Corporate & Commercial Law</Link></li>
              <li><Link to="/practice-areas/real-estate" className="text-slate-300 hover:text-[#BFA14A] transition-colors">Real Estate & Property Law</Link></li>
              <li><Link to="/practice-areas/immigration" className="text-slate-300 hover:text-[#BFA14A] transition-colors">Immigration Law</Link></li>
              <li><Link to="/practice-areas/litigation" className="text-slate-300 hover:text-[#BFA14A] transition-colors">Litigation & Dispute Resolution</Link></li>
              <li><Link to="/practice-areas/family-law" className="text-slate-300 hover:text-[#BFA14A] transition-colors">Family & Matrimonial Law</Link></li>
              <li><Link to="/practice-areas/employment-labour" className="text-slate-300 hover:text-[#BFA14A] transition-colors">Employment & Labour Law</Link></li>
            </ul>
          </div>

          {/* Office Info */}
          <div>
            <h3 className="text-white font-bold mb-4">Office Hours</h3>
            <ul className="space-y-3 text-sm text-slate-300">
              <li>Monday – Friday: 9:00 AM – 5:00 PM</li>
              <li>Saturday: By Appointment Only</li>
              <li>Sunday: Closed</li>
            </ul>
            <div className="mt-6 pt-6 border-t border-white/10">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-3 bg-[#BFA14A] text-white text-sm font-semibold rounded-lg hover:bg-[#d4b560] transition-colors"
              >
                Book a Consultation
              </Link>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-slate-400 text-sm text-center md:text-left">
              © {currentYear} Omire Law Advocates. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm">
              <Link to="/privacy-policy" className="text-slate-400 hover:text-[#BFA14A] transition-colors">Privacy Policy</Link>
              <Link to="/terms-of-service" className="text-slate-400 hover:text-[#BFA14A] transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
