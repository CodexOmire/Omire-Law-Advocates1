import { Heart, CheckCircle, ArrowRight, Award, Users, Target, Shield, UserPlus, Home, Scale } from 'lucide-react';
import { Link } from 'react-router-dom';
import SEOHead from '../../components/SEOHead';
import PracticeAreaNavigation from '../../components/PracticeAreaNavigation';
import { useTypewriter } from '../../hooks/useTypewriter';

export default function FamilyLaw() {
  const title1 = useTypewriter({ text: 'Protecting', speed: 100, delay: 300 });
  const title2 = useTypewriter({ text: 'What Matters', speed: 100, delay: 1300 });
  const title3 = useTypewriter({ text: 'Most', speed: 100, delay: 2400 });
  const services = [
    {
      title: 'Divorce & Separation',
      description: 'Contested and uncontested divorces, legal separation, and annulment proceedings'
    },
    {
      title: 'Child Custody & Access',
      description: 'Custody arrangements, visitation rights, and parental responsibility matters'
    },
    {
      title: 'Matrimonial Property',
      description: 'Division of marital assets and property settlement agreements'
    },
    {
      title: 'Child Maintenance',
      description: 'Child support calculations, enforcement, and modification applications'
    },
    {
      title: 'Adoption Services',
      description: 'Local and international adoption applications and legal procedures'
    },
    {
      title: 'Guardianship Matters',
      description: 'Legal guardianship applications and parental rights protection'
    },
    {
      title: 'Domestic Violence',
      description: 'Protection orders and legal representation in domestic violence cases'
    },
    {
      title: 'Family Mediation',
      description: 'Alternative dispute resolution for family conflicts and agreements'
    },
  ];

  const approach = [
    {
      icon: Heart,
      title: 'Compassionate Support',
      description: 'Understanding and empathy throughout emotionally challenging legal processes'
    },
    {
      icon: Shield,
      title: 'Protecting Rights',
      description: 'Vigorous advocacy for your rights and the best interests of your children'
    },
    {
      icon: Scale,
      title: 'Fair Resolutions',
      description: 'Seeking equitable outcomes through negotiation or court proceedings'
    },
    {
      icon: Users,
      title: 'Family-Focused',
      description: 'Prioritizing solutions that preserve family relationships where possible'
    }
  ];

  const whyChooseUs = [
    {
      icon: Target,
      title: 'Expertise & Experience',
      description: 'Decades of experience handling complex family law matters'
    },
    {
      icon: Heart,
      title: 'Sensitive Approach',
      description: 'Compassionate handling of delicate family situations'
    },
    {
      icon: Shield,
      title: 'Child-Centered',
      description: 'Always prioritizing the best interests of children involved'
    }
  ];

  const successStories = [
    {
      icon: Award,
      title: 'Successful Custody Cases',
      description: 'Secured favorable custody arrangements for over 200 parents'
    },
    {
      icon: Home,
      title: 'Property Settlements',
      description: 'Achieved equitable matrimonial property divisions worth millions'
    },
    {
      icon: UserPlus,
      title: 'Adoption Success',
      description: 'Successfully completed 50+ adoption applications for loving families'
    }
  ];

  return (
    <div className="pt-20">
      <SEOHead
        title="Family Lawyer Nairobi, Kenya | Divorce & Child Custody"
        description="Compassionate family & matrimonial lawyers in Nairobi, Kenya. Divorce, child custody, adoption, matrimonial property & domestic violence protection orders. Call +254 719 208 803."
        keywords="family lawyer Kenya, divorce lawyer Nairobi, child custody Kenya, adoption lawyer Kenya, matrimonial property Kenya, domestic violence lawyer Kenya, separation agreement Kenya"
        canonicalUrl="https://omirelawadvocates.co.ke/practice-areas/family-law"
        structuredData={{
          "@context": "https://schema.org",
          "@type": "LegalService",
          "name": "Family & Matrimonial Law — Omire Law Advocates",
          "url": "https://omirelawadvocates.co.ke/practice-areas/family-law",
          "serviceType": "Family and Matrimonial Law",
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
          "description": "Compassionate family and matrimonial law services in Kenya including divorce, child custody, adoption, matrimonial property and domestic violence protection."
        }}
      />

      <section className="relative min-h-[90vh] overflow-hidden flex items-center">
        <div
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: 'url(https://images.pexels.com/photos/1648387/pexels-photo-1648387.jpeg?auto=compress&cs=tinysrgb&w=1920)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 1
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#003366]/70 via-[#003366]/60 to-[#234F1E]/50"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
        </div>

        <div className="absolute inset-0 z-0">
          {[...Array(25)].map((_, i) => (
            <Heart
              key={i}
              className="absolute text-[#BFA14A]/10"
              style={{
                width: `${10 + Math.random() * 30}px`,
                height: `${10 + Math.random() * 30}px`,
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animation: `float ${5 + Math.random() * 5}s ease-in-out infinite ${Math.random() * 3}s`,
                transform: `rotate(${Math.random() * 360}deg)`
              }}
            />
          ))}
        </div>

        <div className="absolute inset-0 z-0 opacity-30">
          <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-gradient-to-br from-[#BFA14A]/30 to-transparent rounded-full blur-3xl animate-[float_10s_ease-in-out_infinite]"></div>
          <div className="absolute bottom-1/3 right-1/4 w-[400px] h-[400px] bg-gradient-to-tl from-[#234F1E]/20 to-transparent rounded-full blur-3xl animate-[float_12s_ease-in-out_infinite_2s]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10 py-32">
          <div className="max-w-5xl">
            <div className="inline-flex items-center gap-4 px-8 py-4 bg-white/10 backdrop-blur-2xl rounded-full mb-10 border border-white/30 shadow-2xl animate-[bounceIn_1.2s_ease-out]">
              <div className="relative">
                <Heart className="w-7 h-7 text-[#BFA14A] animate-pulse" fill="currentColor" />
                <div className="absolute inset-0 bg-[#BFA14A]/50 blur-xl animate-pulse"></div>
              </div>
              <span className="text-white font-bold tracking-wider">FAMILY LAW</span>
            </div>

            <div className="mb-10">
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight mb-6">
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
                <span className="inline-block bg-gradient-to-r from-[#BFA14A] via-[#d4b560] to-[#BFA14A] bg-clip-text text-transparent bg-[length:200%_100%] animate-[shimmer_3s_linear_infinite] animate-[slideUp_0.8s_ease-out_0.6s_both]">
                  {title3.displayedText}
                  {!title3.isComplete && title2.isComplete && <span className="animate-pulse">|</span>}
                </span>
              </h1>
            </div>

            <div className="relative mb-12 animate-[fadeIn_1s_ease-out_0.8s_both]">
              <div className="absolute -left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-[#BFA14A] via-[#d4b560] to-transparent rounded-full"></div>
              <p className="text-2xl md:text-3xl text-white/90 font-light leading-relaxed pl-8 max-w-3xl">
                Compassionate legal guidance through life's most challenging family transitions with
                <span className="text-[#BFA14A] font-semibold"> dignity and respect</span>
              </p>
            </div>

            <div className="flex flex-wrap gap-6 mb-16 animate-[fadeIn_1s_ease-out_1s_both]">
              <Link
                to="/contact"
                className="group relative px-10 py-5 bg-gradient-to-r from-[#BFA14A] to-[#d4b560] text-white font-bold rounded-2xl overflow-hidden shadow-2xl transform hover:scale-105 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
                <span className="relative flex items-center gap-3">
                  <Heart className="w-5 h-5" fill="currentColor" />
                  Get Compassionate Support
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </span>
              </Link>

              <button className="px-10 py-5 bg-white/10 backdrop-blur-xl text-white font-bold rounded-2xl border-2 border-white/30 hover:bg-white/20 hover:border-[#BFA14A] transition-all duration-300 shadow-xl">
                Our Services
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 animate-[fadeIn_1s_ease-out_1.2s_both]">
              {[
                { icon: Users, label: 'Families Helped', value: '500+', color: 'from-[#BFA14A]' },
                { icon: Shield, label: 'Custody Cases Won', value: '200+', color: 'from-[#234F1E]' },
                { icon: Home, label: 'Property Settlements', value: 'KES 100M+', color: 'from-[#BFA14A]' }
              ].map((stat, i) => (
                <div
                  key={i}
                  className="group relative bg-white/5 backdrop-blur-2xl border border-white/10 rounded-2xl p-8 hover:bg-white/10 hover:border-[#BFA14A]/50 transition-all duration-500"
                  style={{
                    animation: `slideUp 0.8s ease-out ${1.4 + i * 0.1}s both`
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br ${stat.color}/0 to-transparent opacity-0 group-hover:opacity-20 transition-opacity rounded-2xl"></div>
                  <div className="relative">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#BFA14A]/20 to-transparent rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <stat.icon className="w-8 h-8 text-[#BFA14A]" />
                    </div>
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
                  Compassionate Family Law Services
                </h2>

                <div className="space-y-6 text-lg text-[#777777] leading-relaxed">
                  <p>
                    As experienced <strong className="text-[#003366]">family lawyers in Kenya</strong>, Omire Law Advocates understands the emotional challenges that family legal matters bring. We provide compassionate yet effective representation in divorce, child custody, adoption, and all aspects of family and matrimonial law in Kenya.
                  </p>

                  <p>
                    Our <strong className="text-[#003366]">divorce lawyers in Nairobi</strong> handle both contested and uncontested divorces under the Marriage Act 2014 with sensitivity and professionalism. We strive to achieve amicable resolutions that protect your interests while minimising conflict, especially when children are involved.
                  </p>

                  <p>
                    From child custody arrangements to matrimonial property division and adoption applications, we combine legal expertise with genuine care for our clients' wellbeing. Our goal is to help families navigate difficult transitions with dignity and respect.
                  </p>

                  <h3 className="text-2xl font-bold text-[#003366] mt-4">Divorce &amp; Separation Law in Kenya</h3>
                  <p>
                    Kenya's Marriage Act 2014 governs divorce proceedings and recognises various forms of marriage, including civil, customary, Christian, Hindu, and Islamic marriages. Our <strong className="text-[#003366]">divorce lawyers in Nairobi</strong> advise clients on the grounds for divorce, the divorce process, protection of financial interests, and negotiation of separation agreements. Where possible, we encourage mediation to achieve out-of-court settlements that reduce costs and emotional stress for all parties, especially children.
                  </p>

                  <h3 className="text-2xl font-bold text-[#003366] mt-4">Child Custody &amp; Maintenance</h3>
                  <p>
                    Children's best interests are paramount in all custody and access disputes under the Children Act 2022. Our <strong className="text-[#003366]">child custody lawyers in Kenya</strong> help parents reach practical parenting arrangements covering residence, visitation schedules, and decision-making authority. Where agreement cannot be reached, we represent clients in contested custody hearings before the Family Division of the High Court, always ensuring the child's welfare remains central to all proceedings.
                  </p>

                  <h3 className="text-2xl font-bold text-[#003366] mt-4">Matrimonial Property Division</h3>
                  <p>
                    The Matrimonial Property Act 2013 governs how property acquired during marriage is divided upon divorce or separation. Our <strong className="text-[#003366]">matrimonial property lawyers</strong> trace, value, and advocate for a fair division of the matrimonial home, businesses, investments, and other shared assets. We protect clients from hidden assets and ensure equitable settlements that reflect their true contribution to the marriage.
                  </p>

                  <h3 className="text-2xl font-bold text-[#003366] mt-4">Adoption &amp; Domestic Violence</h3>
                  <p>
                    Kenya's Children Act and the adoption regulations set out a strict process for local and international adoptions. Our <strong className="text-[#003366]">adoption lawyers</strong> guide prospective parents through home studies, court applications, and post-adoption reporting requirements. For clients facing domestic violence, we urgently obtain protection orders under the Protection Against Domestic Violence Act 2015 to ensure the safety of victims and their children. Contact our <strong className="text-[#003366]">family law firm in Nairobi</strong> today for a confidential consultation.
                  </p>
                </div>
              </div>

              <div className="bg-gradient-to-br from-[#F4F4F4] to-white rounded-3xl p-10 border-2 border-[#BFA14A]/10 shadow-lg">
                <h3 className="text-2xl font-bold text-[#003366] mb-8 flex items-center gap-3">
                  <CheckCircle className="w-7 h-7 text-[#BFA14A]" />
                  Our Family Law Services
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
                <h3 className="text-2xl font-bold text-[#003366] mb-8 text-center">Our Approach to Family Law</h3>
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
                <h3 className="text-2xl font-bold text-[#003366] mb-8">Family Law Success Stories</h3>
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
                  <h3 className="text-2xl font-bold mb-4">Get Family Law Support</h3>
                  <p className="text-white/90 mb-8 leading-relaxed">
                    Speak with a compassionate family lawyer about your situation.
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

      <PracticeAreaNavigation currentId="family-law" />
    </div>
  );
}
