import { Mail, Linkedin, Scale, Building2, Home, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEOHead from '../../components/SEOHead';

export default function OmireCheryl() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Omire Cheryl Anyango",
    "jobTitle": "Founding Partner",
    "worksFor": {
      "@type": "LegalService",
      "name": "Omire Law Advocates",
      "url": "https://omirelawadvocates.co.ke"
    },
    "url": "https://omirelawadvocates.co.ke/team/omire-cheryl",
    "email": "omire@omirelawadvocates.co.ke",
    "image": "https://omirelawadvocates.co.ke/Founding%20partner.png",
    "description": "Founding Partner of Omire Law Advocates with over 10 years of distinguished legal practice in Kenya specialising in corporate law, real estate, and immigration.",
    "knowsAbout": ["Corporate Law", "Real Estate Law", "Immigration Law", "Mergers and Acquisitions"],
    "alumniOf": {
      "@type": "EducationalOrganization",
      "name": "University of Nairobi"
    },
    "memberOf": {
      "@type": "Organization",
      "name": "Law Society of Kenya"
    }
  };

  return (
    <div className="pt-32">
      <SEOHead
        title="Advocate Omire Cheryl | Founding Partner | OLA Kenya"
        description="Omire Cheryl Anyango, Founding Partner of Omire Law Advocates. Over 10 years of expertise in corporate law, real estate & immigration in Kenya. Trusted by global brands."
        keywords="Omire Cheryl, corporate lawyer Nairobi, founding partner law firm Kenya, real estate lawyer Kenya, immigration lawyer Nairobi, OLA Kenya"
        canonicalUrl="https://omirelawadvocates.co.ke/team/omire-cheryl"
        structuredData={personSchema}
      />
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <nav className="flex items-center gap-2 text-sm text-[#777777] mb-8">
            <Link to="/" className="hover:text-[#BFA14A] transition-colors">Home</Link>
            <span>/</span>
            <Link to="/team" className="hover:text-[#BFA14A] transition-colors">Our Team</Link>
            <span>/</span>
            <span className="text-[#003366] font-medium">Omire Cheryl Anyango</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <div className="rounded-xl overflow-hidden mb-8 shadow-lg">
                <img
                  src="/Founding%20partner.png"
                  alt="Omire Cheryl Anyango — Founding Partner, Omire Law Advocates"
                  className="w-full h-auto object-cover"
                  width="400"
                  height="500"
                />
              </div>
              <div className="bg-white border border-[#003366]/10 rounded-xl p-6 shadow-sm">
                <h3 className="font-bold text-[#003366] mb-4">Contact</h3>
                <div className="space-y-3">
                  <a href="mailto:omire@omirelawadvocates.co.ke" className="flex items-center gap-3 text-[#777777] hover:text-[#BFA14A] transition-colors text-sm">
                    <Mail className="w-5 h-5 text-[#003366] flex-shrink-0" />
                    <span>omire@omirelawadvocates.co.ke</span>
                  </a>
                  <a href="#" className="flex items-center gap-3 text-[#777777] hover:text-[#BFA14A] transition-colors text-sm">
                    <Linkedin className="w-5 h-5 text-[#003366] flex-shrink-0" />
                    <span>LinkedIn Profile</span>
                  </a>
                </div>
              </div>

              <div className="mt-6 bg-gradient-to-br from-[#003366] to-[#002244] rounded-xl p-6 text-white">
                <h4 className="font-bold mb-4">Practice Areas</h4>
                <div className="flex flex-wrap gap-2">
                  {['Corporate Law', 'Real Estate', 'Immigration', 'Mergers & Acquisitions'].map(area => (
                    <span key={area} className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium">{area}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <h1 className="text-4xl font-bold text-[#003366] mb-2">Omire Cheryl Anyango</h1>
              <p className="text-xl text-[#BFA14A] font-semibold mb-8">Founding Partner</p>

              <div className="prose prose-lg max-w-none text-[#555555] space-y-6 mb-12">
                <p>
                  Omire Cheryl Anyango is the Founding Partner of <strong>Omire Law Advocates</strong> with over 10 years of distinguished legal practice in Kenya. She established the firm in 2019 with a vision to provide world-class legal services that combine technical excellence with strategic business insight.
                </p>
                <p>
                  Her practice focuses on <strong>corporate and commercial law</strong>, <strong>real estate transactions</strong>, and <strong>immigration matters</strong>. She has successfully guided numerous multinational corporations through market entry into Kenya and advised on complex mergers and acquisitions worth billions of shillings. Her clients include global sports brands PUMA, Reebok, Adidas, and ALDO, for whom she managed their Kenyan market entry, licensing agreements, and ongoing commercial operations.
                </p>
                <p>
                  Omire Cheryl is widely recognised as one of Kenya's leading <strong>corporate lawyers in Nairobi</strong>. Her approach combines deep knowledge of Kenyan law with an understanding of international business practice, enabling her to deliver commercially sound advice to both local and foreign clients.
                </p>
                <p>
                  Beyond transactional work, she has advised boards on corporate governance, guided property developers through complex conveyancing, and assisted high-net-worth individuals with immigration and investment structuring in Kenya. She is a committed advocate for ethical legal practice and professional development in Kenya's legal sector.
                </p>
              </div>

              <div className="bg-[#F4F4F4] rounded-xl p-8 mb-10">
                <h2 className="text-xl font-bold text-[#003366] mb-6">Education &amp; Qualifications</h2>
                <ul className="space-y-3 text-[#555555]">
                  <li className="flex items-start gap-3"><Scale className="w-5 h-5 text-[#BFA14A] flex-shrink-0 mt-0.5" /><span>Bachelor of Laws (LL.B), University of Nairobi</span></li>
                  <li className="flex items-start gap-3"><Scale className="w-5 h-5 text-[#BFA14A] flex-shrink-0 mt-0.5" /><span>Postgraduate Diploma in Legal Practice, Kenya School of Law</span></li>
                  <li className="flex items-start gap-3"><Scale className="w-5 h-5 text-[#BFA14A] flex-shrink-0 mt-0.5" /><span>Advocate of the High Court of Kenya</span></li>
                  <li className="flex items-start gap-3"><Scale className="w-5 h-5 text-[#BFA14A] flex-shrink-0 mt-0.5" /><span>Member, Law Society of Kenya</span></li>
                </ul>
              </div>

              <div className="mb-10">
                <h2 className="text-2xl font-bold text-[#003366] mb-6">Notable Engagements</h2>
                <ul className="space-y-4">
                  <li className="flex items-start gap-4 p-4 bg-white border border-[#003366]/10 rounded-lg shadow-sm">
                    <Scale className="w-6 h-6 text-[#BFA14A] flex-shrink-0 mt-1" />
                    <span className="text-[#555555]">Represented multinational sports brands PUMA, Reebok, and Adidas in their successful market entry, licensing and commercial operations in Kenya</span>
                  </li>
                  <li className="flex items-start gap-4 p-4 bg-white border border-[#003366]/10 rounded-lg shadow-sm">
                    <Building2 className="w-6 h-6 text-[#BFA14A] flex-shrink-0 mt-1" />
                    <span className="text-[#555555]">Advised on corporate restructuring and mergers valued at over KES 1 billion, including due diligence and regulatory filings</span>
                  </li>
                  <li className="flex items-start gap-4 p-4 bg-white border border-[#003366]/10 rounded-lg shadow-sm">
                    <Home className="w-6 h-6 text-[#BFA14A] flex-shrink-0 mt-1" />
                    <span className="text-[#555555]">Facilitated complex real estate transactions and property development projects across Nairobi, Mombasa, and other Kenyan counties</span>
                  </li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-[#003366] text-white font-semibold rounded-lg hover:bg-[#BFA14A] transition-all duration-300">
                  Connect with Omire Cheryl
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/team" className="inline-flex items-center gap-2 px-8 py-4 border-2 border-[#003366] text-[#003366] font-semibold rounded-lg hover:bg-[#003366] hover:text-white transition-all duration-300">
                  Meet the Full Team
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
