import { Building2, CheckCircle, ArrowRight, Award, Users, Target, Briefcase, TrendingUp, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEOHead from '../../components/SEOHead';
import PracticeAreaNavigation from '../../components/PracticeAreaNavigation';
import { useTypewriter } from '../../hooks/useTypewriter';

export default function CorporateCommercial() {
  const title1 = useTypewriter({ text: 'Building', speed: 100, delay: 300 });
  const title2 = useTypewriter({ text: 'Business', speed: 100, delay: 1100 });
  const title3 = useTypewriter({ text: 'Success', speed: 100, delay: 1900 });
  const services = [
    {
      title: 'Company Formation & Registration',
      description: 'Complete setup of business entities including registration with relevant authorities'
    },
    {
      title: 'Mergers & Acquisitions',
      description: 'Strategic guidance through complex M&A transactions and due diligence'
    },
    {
      title: 'Commercial Contracts',
      description: 'Drafting and negotiation of comprehensive commercial agreements'
    },
    {
      title: 'Corporate Governance',
      description: 'Board advisory, compliance frameworks, and governance structures'
    },
    {
      title: 'Joint Ventures & Partnerships',
      description: 'Structuring and negotiating strategic business partnerships'
    },
    {
      title: 'Intellectual Property',
      description: 'Protection of trademarks, copyrights, and trade secrets'
    },
    {
      title: 'Regulatory Compliance',
      description: 'Ongoing compliance with Kenyan business regulations and licensing'
    },
    {
      title: 'Market Entry Strategy',
      description: 'Guidance for foreign investors entering the Kenyan market'
    },
  ];

  const successStories = [
    {
      icon: Award,
      title: 'Global Brand Entry',
      description: 'Successfully guided PUMA, Reebok, and Adidas through market entry into Kenya'
    },
    {
      icon: TrendingUp,
      title: 'Major M&A Deals',
      description: 'Facilitated merger and acquisition transactions worth over KES 1 billion'
    },
    {
      icon: Building2,
      title: 'Corporate Structuring',
      description: 'Established corporate frameworks for multiple multinational corporations'
    }
  ];

  const whyChooseUs = [
    {
      icon: Target,
      title: 'Business-Focused Approach',
      description: 'We combine legal expertise with commercial awareness for practical solutions'
    },
    {
      icon: Users,
      title: 'Experienced Team',
      description: 'Seasoned attorneys with deep knowledge of Kenyan corporate law'
    },
    {
      icon: Shield,
      title: 'Proactive Protection',
      description: 'We anticipate issues before they arise, protecting your interests'
    }
  ];

  return (
    <div className="pt-20">
      <SEOHead
        title="Corporate Lawyer Nairobi | Company Formation & M&A Kenya"
        description="Expert corporate & commercial lawyers in Nairobi. Company formation, M&A, commercial contracts, joint ventures & regulatory compliance. Trusted by PUMA, Adidas & global brands. Call +254 719 208 803."
        keywords="corporate lawyer Nairobi, company formation Kenya, business lawyer Nairobi, commercial law Kenya, M&A lawyer Kenya, corporate legal services, joint venture lawyer Kenya, regulatory compliance Kenya"
        canonicalUrl="https://omirelawadvocates.co.ke/practice-areas/corporate-commercial"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "LegalService",
          "name": "Corporate & Commercial Law — Omire Law Advocates",
          "url": "https://omirelawadvocates.co.ke/practice-areas/corporate-commercial",
          "serviceType": "Corporate and Commercial Law",
          "provider": {
            "@type": "LegalService",
            "name": "Omire Law Advocates",
            "telephone": "+254719208803",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "Concert House, Wood Avenue",
              "addressLocality": "Nairobi",
              "addressCountry": "KE"
            }
          },
          "areaServed": "Kenya",
          "description": "Expert corporate and commercial legal services in Kenya including company formation, M&A, commercial contracts, governance, and regulatory compliance."
        }}
      />

      <section className="relative min-h-[90vh] overflow-hidden flex items-center bg-[#003366]">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/380769/pexels-photo-380769.jpeg?auto=compress&cs=tinysrgb&w=1920)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 1
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#003366]/70 via-[#003366]/60 to-[#001a33]/70"></div>
        </div>

        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-0 left-0 w-full h-full">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute h-px bg-gradient-to-r from-transparent via-[#BFA14A]/30 to-transparent"
                  style={{
                    width: '100%',
                    top: `${(i + 1) * 12.5}%`,
                    animation: `fadeIn ${3 + i * 0.5}s ease-in-out infinite`
                  }}
                />
              ))}
              {[...Array(12)].map((_, i) => (
                <div
                  key={`v${i}`}
                  className="absolute w-px bg-gradient-to-b from-transparent via-[#BFA14A]/20 to-transparent"
                  style={{
                    height: '100%',
                    left: `${(i + 1) * 8.33}%`,
                    animation: `fadeIn ${3 + i * 0.3}s ease-in-out infinite ${i * 0.2}s`
                  }}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-[#BFA14A]/10 rounded-full blur-3xl animate-[float_12s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-1/4 left-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl animate-[float_15s_ease-in-out_infinite_3s]"></div>

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 py-32">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="inline-flex items-center gap-4 px-8 py-4 bg-white/5 backdrop-blur-2xl rounded-full mb-10 border border-[#BFA14A]/30 shadow-2xl animate-[slideRight_1s_ease-out]">
                <Briefcase className="w-7 h-7 text-[#BFA14A]" />
                <span className="text-white font-bold tracking-wider">CORPORATE LAW</span>
              </div>

              <div className="mb-8">
                <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[0.9] mb-6">
                  <span className="inline-block animate-[slideUp_0.8s_ease-out_0.2s_both]">
                    {title1.displayedText}
                    {!title1.isComplete && <span className="animate-pulse">|</span>}
                  </span>
                  <br />
                  <span className="inline-block animate-[slideUp_0.8s_ease-out_0.4s_both]">
                    {title2.displayedText}
                    {!title2.isComplete && title1.isComplete && <span className="animate-pulse">|</span>}
                  </span>
                  <br />
                  <span className="inline-block bg-gradient-to-r from-[#BFA14A] via-[#d4b560] to-white bg-clip-text text-transparent animate-[slideUp_0.8s_ease-out_0.6s_both]">
                    {title3.displayedText}
                    {!title3.isComplete && title2.isComplete && <span className="animate-pulse">|</span>}
                  </span>
                </h1>
              </div>

              <p className="text-xl md:text-2xl text-white/80 font-light leading-relaxed mb-10 animate-[fadeIn_1s_ease-out_0.8s_both]">
                Strategic legal partnership for startups, enterprises, and
                <span className="text-[#BFA14A] font-semibold"> Fortune 500 companies</span>
              </p>

              <div className="flex flex-wrap gap-6 mb-12 animate-[fadeIn_1s_ease-out_1s_both]">
                <Link
                  to="/contact"
                  className="group relative px-10 py-5 bg-gradient-to-r from-[#BFA14A] to-[#d4b560] text-white font-bold rounded-xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-300"
                >
                  <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(255,255,255,0.2)_50%,transparent_75%)] bg-[length:250%_250%] animate-[slide_3s_linear_infinite]"></div>
                  <span className="relative flex items-center gap-3">
                    Get Started
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                  </span>
                </Link>

                <button className="px-10 py-5 bg-white/10 backdrop-blur-xl text-white font-bold rounded-xl border-2 border-white/20 hover:bg-white/20 hover:border-[#BFA14A] transition-all duration-300">
                  Our Services
                </button>
              </div>

              <div className="flex items-center gap-8 animate-[fadeIn_1s_ease-out_1.2s_both]">
                <div className="text-center">
                  <div className="text-3xl font-black text-[#BFA14A]">Global</div>
                  <div className="text-white/60 text-sm">Brands</div>
                </div>
                <div className="h-12 w-px bg-white/20"></div>
                <div className="flex items-center gap-4 opacity-80">
                  <div className="text-sm text-white/90">Trusted by</div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center backdrop-blur-xl border border-white/10">
                      <span className="text-white font-bold text-xs">PUMA</span>
                    </div>
                    <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center backdrop-blur-xl border border-white/10">
                      <span className="text-white font-bold text-xs">RBK</span>
                    </div>
                    <div className="w-12 h-12 bg-white/10 rounded-lg flex items-center justify-center backdrop-blur-xl border border-white/10">
                      <span className="text-white font-bold text-xs">ALDO</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative hidden lg:block animate-[fadeIn_1s_ease-out_1s_both]">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#BFA14A]/20 to-transparent blur-3xl"></div>
                <div className="relative grid grid-cols-2 gap-6">
                  {[
                    { icon: Building2, label: 'Company Formation', value: '100+' },
                    { icon: TrendingUp, label: 'M&A Deals', value: 'KES 1B+' },
                    { icon: Shield, label: 'IP Protection', value: '50+' },
                    { icon: Award, label: 'Years Experience', value: '10+' }
                  ].map((item, i) => (
                    <div
                      key={i}
                      className="group relative bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-[#BFA14A]/50 transition-all duration-500 hover:scale-105"
                      style={{
                        animation: `bounceIn 0.8s ease-out ${0.2 + i * 0.1}s both`
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-[#BFA14A]/0 to-[#BFA14A]/10 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"></div>
                      <div className="relative">
                        <div className="w-16 h-16 bg-gradient-to-br from-[#BFA14A]/20 to-[#BFA14A]/5 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                          <item.icon className="w-8 h-8 text-[#BFA14A]" />
                        </div>
                        <div className="text-4xl font-black text-white mb-2">{item.value}</div>
                        <div className="text-white/60 text-sm font-medium">{item.label}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent z-10"></div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-[#003366] mb-6">
                  Strategic Legal Partnership for Corporate Excellence
                </h2>

                <div className="space-y-6 text-lg text-[#777777] leading-relaxed">
                  <p>
                    As leading <strong className="text-[#003366]">corporate lawyers in Nairobi</strong>, Omire Law Advocates provides comprehensive legal solutions for businesses operating in Kenya's dynamic market. Whether you're a startup, growing enterprise, or multinational corporation, our team delivers strategic guidance across all aspects of corporate and commercial law.
                  </p>

                  <p>
                    Our expertise in <strong className="text-[#003366]">company formation in Kenya</strong> extends beyond simple registration. We provide end-to-end support including regulatory compliance, licensing, corporate governance, and ongoing legal advisory services. We understand the complexities of doing business in Kenya and help you navigate them with confidence.
                  </p>

                  <p>
                    From negotiating complex commercial contracts to facilitating mergers and acquisitions, our firm combines deep knowledge of Kenyan corporate law with international best practices. We don't just handle transactions—we protect your interests and position your business for sustainable growth.
                  </p>

                  <h3 className="text-2xl font-bold text-[#003366] mt-4">Company Formation &amp; Business Registration in Kenya</h3>
                  <p>
                    Starting a business in Kenya requires careful navigation of the Companies Act 2015, the Business Registration Service, and sector-specific licensing requirements. Our <strong className="text-[#003366]">company registration lawyers</strong> guide investors and entrepreneurs through the entire process — from choosing the right business vehicle (limited company, branch office, representative office, or partnership) to obtaining sector licenses from regulators such as the Capital Markets Authority, the Communications Authority, or the Central Bank of Kenya.
                  </p>

                  <h3 className="text-2xl font-bold text-[#003366] mt-4">Mergers, Acquisitions &amp; Due Diligence</h3>
                  <p>
                    Kenya is increasingly attractive to foreign direct investment, and transactions must comply with the Competition Act, sector-specific regulations, and foreign ownership thresholds. Our <strong className="text-[#003366]">M&amp;A lawyers in Kenya</strong> conduct thorough legal due diligence, structure deals to protect your interests, and manage all regulatory filings. We have advised on transactions worth over KES 1 billion and continue to advise global brands on market entry and expansion across East Africa.
                  </p>

                  <h3 className="text-2xl font-bold text-[#003366] mt-4">Commercial Contracts &amp; Dispute Prevention</h3>
                  <p>
                    A poorly drafted contract is one of the most common sources of costly business disputes. Our <strong className="text-[#003366]">commercial contract lawyers in Nairobi</strong> draft, review, and negotiate supply agreements, distribution contracts, franchise agreements, technology licensing deals, and service contracts that are enforceable under Kenyan law. We identify and close loopholes before they become liabilities.
                  </p>

                  <h3 className="text-2xl font-bold text-[#003366] mt-4">Corporate Governance &amp; Compliance</h3>
                  <p>
                    Sound corporate governance is both a legal obligation and a competitive advantage. We advise boards, shareholders, and management on their duties under the Companies Act, the Capital Markets Authority regulations, and applicable codes of practice. Our compliance frameworks help companies in Kenya avoid regulatory fines, reputational damage, and disputes between shareholders.
                  </p>

                  <h3 className="text-2xl font-bold text-[#003366] mt-4">Why Businesses Choose Omire Law Advocates</h3>
                  <p>
                    Our firm has built a proven track record assisting multinational brands — including PUMA, Reebok, Adidas, and ALDO — with their Kenya market entry and ongoing commercial operations. We combine international commercial awareness with deep local knowledge of the Kenyan legal system, government regulatory agencies, and business environment to deliver advice that is both legally sound and commercially practical.
                  </p>
                  <p>
                    Whether you need a <strong className="text-[#003366]">corporate lawyer in Nairobi</strong> for a one-off transaction or a long-term legal partner for your business, contact Omire Law Advocates today for a confidential consultation.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#F4F4F4] to-white rounded-3xl p-10 border-2 border-[#BFA14A]/10 shadow-lg">
                <h3 className="text-2xl font-bold text-[#003366] mb-8 flex items-center gap-3">
                  <CheckCircle className="w-7 h-7 text-[#BFA14A]" />
                  Our Corporate Law Services
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {services.map((service, index) => (
                    <div
                      key={service.title}
                      className="group bg-white rounded-xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-2 border-transparent hover:border-[#BFA14A]/20"
                      style={{ animationDelay: `${index * 50}ms` }}
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle className="w-5 h-5 text-[#BFA14A] flex-shrink-0 mt-1 group-hover:scale-110 transition-transform" />
                        <div>
                          <h4 className="font-semibold text-[#003366] mb-2 group-hover:text-[#BFA14A] transition-colors">
                            {service.title}
                          </h4>
                          <p className="text-sm text-[#777777] leading-relaxed">
                            {service.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {whyChooseUs.map((item, index) => (
                  <div
                    key={item.title}
                    className="group bg-gradient-to-br from-[#003366] to-[#002244] rounded-2xl p-8 text-white hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="w-14 h-14 bg-gradient-to-br from-[#BFA14A] to-[#d4b560] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                      <item.icon className="w-7 h-7 text-white" />
                    </div>
                    <h4 className="text-lg font-bold mb-3">{item.title}</h4>
                    <p className="text-white/80 text-sm leading-relaxed">{item.description}</p>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-3xl p-10 shadow-xl border-l-4 border-[#BFA14A]">
                <h3 className="text-2xl font-bold text-[#003366] mb-8">Recent Success Stories</h3>
                <div className="space-y-6">
                  {successStories.map((story, index) => (
                    <div
                      key={story.title}
                      className="flex items-start gap-4 p-6 bg-[#F4F4F4]/50 rounded-xl hover:bg-[#BFA14A]/5 transition-all duration-300"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-[#BFA14A] to-[#d4b560] rounded-full flex items-center justify-center flex-shrink-0">
                        <story.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-bold text-[#003366] mb-2">{story.title}</h4>
                        <p className="text-[#777777] text-sm leading-relaxed">{story.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-[#BFA14A] hover:text-[#234F1E] font-semibold mt-6 transition-colors"
                >
                  Learn More About Us
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-32 space-y-6">
                <div className="bg-gradient-to-br from-[#BFA14A] to-[#d4b560] rounded-3xl p-8 text-white shadow-2xl">
                  <h3 className="text-2xl font-bold mb-4">Secure Your Business Future</h3>
                  <p className="text-white/90 mb-8 leading-relaxed">
                    Consult our Corporate & Commercial Legal Team for strategic guidance tailored to your business needs.
                  </p>
                  <Link
                    to="/contact"
                    className="block w-full text-center px-6 py-4 bg-white text-[#BFA14A] font-semibold rounded-xl hover:bg-[#F4F4F4] transition-all duration-300 hover:scale-105 mb-4 shadow-lg"
                  >
                    Schedule Consultation
                  </Link>
                  <Link
                    to="/team"
                    className="block w-full text-center px-6 py-4 bg-white/20 backdrop-blur-sm text-white font-semibold rounded-xl border-2 border-white/30 hover:bg-white/30 transition-all duration-300"
                  >
                    Meet Our Team
                  </Link>
                </div>

                <div className="bg-white rounded-3xl p-8 shadow-lg border-2 border-[#F4F4F4]">
                  <h4 className="font-bold text-[#003366] mb-6">Related Practice Areas</h4>
                  <div className="space-y-3">
                    <Link
                      to="/practice-areas/real-estate"
                      className="flex items-center justify-between p-4 bg-[#F4F4F4] hover:bg-[#BFA14A]/10 rounded-xl transition-all duration-300 group"
                    >
                      <span className="text-[#003366] font-medium">Real Estate Law</span>
                      <ArrowRight className="w-5 h-5 text-[#BFA14A] group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <Link
                      to="/practice-areas/immigration"
                      className="flex items-center justify-between p-4 bg-[#F4F4F4] hover:bg-[#BFA14A]/10 rounded-xl transition-all duration-300 group"
                    >
                      <span className="text-[#003366] font-medium">Immigration Law</span>
                      <ArrowRight className="w-5 h-5 text-[#BFA14A] group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <Link
                      to="/practice-areas/employment-labour"
                      className="flex items-center justify-between p-4 bg-[#F4F4F4] hover:bg-[#BFA14A]/10 rounded-xl transition-all duration-300 group"
                    >
                      <span className="text-[#003366] font-medium">Employment Law</span>
                      <ArrowRight className="w-5 h-5 text-[#BFA14A] group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-[#003366] to-[#002244] rounded-3xl p-8 text-white">
                  <h4 className="font-bold mb-4">Quick Contact</h4>
                  <div className="space-y-3 text-sm text-white/80">
                    <p>Phone: +254 719 208 803</p>
                    <p>Email: info@omirelawadvocates.co.ke</p>
                    <p className="pt-3 border-t border-white/20">Mon-Fri: 9AM - 5PM</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <PracticeAreaNavigation currentId="corporate-commercial" />
    </div>
  );
}
