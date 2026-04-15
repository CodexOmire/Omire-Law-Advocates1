import { Home, CheckCircle, ArrowRight, Award, Users, Target, MapPin, FileText, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEOHead from '../../components/SEOHead';
import PracticeAreaNavigation from '../../components/PracticeAreaNavigation';
import { useTypewriter } from '../../hooks/useTypewriter';

export default function RealEstate() {
  const title1 = useTypewriter({ text: 'Real Estate', speed: 100, delay: 300 });
  const title2 = useTypewriter({ text: 'Property Law', speed: 100, delay: 1500 });
  const services = [
    {
      title: 'Property Due Diligence',
      description: 'Comprehensive title searches and verification of property ownership'
    },
    {
      title: 'Conveyancing Services',
      description: 'Complete property transfer and registration processes'
    },
    {
      title: 'Lease Agreements',
      description: 'Drafting and negotiation of commercial and residential leases'
    },
    {
      title: 'Land Disputes Resolution',
      description: 'Expert handling of boundary disputes and ownership conflicts'
    },
    {
      title: 'Real Estate Development',
      description: 'Legal advisory for property development projects'
    },
    {
      title: 'Landlord-Tenant Law',
      description: 'Representation in landlord-tenant disputes and evictions'
    },
    {
      title: 'Property Finance',
      description: 'Mortgage agreements and property financing documentation'
    },
    {
      title: 'Land Subdivision',
      description: 'Legal support for land subdivision and amalgamation'
    },
  ];

  const successStories = [
    {
      icon: Award,
      title: 'Major Property Acquisitions',
      description: 'Successfully completed property transactions worth over KES 500 million'
    },
    {
      icon: MapPin,
      title: 'Complex Land Disputes',
      description: 'Resolved over 100 land disputes achieving favorable outcomes for clients'
    },
    {
      icon: Home,
      title: 'Development Projects',
      description: 'Provided legal advisory for multiple large-scale real estate developments'
    }
  ];

  const whyChooseUs = [
    {
      icon: Target,
      title: 'Local Expertise',
      description: 'Deep understanding of Kenyan land laws and registration processes'
    },
    {
      icon: Users,
      title: 'Proven Track Record',
      description: 'Successfully handled thousands of property transactions'
    },
    {
      icon: Shield,
      title: 'Risk Mitigation',
      description: 'Thorough due diligence to protect your property investments'
    }
  ];

  return (
    <div className="pt-20">
      <SEOHead
        title="Real Estate Lawyer Kenya | Conveyancing & Property Law"
        description="Trusted real estate & property lawyers in Nairobi, Kenya. Conveyancing, title searches, land disputes, lease agreements & property development advisory. Call +254 719 208 803."
        keywords="real estate lawyer Kenya, property lawyer Nairobi, conveyancing Kenya, land disputes Kenya, property law Kenya, title search Kenya, land transfer lawyer Nairobi"
        canonicalUrl="https://omirelawadvocates.co.ke/practice-areas/real-estate"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "LegalService",
          "name": "Real Estate & Property Law — Omire Law Advocates",
          "url": "https://omirelawadvocates.co.ke/practice-areas/real-estate",
          "serviceType": "Real Estate and Property Law",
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
          "description": "Expert real estate and property law services in Kenya including conveyancing, title searches, land disputes, lease agreements and property development."
        }}
      />

      <section className="relative min-h-[90vh] overflow-hidden flex items-center">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1546168/pexels-photo-1546168.jpeg?auto=compress&cs=tinysrgb&w=1920)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transform: 'translateZ(0)',
            willChange: 'transform',
            opacity: 1
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#003366]/70 via-[#003366]/60 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
        </div>

        <div className="absolute inset-0 z-0 opacity-30">
          <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-gradient-to-br from-[#BFA14A]/40 to-[#d4b560]/20 rounded-full blur-3xl animate-[float_8s_ease-in-out_infinite]"></div>
          <div className="absolute bottom-1/4 left-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-[#BFA14A]/30 to-transparent rounded-full blur-3xl animate-[float_10s_ease-in-out_infinite_2s]"></div>
          <div className="absolute top-1/2 left-1/2 w-[400px] h-[400px] bg-gradient-to-bl from-white/10 to-transparent rounded-full blur-2xl animate-[pulse_6s_ease-in-out_infinite]"></div>
        </div>

        <div className="absolute inset-0 z-0">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-white/30 rounded-full"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animation: `twinkle ${2 + Math.random() * 3}s ease-in-out infinite ${Math.random() * 2}s`,
                transform: `scale(${0.5 + Math.random()})`
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 py-32">
          <div className="max-w-5xl">
            <div className="inline-flex items-center gap-3 px-8 py-4 bg-white/10 backdrop-blur-xl rounded-full mb-10 border border-white/30 shadow-2xl transform hover:scale-105 transition-all duration-500 animate-[slideDown_0.8s_ease-out]">
              <MapPin className="w-6 h-6 text-[#BFA14A] animate-[bounce_2s_ease-in-out_infinite]" />
              <span className="text-white font-semibold tracking-wide">Practice Area</span>
            </div>

            <div className="flex items-start gap-8 mb-8 animate-[slideRight_1s_ease-out_0.2s_both]">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-[#BFA14A] to-[#d4b560] rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition-opacity duration-500 animate-pulse"></div>
                <div className="relative w-28 h-28 bg-gradient-to-br from-[#BFA14A] via-[#d4b560] to-[#BFA14A] rounded-3xl flex items-center justify-center shadow-2xl transform group-hover:rotate-6 group-hover:scale-110 transition-all duration-500">
                  <Home className="w-14 h-14 text-white drop-shadow-lg" />
                </div>
              </div>

              <div className="flex-1">
                <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-4 leading-none">
                  <span className="inline-block animate-[slideUp_0.8s_ease-out_0.3s_both]">
                    {title1.displayedText}
                    {!title1.isComplete && <span className="animate-pulse">|</span>}
                  </span>
                  <br />
                  <span className="inline-block bg-gradient-to-r from-[#BFA14A] via-[#d4b560] to-[#BFA14A] bg-clip-text text-transparent animate-[slideUp_0.8s_ease-out_0.5s_both] bg-[length:200%_100%] animate-[shimmer_3s_linear_infinite]">
                    {title2.displayedText}
                    {!title2.isComplete && title1.isComplete && <span className="animate-pulse">|</span>}
                  </span>
                </h1>
              </div>
            </div>

            <p className="text-2xl md:text-3xl text-white/90 leading-relaxed font-light max-w-3xl mb-12 animate-[fadeIn_1s_ease-out_0.7s_both]">
              Securing Your Property Interests with
              <span className="text-[#BFA14A] font-semibold"> Precision & Expertise</span>
            </p>

            <div className="flex flex-wrap gap-6 animate-[fadeIn_1s_ease-out_1s_both]">
              <Link
                to="/contact"
                className="group relative px-10 py-5 bg-gradient-to-r from-[#BFA14A] to-[#d4b560] text-white font-bold rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
                <span className="relative flex items-center gap-3">
                  Get Consultation
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </span>
              </Link>

              <button className="px-10 py-5 bg-white/10 backdrop-blur-xl text-white font-bold rounded-2xl border-2 border-white/30 hover:bg-white/20 hover:border-white/50 transition-all duration-300 shadow-xl">
                Our Services
              </button>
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
                  Comprehensive Property Legal Solutions
                </h2>

                <div className="space-y-6 text-lg text-[#777777] leading-relaxed">
                  <p>
                    As experienced <strong className="text-[#003366]">real estate lawyers in Kenya</strong>, Omire Law Advocates provides complete legal support for all your property needs. From residential purchases to commercial developments, we ensure your property transactions are secure, compliant, and hassle-free.
                  </p>

                  <p>
                    Our <strong className="text-[#003366]">conveyancing services in Nairobi</strong> are backed by experience navigating Kenya's complex land registration system under the Land Registration Act 2012. We handle everything from title searches and due diligence to final registration at the relevant Land Registry, protecting your investment at every step.
                  </p>

                  <p>
                    Whether you're dealing with land disputes, negotiating leases, or developing property, our team combines technical legal expertise with practical knowledge of the Kenyan real estate market to deliver exceptional results.
                  </p>

                  <h3 className="text-2xl font-bold text-[#003366] mt-4">Property Due Diligence &amp; Title Searches in Kenya</h3>
                  <p>
                    Before purchasing land or property in Kenya, a comprehensive due diligence exercise is essential. Our <strong className="text-[#003366]">property lawyers in Nairobi</strong> conduct detailed title searches at the relevant Land Registry, verify ownership history, check for encumbrances, cautions, and caveats, and advise on any issues that could affect your ownership. This step protects buyers from fraudulent transactions that have become increasingly common in Kenya's fast-moving property market.
                  </p>

                  <h3 className="text-2xl font-bold text-[#003366] mt-4">Conveyancing &amp; Property Transfer</h3>
                  <p>
                    Property transfer in Kenya involves strict compliance with the Land Registration Act, the Stamp Duty Act, and county government regulations. Our <strong className="text-[#003366]">conveyancing lawyers</strong> manage the entire process — preparing sale agreements, conducting searches, obtaining consent from the Land Control Board where applicable, processing stamp duty, and registering the transfer to ensure you receive clean title. We act for both buyers and sellers across Nairobi, Mombasa, Kisumu, and throughout Kenya.
                  </p>

                  <h3 className="text-2xl font-bold text-[#003366] mt-4">Land Disputes &amp; Property Litigation</h3>
                  <p>
                    Land disputes in Kenya range from boundary conflicts and fraudulent transfers to succession disputes and developer-buyer disagreements. Our <strong className="text-[#003366]">land dispute lawyers</strong> represent clients before the Environment and Land Court, the Land Disputes Tribunal, and in mediation proceedings. We combine aggressive advocacy with a results-focused approach to protect your property rights.
                  </p>

                  <h3 className="text-2xl font-bold text-[#003366] mt-4">Commercial Leases &amp; Property Development</h3>
                  <p>
                    Whether you are a landlord, tenant, or developer, our <strong className="text-[#003366]">property law firm in Nairobi</strong> negotiates and drafts commercial and residential leases that protect your interests. For developers, we advise on land acquisition, construction contracts, off-plan sales documentation, and sectional property registration under the Sectional Properties Act 2020. Contact us today to speak with a qualified <strong className="text-[#003366]">real estate lawyer in Kenya</strong>.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#F4F4F4] to-white rounded-3xl p-10 border-2 border-[#BFA14A]/10 shadow-lg">
                <h3 className="text-2xl font-bold text-[#003366] mb-8 flex items-center gap-3">
                  <CheckCircle className="w-7 h-7 text-[#BFA14A]" />
                  Our Real Estate Services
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
                <h3 className="text-2xl font-bold text-[#003366] mb-8">Track Record</h3>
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
                  <h3 className="text-2xl font-bold mb-4">Protect Your Property Rights</h3>
                  <p className="text-white/90 mb-8 leading-relaxed">
                    Get expert legal guidance for your property transaction or dispute.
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
                      to="/practice-areas/corporate-commercial"
                      className="flex items-center justify-between p-4 bg-[#F4F4F4] hover:bg-[#BFA14A]/10 rounded-xl transition-all duration-300 group"
                    >
                      <span className="text-[#003366] font-medium">Corporate Law</span>
                      <ArrowRight className="w-5 h-5 text-[#BFA14A] group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <Link
                      to="/practice-areas/litigation"
                      className="flex items-center justify-between p-4 bg-[#F4F4F4] hover:bg-[#BFA14A]/10 rounded-xl transition-all duration-300 group"
                    >
                      <span className="text-[#003366] font-medium">Litigation</span>
                      <ArrowRight className="w-5 h-5 text-[#BFA14A] group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <Link
                      to="/practice-areas/family-law"
                      className="flex items-center justify-between p-4 bg-[#F4F4F4] hover:bg-[#BFA14A]/10 rounded-xl transition-all duration-300 group"
                    >
                      <span className="text-[#003366] font-medium">Family Law</span>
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

      <PracticeAreaNavigation currentId="real-estate" />
    </div>
  );
}
