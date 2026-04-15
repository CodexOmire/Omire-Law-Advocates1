import { Scale, CheckCircle, ArrowRight, Award, Users, Target, Gavel, Shield, FileText, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEOHead from '../../components/SEOHead';
import PracticeAreaNavigation from '../../components/PracticeAreaNavigation';
import { useTypewriter } from '../../hooks/useTypewriter';

export default function Litigation() {
  const title1 = useTypewriter({ text: 'Winning', speed: 100, delay: 300 });
  const title2 = useTypewriter({ text: 'Complex', speed: 100, delay: 1100 });
  const title3 = useTypewriter({ text: 'Disputes', speed: 100, delay: 1900 });
  const services = [
    {
      title: 'Civil Litigation',
      description: 'Breach of contract, tort claims, debt recovery, and civil disputes'
    },
    {
      title: 'Commercial Disputes',
      description: 'Business disputes, partnership conflicts, and shareholder disagreements'
    },
    {
      title: 'Constitutional Law',
      description: 'Constitutional petitions, judicial review, and human rights cases'
    },
    {
      title: 'Criminal Defense',
      description: 'Representation in criminal proceedings and appeals'
    },
    {
      title: 'Land & Property Disputes',
      description: 'Boundary disputes, title conflicts, and land succession matters'
    },
    {
      title: 'Employment Disputes',
      description: 'Unfair termination, workplace discrimination, and labour tribunal matters'
    },
    {
      title: 'Arbitration',
      description: 'Commercial arbitration and enforcement of arbitral awards'
    },
    {
      title: 'Mediation Services',
      description: 'Alternative dispute resolution and settlement negotiations'
    },
  ];

  const litigationApproach = [
    {
      icon: FileText,
      title: 'Strategic Planning',
      description: 'Comprehensive case analysis and development of winning litigation strategies'
    },
    {
      icon: Shield,
      title: 'Vigorous Representation',
      description: 'Aggressive advocacy and protection of your interests in court'
    },
    {
      icon: Gavel,
      title: 'Court Expertise',
      description: 'Skilled representation across all levels of Kenyan courts and tribunals'
    },
    {
      icon: TrendingUp,
      title: 'Results-Driven',
      description: 'Focus on achieving favorable outcomes through litigation or settlement'
    }
  ];

  const whyChooseUs = [
    {
      icon: Target,
      title: 'Proven Success',
      description: 'Consistently winning complex cases across multiple practice areas'
    },
    {
      icon: Users,
      title: 'Experienced Litigators',
      description: 'Senior advocates with decades of courtroom experience'
    },
    {
      icon: Scale,
      title: 'Strategic Approach',
      description: 'Combining legal expertise with business acumen for optimal results'
    }
  ];

  const caseHighlights = [
    {
      icon: Award,
      title: 'Landmark Constitutional Cases',
      description: 'Successfully argued precedent-setting constitutional matters before the High Court'
    },
    {
      icon: TrendingUp,
      title: 'Commercial Victories',
      description: 'Secured over KES 1 billion in favorable judgments for corporate clients'
    },
    {
      icon: Shield,
      title: 'Criminal Defense Success',
      description: '98% success rate in criminal defense and acquittals'
    }
  ];

  return (
    <div className="pt-20">
      <SEOHead
        title="Litigation Lawyers Nairobi | Dispute Resolution Kenya"
        description="Expert litigation & dispute resolution lawyers in Nairobi, Kenya. Civil, commercial & constitutional litigation, arbitration, debt recovery & mediation. Call +254 719 208 803."
        keywords="litigation lawyer Kenya, dispute resolution Kenya, commercial litigation Nairobi, civil litigation Kenya, arbitration lawyer Kenya, debt recovery lawyer Kenya, constitutional lawyer Kenya"
        canonicalUrl="https://omirelawadvocates.co.ke/practice-areas/litigation"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "LegalService",
          "name": "Litigation & Dispute Resolution — Omire Law Advocates",
          "url": "https://omirelawadvocates.co.ke/practice-areas/litigation",
          "serviceType": "Litigation and Dispute Resolution",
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
          "description": "Expert litigation and dispute resolution lawyers in Kenya handling civil litigation, commercial disputes, arbitration, mediation and constitutional cases."
        }}
      />

      <section className="relative min-h-[90vh] overflow-hidden flex items-center bg-gradient-to-br from-[#001a33] via-[#003366] to-[#002244]">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(/Ola%20litigation%203.jpeg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 1
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#003366]/60 via-[#003366]/50 to-[#002244]/60"></div>
        </div>

        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(191,161,74,0.05)_50%,transparent_75%)] bg-[length:60px_60px] animate-[slide_20s_linear_infinite]"></div>
        </div>

        <div className="absolute top-0 left-0 w-full h-full z-0">
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute w-px bg-gradient-to-b from-transparent via-[#BFA14A]/20 to-transparent"
              style={{
                height: `${100 + Math.random() * 200}px`,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `fadeIn ${2 + Math.random() * 3}s ease-in-out infinite ${Math.random() * 2}s`,
                transform: `rotate(${Math.random() * 360}deg)`
              }}
            />
          ))}
        </div>

        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border-2 border-[#BFA14A]/10 rounded-full animate-[ripple_4s_ease-out_infinite]"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border-2 border-[#BFA14A]/10 rounded-full animate-[ripple_4s_ease-out_infinite_2s]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 py-32">
          <div className="max-w-6xl mx-auto text-center">
            <div className="inline-flex items-center gap-4 px-10 py-5 bg-gradient-to-r from-[#BFA14A]/20 via-[#BFA14A]/10 to-transparent backdrop-blur-2xl rounded-full mb-12 border-2 border-[#BFA14A]/30 shadow-2xl animate-[slideDown_1s_ease-out]">
              <Gavel className="w-8 h-8 text-[#BFA14A] animate-[floatY_3s_ease-in-out_infinite]" />
              <span className="text-white font-bold tracking-[0.3em] text-lg">LITIGATION</span>
            </div>

            <div className="mb-8 relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-[#BFA14A]/0 via-[#BFA14A]/20 to-[#BFA14A]/0 blur-2xl"></div>
              <h1 className="relative text-7xl md:text-8xl lg:text-9xl font-black text-white leading-none mb-6">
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
                <span className="inline-block bg-gradient-to-r from-[#BFA14A] via-white to-[#BFA14A] bg-clip-text text-transparent bg-[length:200%_100%] animate-[shimmer_3s_linear_infinite] animate-[slideUp_0.8s_ease-out_0.6s_both]">
                  {title3.displayedText}
                  {!title3.isComplete && title2.isComplete && <span className="animate-pulse">|</span>}
                </span>
              </h1>
            </div>

            <div className="relative mb-12 animate-[fadeIn_1s_ease-out_0.8s_both]">
              <div className="flex items-center justify-center gap-8 mb-8">
                <div className="h-px w-32 bg-gradient-to-r from-transparent to-[#BFA14A]"></div>
                <Scale className="w-12 h-12 text-[#BFA14A] animate-[floatY_4s_ease-in-out_infinite]" />
                <div className="h-px w-32 bg-gradient-to-l from-transparent to-[#BFA14A]"></div>
              </div>
              <p className="text-2xl md:text-3xl text-white/90 font-light max-w-4xl mx-auto leading-relaxed">
                Strategic litigation and aggressive advocacy across all levels of
                <span className="text-[#BFA14A] font-bold"> Kenyan courts and tribunals</span>
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-6 mb-16 animate-[fadeIn_1s_ease-out_1s_both]">
              <Link
                to="/contact"
                className="group relative px-12 py-6 bg-[#BFA14A] text-white font-bold text-lg rounded-xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
                <span className="relative flex items-center gap-3">
                  <Shield className="w-6 h-6" />
                  Protect Your Rights
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </span>
              </Link>

              <button className="px-12 py-6 bg-white/5 backdrop-blur-xl text-white font-bold text-lg rounded-xl border-2 border-white/20 hover:bg-white/10 hover:border-[#BFA14A]/50 transition-all duration-300 shadow-xl">
                View Case Successes
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto animate-[fadeIn_1s_ease-out_1.2s_both]">
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-[#BFA14A]/20 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-[#BFA14A]/50 transition-all duration-300">
                  <div className="text-5xl font-black text-[#BFA14A] mb-2">150+</div>
                  <div className="text-white/70 text-sm font-medium">Cases Won</div>
                </div>
              </div>
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-[#BFA14A]/20 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-[#BFA14A]/50 transition-all duration-300">
                  <div className="text-5xl font-black text-[#BFA14A] mb-2">KES 1B+</div>
                  <div className="text-white/70 text-sm font-medium">Favorable Judgments</div>
                </div>
              </div>
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-[#BFA14A]/20 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-[#BFA14A]/50 transition-all duration-300">
                  <div className="text-5xl font-black text-[#BFA14A] mb-2">98%</div>
                  <div className="text-white/70 text-sm font-medium">Success Rate</div>
                </div>
              </div>
              <div className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-[#BFA14A]/20 to-transparent rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="relative bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-[#BFA14A]/50 transition-all duration-300">
                  <div className="text-5xl font-black text-[#BFA14A] mb-2">20+</div>
                  <div className="text-white/70 text-sm font-medium">Years Experience</div>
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
                  Expert Litigation Services
                </h2>

                <div className="space-y-6 text-lg text-[#777777] leading-relaxed">
                  <p>
                    As leading <strong className="text-[#003366]">litigation lawyers in Kenya</strong>, Omire Law Advocates provides aggressive and strategic representation in complex legal disputes. Our experienced advocates have a proven track record of success in civil, commercial, constitutional, and criminal matters across all levels of Kenya's judicial system.
                  </p>

                  <p>
                    Our <strong className="text-[#003366]">dispute resolution services in Nairobi</strong> combine courtroom expertise with alternative dispute resolution methods. Whether through litigation, arbitration, or mediation, we focus on achieving favourable outcomes while protecting your interests and reputation.
                  </p>

                  <p>
                    From High Court trials to Court of Appeal matters, our litigation team brings strategic thinking and relentless advocacy to every case. We represent individuals, businesses, and institutions across Kenya's judicial system.
                  </p>

                  <h3 className="text-2xl font-bold text-[#003366] mt-4">Civil &amp; Commercial Litigation in Kenya</h3>
                  <p>
                    Kenya's court system — spanning Magistrate Courts, the High Court, and the Court of Appeal — presents both opportunities and challenges for litigants. Our <strong className="text-[#003366]">civil litigation lawyers in Nairobi</strong> manage the full spectrum of commercial and civil disputes including breach of contract, debt recovery, shareholder disputes, tortious claims, and professional negligence matters. We prepare robust pleadings, conduct evidence-gathering, cross-examine witnesses, and present compelling legal arguments to protect your position.
                  </p>

                  <h3 className="text-2xl font-bold text-[#003366] mt-4">Debt Recovery &amp; Enforcement</h3>
                  <p>
                    Outstanding debts can cripple businesses. Our <strong className="text-[#003366]">debt recovery lawyers</strong> pursue unpaid debts through demand letters, statutory notices, court proceedings, and enforcement of judgments including attachment of property and garnishee orders. We act for banks, microfinance institutions, contractors, and individual creditors across Kenya.
                  </p>

                  <h3 className="text-2xl font-bold text-[#003366] mt-4">Arbitration &amp; Alternative Dispute Resolution</h3>
                  <p>
                    For many commercial disputes, arbitration or mediation offers a faster, more private, and cost-effective alternative to court litigation. Our <strong className="text-[#003366]">arbitration lawyers in Kenya</strong> represent parties in domestic and international arbitration proceedings conducted under the Nairobi Centre for International Arbitration (NCIA) rules, ICC rules, and UNCITRAL rules. We also enforce foreign arbitral awards in Kenya under the New York Convention.
                  </p>

                  <h3 className="text-2xl font-bold text-[#003366] mt-4">Constitutional Law &amp; Judicial Review</h3>
                  <p>
                    When government bodies or public authorities act unlawfully, unconstitutionally, or exceed their powers, judicial review provides an important remedy. Our <strong className="text-[#003366]">constitutional lawyers</strong> file petitions before the High Court's Constitutional and Human Rights Division, challenging unlawful government action, protecting fundamental rights, and enforcing constitutional provisions. Contact us today for expert <strong className="text-[#003366]">litigation representation in Kenya</strong>.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#F4F4F4] to-white rounded-3xl p-10 border-2 border-[#BFA14A]/10 shadow-lg">
                <h3 className="text-2xl font-bold text-[#003366] mb-8 flex items-center gap-3">
                  <CheckCircle className="w-7 h-7 text-[#BFA14A]" />
                  Our Litigation Services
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
                <h3 className="text-2xl font-bold text-[#003366] mb-8 text-center">Our Litigation Approach</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {litigationApproach.map((item, index) => (
                    <div
                      key={item.title}
                      className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border-2 border-[#F4F4F4] hover:border-[#BFA14A]/30"
                    >
                      <div className="absolute -top-4 -left-4 w-10 h-10 bg-gradient-to-br from-[#BFA14A] to-[#d4b560] rounded-full flex items-center justify-center text-white font-bold text-lg shadow-lg">
                        {index + 1}
                      </div>
                      <div className="w-14 h-14 bg-gradient-to-br from-[#003366] to-[#002244] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300">
                        <item.icon className="w-7 h-7 text-[#BFA14A]" />
                      </div>
                      <h4 className="text-lg font-bold text-[#003366] mb-3">{item.title}</h4>
                      <p className="text-[#777777] text-sm leading-relaxed">{item.description}</p>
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
                <h3 className="text-2xl font-bold text-[#003366] mb-8">Notable Case Achievements</h3>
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
                  <h3 className="text-2xl font-bold mb-4">Protect Your Rights in Court</h3>
                  <p className="text-white/90 mb-8 leading-relaxed">
                    Get strategic legal representation for your dispute or litigation matter.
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
                    Meet Our Advocates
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
                      to="/practice-areas/real-estate"
                      className="flex items-center justify-between p-4 bg-[#F4F4F4] hover:bg-[#BFA14A]/10 rounded-xl transition-all duration-300 group"
                    >
                      <span className="text-[#003366] font-medium">Real Estate Law</span>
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

      <PracticeAreaNavigation currentId="litigation" />
    </div>
  );
}
