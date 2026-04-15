import { Plane, CheckCircle, ArrowRight, Award, Users, Target, Globe, FileCheck, Shield, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEOHead from '../../components/SEOHead';
import PracticeAreaNavigation from '../../components/PracticeAreaNavigation';
import { useTypewriter } from '../../hooks/useTypewriter';

export default function Immigration() {
  const title1 = useTypewriter({ text: 'Navigate', speed: 100, delay: 300 });
  const title2 = useTypewriter({ text: 'Your Journey', speed: 100, delay: 1200 });
  const title3 = useTypewriter({ text: 'to Kenya', speed: 100, delay: 2300 });
  const services = [
    {
      title: 'Work Permits & Passes',
      description: 'Class A, B, C, D, G work permits and special passes for expatriates and investors'
    },
    {
      title: 'Visa Applications',
      description: 'Tourist, business, student, and transit visa processing and renewals'
    },
    {
      title: 'Citizenship Applications',
      description: 'Naturalization, registration, and dual citizenship applications'
    },
    {
      title: 'Deportation Defense',
      description: 'Legal representation in deportation proceedings and appeals'
    },
    {
      title: 'Corporate Immigration',
      description: 'Bulk work permit applications and compliance for multinational companies'
    },
    {
      title: 'Dependent Permits',
      description: 'Dependent passes for spouses and children of permit holders'
    },
    {
      title: 'Immigration Compliance',
      description: 'Advisory on immigration regulations and policy compliance'
    },
    {
      title: 'Appeals & Reviews',
      description: 'Immigration tribunal appeals and judicial review applications'
    },
  ];

  const processSteps = [
    {
      icon: FileCheck,
      title: 'Initial Assessment',
      description: 'Comprehensive evaluation of your immigration eligibility and options'
    },
    {
      icon: Globe,
      title: 'Documentation',
      description: 'Preparation and compilation of all required supporting documents'
    },
    {
      icon: Shield,
      title: 'Application Filing',
      description: 'Professional submission and tracking of your immigration application'
    },
    {
      icon: Clock,
      title: 'Follow-up & Success',
      description: 'Regular updates and liaison until successful permit/visa issuance'
    }
  ];

  const whyChooseUs = [
    {
      icon: Target,
      title: 'High Success Rate',
      description: 'Over 98% approval rate on properly filed immigration applications'
    },
    {
      icon: Users,
      title: 'Experienced Team',
      description: 'Decades of combined experience in Kenyan immigration law'
    },
    {
      icon: Clock,
      title: 'Fast Processing',
      description: 'Streamlined processes ensuring timely application submissions'
    }
  ];

  const caseHighlights = [
    {
      icon: Award,
      title: 'Multinational Corporations',
      description: 'Successfully processed 500+ work permits for leading international companies'
    },
    {
      icon: Globe,
      title: 'Citizenship Success',
      description: 'Assisted over 200 individuals obtain Kenyan citizenship through various pathways'
    },
    {
      icon: Shield,
      title: 'Deportation Defense',
      description: 'Won 98%+ of deportation appeals and judicial reviews'
    }
  ];

  return (
    <div className="pt-20">
      <SEOHead
        title="Immigration Lawyer Kenya | Work Permits, Visas & Citizenship"
        description="Expert immigration lawyers in Nairobi, Kenya. Work permits, visa applications, citizenship, corporate immigration & deportation defense. Fast & reliable. Call +254 719 208 803."
        keywords="immigration lawyer Kenya, work permit Kenya, visa application Kenya, citizenship Kenya, deportation defense, immigration attorney Nairobi, class G permit Kenya, corporate immigration Kenya"
        canonicalUrl="https://omirelawadvocates.co.ke/practice-areas/immigration"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "LegalService",
          "name": "Immigration Law — Omire Law Advocates",
          "url": "https://omirelawadvocates.co.ke/practice-areas/immigration",
          "serviceType": "Immigration Law",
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
          "description": "Expert immigration legal services in Kenya including work permits, visa applications, citizenship, corporate immigration compliance and deportation defense."
        }}
      />

      <section className="relative min-h-[90vh] overflow-hidden flex items-center">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(/Generated%20Image%20October%2010,%202025%20-%208_49AM.png)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 1
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#003366]/30 via-[#003366]/20 to-transparent"></div>
        </div>

        <div className="absolute inset-0 z-0">
          {[...Array(15)].map((_, i) => (
            <div
              key={i}
              className="absolute"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animation: `floatY ${4 + Math.random() * 4}s ease-in-out infinite ${Math.random() * 2}s`
              }}
            >
              <Plane
                className="text-white/10"
                style={{
                  width: `${20 + Math.random() * 40}px`,
                  height: `${20 + Math.random() * 40}px`,
                  transform: `rotate(${Math.random() * 360}deg)`
                }}
              />
            </div>
          ))}
        </div>

        <div className="absolute top-0 right-0 w-1/2 h-full z-0">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#BFA14A]/20 rounded-full blur-3xl animate-[morphShape_8s_ease-in-out_infinite]"></div>
          <div className="absolute bottom-1/3 right-1/3 w-80 h-80 bg-white/10 rounded-full blur-2xl animate-[morphShape_10s_ease-in-out_infinite_2s]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 py-32">
          <div className="max-w-5xl">
            <div className="inline-flex items-center gap-4 px-8 py-4 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-2xl rounded-full mb-12 border border-white/20 shadow-2xl animate-[bounceIn_1s_ease-out]">
              <div className="relative">
                <Globe className="w-7 h-7 text-[#BFA14A] animate-[rotateIcon_20s_linear_infinite]" />
                <div className="absolute inset-0 bg-[#BFA14A]/30 blur-lg animate-pulse"></div>
              </div>
              <span className="text-white font-bold tracking-wider text-lg">IMMIGRATION LAW</span>
            </div>

            <div className="mb-10">
              <div className="overflow-hidden mb-6">
                <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white leading-none animate-[slideUp_1s_ease-out_0.2s_both]">
                  {title1.displayedText}
                  {!title1.isComplete && <span className="animate-pulse">|</span>}
                </h1>
              </div>
              <div className="overflow-hidden mb-6">
                <h1 className="text-6xl md:text-8xl lg:text-9xl font-black leading-none animate-[slideUp_1s_ease-out_0.4s_both]">
                  <span className="bg-gradient-to-r from-[#BFA14A] via-[#d4b560] to-[#BFA14A] bg-clip-text text-transparent bg-[length:200%_100%] animate-[shimmer_3s_linear_infinite]">
                    {title2.displayedText}
                    {!title2.isComplete && title1.isComplete && <span className="animate-pulse">|</span>}
                  </span>
                </h1>
              </div>
              <div className="overflow-hidden">
                <h1 className="text-6xl md:text-8xl lg:text-9xl font-black text-white/80 leading-none animate-[slideUp_1s_ease-out_0.6s_both]">
                  {title3.displayedText}
                  {!title3.isComplete && title2.isComplete && <span className="animate-pulse">|</span>}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-6 mb-12 animate-[fadeIn_1s_ease-out_0.8s_both]">
              <div className="h-1 w-20 bg-gradient-to-r from-[#BFA14A] to-transparent"></div>
              <p className="text-xl md:text-2xl text-white/90 font-light max-w-2xl">
                Expert immigration solutions for work permits, visas, and citizenship with a
                <span className="text-[#BFA14A] font-semibold"> 98% approval rate</span>
              </p>
            </div>

            <div className="flex flex-wrap gap-6 animate-[fadeIn_1s_ease-out_1s_both]">
              <Link
                to="/contact"
                className="group relative px-12 py-6 bg-gradient-to-r from-[#BFA14A] via-[#d4b560] to-[#BFA14A] bg-[length:200%_100%] text-white font-bold text-lg rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-300 hover:shadow-[#BFA14A]/50"
                style={{ animation: 'shimmer 3s linear infinite' }}
              >
                <span className="relative flex items-center gap-3">
                  Start Your Application
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </span>
              </Link>

              <button className="group px-12 py-6 bg-white/10 backdrop-blur-xl text-white font-bold text-lg rounded-2xl border-2 border-white/30 hover:bg-white/20 hover:border-[#BFA14A] transition-all duration-300 shadow-xl relative overflow-hidden">
                <span className="relative z-10">Learn More</span>
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
              </button>
            </div>

            <div className="mt-16 grid grid-cols-3 gap-8 animate-[fadeIn_1s_ease-out_1.2s_both]">
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-black text-[#BFA14A] mb-2">500+</div>
                <div className="text-white/70 text-sm">Work Permits Processed</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-black text-[#BFA14A] mb-2">98%</div>
                <div className="text-white/70 text-sm">Approval Rate</div>
              </div>
              <div className="text-center">
                <div className="text-4xl md:text-5xl font-black text-[#BFA14A] mb-2">200+</div>
                <div className="text-white/70 text-sm">Citizenship Cases</div>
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
                  Comprehensive Immigration Solutions
                </h2>

                <div className="space-y-6 text-lg text-[#777777] leading-relaxed">
                  <p>
                    As leading <strong className="text-[#003366]">immigration lawyers in Kenya</strong>, Omire Law Advocates provides end-to-end immigration services for individuals, families, and corporations. Whether you need a work permit, visa, or citizenship application, we navigate Kenya's complex immigration system efficiently and reliably.
                  </p>

                  <p>
                    Our <strong className="text-[#003366]">work permit specialists in Nairobi</strong> have processed hundreds of applications across all permit classes — Class A through G — as well as special passes and investor certificates. We handle everything from initial eligibility assessment to final approval, ensuring compliance with Kenya's Kenya Citizens and Foreign Nationals Management Service (KCFNMS) requirements and the Kenya Immigration Act.
                  </p>

                  <p>
                    From multinational corporations requiring bulk work permits to individuals seeking permanent residence or citizenship, our immigration team delivers results with professionalism, speed, and a proven track record of success.
                  </p>

                  <h3 className="text-2xl font-bold text-[#003366] mt-4">Work Permits &amp; Special Passes in Kenya</h3>
                  <p>
                    Kenya's immigration framework requires most foreign nationals working in the country to hold a valid work permit. Our <strong className="text-[#003366]">work permit lawyers in Nairobi</strong> advise on the most appropriate permit class for each client's situation — whether it is a Class G permit for investors, a Class D for specific employment, or a dependent pass for family members. We prepare complete application packages, liaise with the Department of Immigration, and track applications to ensure timely processing.
                  </p>

                  <h3 className="text-2xl font-bold text-[#003366] mt-4">Corporate Immigration Services</h3>
                  <p>
                    Multinational companies and NGOs operating in Kenya often need to manage immigration compliance for multiple expatriate employees simultaneously. Our <strong className="text-[#003366]">corporate immigration team</strong> develops permit management systems, prepares bulk applications, advises on local content requirements, and ensures companies remain compliant with Kenya's immigration laws — avoiding fines, penalties, or disruption to business operations.
                  </p>

                  <h3 className="text-2xl font-bold text-[#003366] mt-4">Kenyan Citizenship &amp; Permanent Residence</h3>
                  <p>
                    Obtaining Kenyan citizenship by naturalization or registration is a complex process governed by the Kenya Citizenship and Immigration Act. Our <strong className="text-[#003366]">citizenship lawyers</strong> guide clients through eligibility assessment, document preparation, and the application process at the Department of Immigration, significantly improving approval prospects.
                  </p>

                  <h3 className="text-2xl font-bold text-[#003366] mt-4">Deportation Defense</h3>
                  <p>
                    If you or a family member has been served with a deportation order or detention notice, immediate legal action is critical. Our <strong className="text-[#003366]">immigration advocates</strong> file urgent judicial reviews, apply for stay of deportation orders, and represent clients before the High Court. We have achieved a strong track record in successfully challenging unlawful deportation orders and securing the rights of foreign nationals in Kenya. Contact us immediately if you face deportation proceedings.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#F4F4F4] to-white rounded-3xl p-10 border-2 border-[#BFA14A]/10 shadow-lg">
                <h3 className="text-2xl font-bold text-[#003366] mb-8 flex items-center gap-3">
                  <CheckCircle className="w-7 h-7 text-[#BFA14A]" />
                  Our Immigration Services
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

              <div>
                <h3 className="text-2xl font-bold text-[#003366] mb-8 text-center">Our Immigration Process</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {processSteps.map((step, index) => (
                    <div
                      key={step.title}
                      className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-2 border-[#F4F4F4] hover:border-[#BFA14A]/30"
                    >
                      <div className="absolute -top-4 -left-4 w-10 h-10 bg-gradient-to-br from-[#BFA14A] to-[#d4b560] rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                        {index + 1}
                      </div>
                      <div className="w-14 h-14 bg-gradient-to-br from-[#003366] to-[#002244] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                        <step.icon className="w-7 h-7 text-[#BFA14A]" />
                      </div>
                      <h4 className="text-lg font-bold text-[#003366] mb-3">{step.title}</h4>
                      <p className="text-[#777777] text-sm leading-relaxed">{step.description}</p>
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
                <h3 className="text-2xl font-bold text-[#003366] mb-8">Immigration Success Stories</h3>
                <div className="space-y-6">
                  {caseHighlights.map((highlight, index) => (
                    <div
                      key={highlight.title}
                      className="flex items-start gap-4 p-6 bg-[#F4F4F4]/50 rounded-xl hover:bg-[#BFA14A]/5 transition-all duration-300"
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-[#BFA14A] to-[#d4b560] rounded-full flex items-center justify-center flex-shrink-0">
                        <highlight.icon className="w-6 h-6 text-white" />
                      </div>
                      <div>
                        <h4 className="font-bold text-[#003366] mb-2">{highlight.title}</h4>
                        <p className="text-[#777777] text-sm leading-relaxed">{highlight.description}</p>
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
                  <h3 className="text-2xl font-bold mb-4">Start Your Immigration Journey</h3>
                  <p className="text-white/90 mb-8 leading-relaxed">
                    Get expert guidance on work permits, visas, and citizenship applications.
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
                      to="/practice-areas/employment-labour"
                      className="flex items-center justify-between p-4 bg-[#F4F4F4] hover:bg-[#BFA14A]/10 rounded-xl transition-all duration-300 group"
                    >
                      <span className="text-[#003366] font-medium">Employment Law</span>
                      <ArrowRight className="w-5 h-5 text-[#BFA14A] group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <Link
                      to="/practice-areas/litigation"
                      className="flex items-center justify-between p-4 bg-[#F4F4F4] hover:bg-[#BFA14A]/10 rounded-xl transition-all duration-300 group"
                    >
                      <span className="text-[#003366] font-medium">Litigation</span>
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

      <PracticeAreaNavigation currentId="immigration" />
    </div>
  );
}
