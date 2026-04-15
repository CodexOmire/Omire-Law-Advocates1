import { Briefcase, CheckCircle, ArrowRight, Award, Users, Target, Shield, FileCheck, Scale, TrendingUp, Building2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEOHead from '../../components/SEOHead';
import PracticeAreaNavigation from '../../components/PracticeAreaNavigation';
import { useTypewriter } from '../../hooks/useTypewriter';

export default function EmploymentLabour() {
  const title1 = useTypewriter({ text: 'Your Rights.', speed: 100, delay: 300 });
  const title2 = useTypewriter({ text: 'Our Fight.', speed: 100, delay: 1400 });
  const title3 = useTypewriter({ text: 'Your Victory.', speed: 100, delay: 2400 });
  const services = [
    {
      title: 'Employment Contracts',
      description: 'Drafting and reviewing employment agreements, contracts, and service agreements'
    },
    {
      title: 'Unfair Termination',
      description: 'Representation in wrongful dismissal and unfair termination claims'
    },
    {
      title: 'Redundancy & Retrenchment',
      description: 'Advisory on redundancy procedures and severance package negotiations'
    },
    {
      title: 'Workplace Disputes',
      description: 'Resolution of employee-employer conflicts and grievances'
    },
    {
      title: 'Discrimination Cases',
      description: 'Legal action against workplace discrimination and harassment'
    },
    {
      title: 'Labour Relations',
      description: 'Trade union matters, collective bargaining, and industrial actions'
    },
    {
      title: 'Employment Tribunal',
      description: 'Representation before the Employment and Labour Relations Court'
    },
    {
      title: 'HR Compliance',
      description: 'Advisory on employment law compliance and HR policy development'
    },
  ];

  const approach = [
    {
      icon: Shield,
      title: 'Rights Protection',
      description: 'Vigorous defense of employee rights and employer interests'
    },
    {
      icon: FileCheck,
      title: 'Compliance Focus',
      description: 'Ensuring adherence to Kenyan employment laws and regulations'
    },
    {
      icon: Scale,
      title: 'Fair Negotiations',
      description: 'Strategic negotiations for favorable settlements and agreements'
    },
    {
      icon: TrendingUp,
      title: 'Proactive Solutions',
      description: 'Preventive strategies to avoid employment disputes'
    }
  ];

  const whyChooseUs = [
    {
      icon: Target,
      title: 'Dual Expertise',
      description: 'Representing both employees and employers with equal effectiveness'
    },
    {
      icon: Users,
      title: 'Proven Experience',
      description: 'Decades of success in employment and labour law matters'
    },
    {
      icon: Shield,
      title: 'Strategic Approach',
      description: 'Combining legal expertise with practical business understanding'
    }
  ];

  const successStories = [
    {
      icon: Award,
      title: 'Tribunal Victories',
      description: 'Won over 150 cases before the Employment and Labour Relations Court'
    },
    {
      icon: TrendingUp,
      title: 'Settlement Success',
      description: 'Negotiated favorable settlements worth over KES 200 million'
    },
    {
      icon: Shield,
      title: 'Corporate Compliance',
      description: 'Helped 50+ companies achieve full employment law compliance'
    }
  ];

  return (
    <div className="pt-20">
      <SEOHead
        title="Employment Lawyer Kenya | Unfair Dismissal & Labour Law"
        description="Expert employment & labour lawyers in Nairobi, Kenya. Unfair dismissal, employment contracts, workplace disputes, redundancy & ELRC representation. Call +254 719 208 803."
        keywords="employment lawyer Kenya, labour law attorney Nairobi, unfair dismissal Kenya, employment tribunal Kenya, workplace disputes Kenya, redundancy lawyer Kenya, ELRC lawyer Kenya"
        canonicalUrl="https://omirelawadvocates.co.ke/practice-areas/employment-labour"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "LegalService",
          "name": "Employment & Labour Law — Omire Law Advocates",
          "url": "https://omirelawadvocates.co.ke/practice-areas/employment-labour",
          "serviceType": "Employment and Labour Law",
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
          "description": "Expert employment and labour law services in Kenya including unfair dismissal claims, employment contracts, workplace disputes and ELRC representation."
        }}
      />

      <section className="relative min-h-[90vh] overflow-hidden flex items-center bg-gradient-to-br from-[#002244] via-[#003366] to-[#001a33]">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/3184360/pexels-photo-3184360.jpeg?auto=compress&cs=tinysrgb&w=1920)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 1
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#003366]/70 via-[#003366]/60 to-[#001a33]/70"></div>
        </div>

        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[linear-gradient(30deg,transparent_40%,rgba(191,161,74,0.1)_50%,transparent_60%)] bg-[length:200%_200%] animate-[slide_15s_linear_infinite]"></div>
        </div>

        <div className="absolute inset-0 z-0">
          {[...Array(40)].map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                background: `linear-gradient(${Math.random() * 360}deg, rgba(191,161,74,0.3), transparent)`,
                animation: `twinkle ${2 + Math.random() * 4}s ease-in-out infinite ${Math.random() * 3}s`,
                borderRadius: '50%'
              }}
            />
          ))}
        </div>

        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-gradient-to-br from-[#BFA14A]/20 via-[#BFA14A]/10 to-transparent rounded-full blur-3xl animate-[float_14s_ease-in-out_infinite]"></div>
        <div className="absolute bottom-1/4 left-1/4 w-[600px] h-[600px] bg-gradient-to-tl from-[#003366]/40 to-transparent rounded-full blur-3xl animate-[float_18s_ease-in-out_infinite_3s]"></div>

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 py-32">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8 mb-12">
              <div className="flex-1">
                <div className="inline-flex items-center gap-4 px-8 py-4 bg-gradient-to-r from-white/10 to-transparent backdrop-blur-2xl rounded-full mb-10 border border-white/20 shadow-2xl animate-[slideRight_1s_ease-out]">
                  <Briefcase className="w-7 h-7 text-[#BFA14A]" />
                  <span className="text-white font-bold tracking-wider">EMPLOYMENT LAW</span>
                </div>

                <div className="mb-8">
                  <h1 className="text-6xl md:text-7xl lg:text-8xl font-black text-white leading-none mb-4">
                    <span className="inline-block animate-[slideUp_0.8s_ease-out_0.2s_both]">
                      {title1.displayedText}
                      {!title1.isComplete && <span className="animate-pulse">|</span>}
                    </span>
                  </h1>
                  <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-none mb-4">
                    <span className="inline-block animate-[slideUp_0.8s_ease-out_0.4s_both]">
                      {title2.displayedText}
                      {!title2.isComplete && title1.isComplete && <span className="animate-pulse">|</span>}
                    </span>
                  </h1>
                  <h1 className="text-6xl md:text-7xl lg:text-8xl font-black leading-none">
                    <span className="inline-block bg-gradient-to-r from-[#BFA14A] via-white to-[#BFA14A] bg-clip-text text-transparent bg-[length:200%_100%] animate-[shimmer_3s_linear_infinite] animate-[slideUp_0.8s_ease-out_0.6s_both]">
                      {title3.displayedText}
                      {!title3.isComplete && title2.isComplete && <span className="animate-pulse">|</span>}
                    </span>
                  </h1>
                </div>

                <p className="text-xl md:text-2xl text-white/80 font-light leading-relaxed max-w-2xl mb-10 animate-[fadeIn_1s_ease-out_0.8s_both]">
                  Defending employee rights and guiding employers through Kenya's
                  <span className="text-[#BFA14A] font-semibold"> complex employment regulations</span>
                </p>

                <div className="flex flex-wrap gap-6 animate-[fadeIn_1s_ease-out_1s_both]">
                  <Link
                    to="/contact"
                    className="group relative px-10 py-5 bg-[#BFA14A] text-white font-bold rounded-xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-300"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                    <span className="relative flex items-center gap-3">
                      <Shield className="w-6 h-6" />
                      Protect Your Rights
                      <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                    </span>
                  </Link>

                  <button className="px-10 py-5 bg-white/5 backdrop-blur-xl text-white font-bold rounded-xl border-2 border-white/20 hover:bg-white/10 hover:border-[#BFA14A]/50 transition-all duration-300 shadow-xl">
                    Learn More
                  </button>
                </div>
              </div>

              <div className="hidden md:block animate-[fadeIn_1s_ease-out_1s_both]">
                <div className="relative w-80 h-80">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#BFA14A]/20 to-transparent blur-3xl"></div>
                  <div className="relative w-full h-full rounded-full border-4 border-[#BFA14A]/30 flex items-center justify-center">
                    <div className="absolute inset-8 rounded-full border-2 border-[#BFA14A]/20 animate-[ripple_3s_ease-out_infinite]"></div>
                    <div className="absolute inset-8 rounded-full border-2 border-[#BFA14A]/20 animate-[ripple_3s_ease-out_infinite_1.5s]"></div>
                    <Scale className="w-32 h-32 text-[#BFA14A] animate-[floatY_4s_ease-in-out_infinite]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 animate-[fadeIn_1s_ease-out_1.2s_both]">
              {[
                { label: 'Tribunal Victories', value: '150+', icon: Award },
                { label: 'Settlements', value: 'KES 200M+', icon: TrendingUp },
                { label: 'Companies Served', value: '50+', icon: Building2 },
                { label: 'Success Rate', value: '98%', icon: Target }
              ].map((stat, i) => (
                <div
                  key={i}
                  className="group relative bg-gradient-to-br from-white/5 to-white/0 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-[#BFA14A]/50 hover:from-white/10 transition-all duration-500"
                  style={{
                    animation: `bounceIn 0.6s ease-out ${1.3 + i * 0.1}s both`
                  }}
                >
                  <div className="absolute top-3 right-3 opacity-20 group-hover:opacity-40 transition-opacity">
                    <stat.icon className="w-8 h-8 text-[#BFA14A]" />
                  </div>
                  <div className="relative">
                    <div className="text-4xl font-black text-white mb-2">{stat.value}</div>
                    <div className="text-white/70 text-sm font-medium">{stat.label}</div>
                  </div>
                </div>
              ))}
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
                  Expert Employment & Labour Law Services
                </h2>

                <div className="space-y-6 text-lg text-[#777777] leading-relaxed">
                  <p>
                    As leading <strong className="text-[#003366]">employment lawyers in Kenya</strong>, Omire Law Advocates provides comprehensive legal services for both employees and employers. We navigate the complexities of Kenya's Employment Act 2007, the Labour Relations Act 2007, and the Work Injury Benefits Act with precision and expertise.
                  </p>

                  <p>
                    Our <strong className="text-[#003366]">labour law attorneys in Nairobi</strong> have extensive experience representing clients before the Employment and Labour Relations Court (ELRC), wrongful dismissal cases, redundancy matters, and workplace disputes. We understand that employment issues affect livelihoods and business operations, requiring swift and effective resolution.
                  </p>

                  <p>
                    Whether you're an employee facing unfair treatment or an employer seeking compliance advisory, our employment law team delivers strategic representation that protects your rights and interests while achieving practical solutions.
                  </p>

                  <h3 className="text-2xl font-bold text-[#003366] mt-4">Unfair Dismissal &amp; Wrongful Termination</h3>
                  <p>
                    Kenya's Employment Act entitles employees to fair treatment and due process before termination. If you have been dismissed without notice, without a fair hearing, or without valid reason, you may have a claim for unfair termination. Our <strong className="text-[#003366]">unfair dismissal lawyers in Nairobi</strong> file claims before the ELRC, pursue reinstatement or compensation, and represent clients at all stages of the tribunal process. We have successfully recovered compensation for hundreds of wrongfully dismissed employees across Kenya.
                  </p>

                  <h3 className="text-2xl font-bold text-[#003366] mt-4">Employment Contracts &amp; Workplace Policies</h3>
                  <p>
                    A carefully drafted employment contract is essential for both employers and employees. Our <strong className="text-[#003366]">employment contract lawyers</strong> draft and review employment agreements, executive service contracts, confidentiality agreements, and restrictive covenants. For employers, we develop HR policies, staff handbooks, and disciplinary procedures that comply with Kenya's labour laws and reduce the risk of employee claims.
                  </p>

                  <h3 className="text-2xl font-bold text-[#003366] mt-4">Redundancy &amp; Retrenchment</h3>
                  <p>
                    Redundancy processes in Kenya are strictly regulated under the Employment Act. Failure to follow the correct procedure — including consultation with employees, notification to the Cabinet Secretary for Labour, and payment of the legally required redundancy package — exposes employers to significant liability. Our <strong className="text-[#003366]">redundancy lawyers</strong> guide employers through compliant restructuring and defend employees whose redundancy was handled improperly.
                  </p>

                  <h3 className="text-2xl font-bold text-[#003366] mt-4">Workplace Discrimination &amp; Harassment</h3>
                  <p>
                    Kenya's Employment Act and the Constitution prohibit workplace discrimination on grounds including gender, race, religion, disability, and HIV status. Our <strong className="text-[#003366]">employment discrimination lawyers</strong> represent victims of workplace discrimination and harassment, filing complaints with the relevant regulatory authorities and pursuing claims before the ELRC. Contact Omire Law Advocates today for expert <strong className="text-[#003366]">employment law advice in Kenya</strong>.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#F4F4F4] to-white rounded-3xl p-10 border-2 border-[#BFA14A]/10 shadow-lg">
                <h3 className="text-2xl font-bold text-[#003366] mb-8 flex items-center gap-3">
                  <CheckCircle className="w-7 h-7 text-[#BFA14A]" />
                  Our Employment & Labour Services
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
                <h3 className="text-2xl font-bold text-[#003366] mb-8 text-center">Our Employment Law Approach</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  {approach.map((item, index) => (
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
                <h3 className="text-2xl font-bold text-[#003366] mb-8">Employment Law Achievements</h3>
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
                  <h3 className="text-2xl font-bold mb-4">Protect Your Employment Rights</h3>
                  <p className="text-white/90 mb-8 leading-relaxed">
                    Get expert legal advice on your employment matter today.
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
                      to="/practice-areas/litigation"
                      className="flex items-center justify-between p-4 bg-[#F4F4F4] hover:bg-[#BFA14A]/10 rounded-xl transition-all duration-300 group"
                    >
                      <span className="text-[#003366] font-medium">Litigation</span>
                      <ArrowRight className="w-5 h-5 text-[#BFA14A] group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <Link
                      to="/practice-areas/corporate-commercial"
                      className="flex items-center justify-between p-4 bg-[#F4F4F4] hover:bg-[#BFA14A]/10 rounded-xl transition-all duration-300 group"
                    >
                      <span className="text-[#003366] font-medium">Corporate Law</span>
                      <ArrowRight className="w-5 h-5 text-[#BFA14A] group-hover:translate-x-1 transition-transform" />
                    </Link>
                    <Link
                      to="/practice-areas/immigration"
                      className="flex items-center justify-between p-4 bg-[#F4F4F4] hover:bg-[#BFA14A]/10 rounded-xl transition-all duration-300 group"
                    >
                      <span className="text-[#003366] font-medium">Immigration Law</span>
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

      <PracticeAreaNavigation currentId="employment-labour" />
    </div>
  );
}
