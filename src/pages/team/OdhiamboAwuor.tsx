import { Mail, ArrowRight, Scale } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEOHead from '../../components/SEOHead';

export default function OdhiamboAwuor() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Odhiambo Awuor Veralucy",
    "jobTitle": "Senior Associate",
    "worksFor": {
      "@type": "LegalService",
      "name": "Omire Law Advocates",
      "url": "https://omirelawadvocates.co.ke"
    },
    "url": "https://omirelawadvocates.co.ke/team/odhiambo-awuor",
    "email": "awuor@omirelawadvocates.co.ke",
    "image": "https://omirelawadvocates.co.ke/WhatsApp%20Image%202025-09-24%20at%204.30.39%20PM%20(1).jpeg",
    "description": "Senior Associate at Omire Law Advocates specialising in litigation, family law, and employment matters in Kenya.",
    "knowsAbout": ["Litigation", "Family Law", "Employment Law"],
    "memberOf": {
      "@type": "Organization",
      "name": "Law Society of Kenya"
    }
  };

  return (
    <div className="pt-32">
      <SEOHead
        title="Advocate Odhiambo Awuor Veralucy | Senior Associate | OLA"
        description="Odhiambo Awuor Veralucy, Senior Associate at Omire Law Advocates. Expert in litigation, family law & employment disputes in Kenya. Contact for legal representation."
        keywords="Odhiambo Awuor, litigation lawyer Kenya, family lawyer Nairobi, employment lawyer Kenya, senior associate law firm Kenya"
        canonicalUrl="https://omirelawadvocates.co.ke/team/odhiambo-awuor"
        structuredData={personSchema}
      />
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <nav className="flex items-center gap-2 text-sm text-[#777777] mb-8">
            <Link to="/" className="hover:text-[#BFA14A] transition-colors">Home</Link>
            <span>/</span>
            <Link to="/team" className="hover:text-[#BFA14A] transition-colors">Our Team</Link>
            <span>/</span>
            <span className="text-[#003366] font-medium">Odhiambo Awuor Veralucy</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <div className="rounded-xl overflow-hidden mb-8 shadow-lg">
                <img
                  src="/WhatsApp%20Image%202025-09-24%20at%204.30.39%20PM%20(1).jpeg"
                  alt="Odhiambo Awuor Veralucy — Senior Associate, Omire Law Advocates"
                  className="w-full h-auto object-cover"
                  width="400"
                  height="500"
                />
              </div>
              <div className="bg-white border border-[#003366]/10 rounded-xl p-6 shadow-sm">
                <h3 className="font-bold text-[#003366] mb-4">Contact</h3>
                <div className="space-y-3">
                  <a href="mailto:awuor@omirelawadvocates.co.ke" className="flex items-center gap-3 text-[#777777] hover:text-[#BFA14A] transition-colors text-sm">
                    <Mail className="w-5 h-5 text-[#003366] flex-shrink-0" />
                    <span>awuor@omirelawadvocates.co.ke</span>
                  </a>
                </div>
              </div>
              <div className="mt-6 bg-gradient-to-br from-[#003366] to-[#002244] rounded-xl p-6 text-white">
                <h4 className="font-bold mb-4">Practice Areas</h4>
                <div className="flex flex-wrap gap-2">
                  {['Litigation', 'Family Law', 'Employment Law'].map(area => (
                    <span key={area} className="px-3 py-1 bg-white/10 rounded-full text-xs font-medium">{area}</span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <h1 className="text-4xl font-bold text-[#003366] mb-2">Odhiambo Awuor Veralucy</h1>
              <p className="text-xl text-[#BFA14A] font-semibold mb-8">Senior Associate</p>

              <div className="prose prose-lg max-w-none text-[#555555] space-y-6 mb-12">
                <p>
                  Odhiambo Awuor Veralucy is a Senior Associate at Omire Law Advocates, specialising in <strong>litigation, family law, and employment matters</strong>. With extensive courtroom experience, she has successfully represented clients in complex disputes across various Kenyan courts, including the High Court, the Employment and Labour Relations Court, and the Family Division.
                </p>
                <p>
                  As one of the firm's lead <strong>litigation lawyers in Nairobi</strong>, Awuor brings a meticulous and strategic approach to dispute resolution. She handles civil litigation, commercial disputes, debt recovery, and employment tribunal matters, consistently achieving favourable outcomes for clients. Her attention to detail in case preparation and her confident courtroom presence have earned her a strong reputation among clients and peers.
                </p>
                <p>
                  In <strong>family law</strong>, Awuor assists clients navigating emotionally difficult circumstances with professionalism and sensitivity. She handles divorce proceedings, child custody applications, matrimonial property disputes, and domestic violence protection orders under Kenya's Marriage Act 2014 and the Children Act 2022. She is committed to protecting the best interests of children in all family law matters.
                </p>
                <p>
                  Her employment law practice covers unfair dismissal claims, redundancy advisory, employment contract reviews, and workplace discrimination cases before the Employment and Labour Relations Court. She advises both employees and employers, ensuring compliance with Kenya's Employment Act 2007 and related labour legislation.
                </p>
              </div>

              <div className="bg-[#F4F4F4] rounded-xl p-8 mb-10">
                <h2 className="text-xl font-bold text-[#003366] mb-4">Education &amp; Qualifications</h2>
                <ul className="space-y-3 text-[#555555]">
                  <li className="flex items-start gap-3"><Scale className="w-5 h-5 text-[#BFA14A] flex-shrink-0 mt-0.5" /><span>Bachelor of Laws (LL.B)</span></li>
                  <li className="flex items-start gap-3"><Scale className="w-5 h-5 text-[#BFA14A] flex-shrink-0 mt-0.5" /><span>Postgraduate Diploma in Legal Practice, Kenya School of Law</span></li>
                  <li className="flex items-start gap-3"><Scale className="w-5 h-5 text-[#BFA14A] flex-shrink-0 mt-0.5" /><span>Advocate of the High Court of Kenya</span></li>
                  <li className="flex items-start gap-3"><Scale className="w-5 h-5 text-[#BFA14A] flex-shrink-0 mt-0.5" /><span>Member, Law Society of Kenya</span></li>
                </ul>
              </div>

              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 bg-[#003366] text-white font-semibold rounded-lg hover:bg-[#BFA14A] transition-all duration-300">
                  Connect with Odhiambo Awuor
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
