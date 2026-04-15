import { Shield, Target, Lightbulb, Users, TrendingUp, Scale, Award, Globe, Heart } from 'lucide-react';
import SEOHead from '../components/SEOHead';
import Certifications from '../components/Certifications';

export default function About() {
  const values = [
    {
      icon: Shield,
      title: 'Integrity',
      description: 'We uphold the highest ethical standards in all our professional engagements.'
    },
    {
      icon: Target,
      title: 'Excellence',
      description: 'We strive for superior results through meticulous attention to detail and expertise.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'We embrace creative legal solutions to address complex challenges.'
    },
    {
      icon: Users,
      title: 'Client Focus',
      description: 'Your success is our priority. We deliver personalized, results-driven service.'
    },
    {
      icon: TrendingUp,
      title: 'Impact',
      description: 'We create lasting positive change for our clients and the broader community.'
    },
  ];

  const stats = [
    { icon: Award, number: '10+', label: 'Years of Excellence' },
    { icon: Users, number: '300+', label: 'Clients Served' },
    { icon: Scale, number: '300+', label: 'Cases Won' },
    { icon: Globe, number: '25+', label: 'Corporate Partners' },
  ];

  return (
    <div className="pt-20">
      <SEOHead
        title="About Us - Leading Law Firm in Kenya"
        description="Omire Law Advocates, established in 2019, is a premier law firm in Kenya offering expert legal services. With over 10 years of excellence, we serve clients across Nairobi, Mombasa, and Kisumu."
        keywords="about Omire Law Advocates, Kenya law firm, Nairobi lawyers, legal services Kenya, corporate lawyer Kenya, established law firm"
        canonicalUrl="https://omirelawadvocates.co.ke/about"
      />

      <section
        className="relative min-h-screen flex items-center overflow-hidden"
        style={{
          backgroundImage: 'url(https://images.pexels.com/photos/8112199/pexels-photo-8112199.jpeg?auto=compress&cs=tinysrgb&w=1920)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#003366]/92 via-[#002b4d]/88 to-[#001a33]/94"></div>

        <div className="absolute inset-0 opacity-15">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#0066cc] rounded-full filter blur-3xl animate-blob"></div>
          <div className="absolute top-1/2 right-1/4 w-96 h-96 bg-[#4dd0e1] rounded-full filter blur-3xl animate-blob animation-delay-2000"></div>
          <div className="absolute bottom-1/4 left-1/2 w-96 h-96 bg-[#1e88e5] rounded-full filter blur-3xl animate-blob animation-delay-4000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 py-32 relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-[#BFA14A]/30 backdrop-blur-sm rounded-full mb-8 border border-[#BFA14A]/50 shadow-lg">
              <Heart className="w-5 h-5 text-[#BFA14A] drop-shadow-md" />
              <span className="text-[#BFA14A] text-sm font-bold tracking-wide drop-shadow-md">Our Story</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 leading-tight drop-shadow-2xl">
              <span className="text-white">Based in </span><span className="text-[#BFA14A] drop-shadow-[0_2px_10px_rgba(191,161,74,0.5)]">Nairobi</span><span className="text-white">,</span><br />
              <span className="text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">Serving Kenya & Beyond</span>
            </h1>

            <p className="text-xl md:text-2xl text-white max-w-4xl mx-auto leading-relaxed font-medium drop-shadow-lg">
              Building a legacy of legal excellence since <span className="text-[#BFA14A] font-semibold">2019</span>, we combine local expertise with international standards to deliver exceptional results for clients across East Africa and beyond.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <div
                key={stat.label}
                className="bg-white/15 backdrop-blur-md rounded-2xl p-8 border border-white/30 hover:bg-white/20 hover:border-[#BFA14A]/50 transition-all duration-300 hover:scale-105 shadow-xl hover:shadow-2xl"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex flex-col items-center text-center">
                  <div className="w-14 h-14 bg-[#BFA14A]/30 rounded-xl flex items-center justify-center mb-4 shadow-lg">
                    <stat.icon className="w-7 h-7 text-[#BFA14A] drop-shadow-md" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-white mb-2 drop-shadow-lg">{stat.number}</div>
                  <div className="text-sm text-gray-100 font-semibold drop-shadow-md">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#BFA14A] to-transparent"></div>

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#BFA14A]/10 rounded-full mb-6">
                <Scale className="w-4 h-4 text-[#BFA14A]" />
                <span className="text-[#BFA14A] font-semibold text-sm">Who We Are</span>
              </div>

              <h2 className="text-4xl md:text-5xl font-bold text-[#003366] mb-8 leading-tight">
                Trusted Legal Partners for Over 10 Years
              </h2>

              <div className="space-y-6 text-lg text-[#777777] leading-relaxed">
                <p>
                  Omire Law Advocates is a distinguished law firm established in 2019, dedicated to providing comprehensive legal solutions to businesses and individuals across Kenya and the region. With over 10 years of distinguished service, we have built a reputation for excellence, integrity, and unwavering commitment to our clients.
                </p>
                <p>
                  Our firm specializes in corporate law, real estate, immigration, litigation, and employment matters. We serve multinational corporations with operations in Kenya, regional businesses expanding across East Africa, foreign investors, and entrepreneurs seeking quality legal counsel with international standards.
                </p>
                <p>
                  What sets us apart is our strategic approach to legal challenges, combining deep knowledge of Kenyan law with international best practices. We don't just respond to legal issues—we anticipate them, helping our clients navigate complex regulatory landscapes with confidence and clarity.
                </p>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-[#BFA14A]/20 to-[#003366]/20 rounded-3xl blur-2xl"></div>
                <div className="relative bg-gradient-to-br from-[#003366] to-[#002244] rounded-3xl p-12 shadow-2xl border border-[#BFA14A]/20">
                  <h3 className="text-2xl font-bold text-white mb-8 text-center">
                    Why Choose Omire Law Advocates?
                  </h3>
                  <ul className="space-y-5">
                    {[
                      'Proven track record with landmark cases and successful outcomes',
                      'Expert team with international training and regional expertise',
                      'Personalized service tailored to each client\'s unique needs',
                      'Strategic guidance that protects your interests and drives business growth',
                      'Trusted by international companies operating in Kenya and local institutions'
                    ].map((item, index) => (
                      <li key={index} className="flex items-start gap-4 group">
                        <div className="flex-shrink-0 w-6 h-6 bg-[#BFA14A] rounded-full flex items-center justify-center mt-1 group-hover:scale-110 transition-transform">
                          <span className="text-white text-sm font-bold">✓</span>
                        </div>
                        <span className="text-white/90 leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        className="py-32 relative overflow-hidden"
        style={{
          backgroundImage: 'url(/OLA P4.jpeg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#003366]/65 via-[#002244]/70 to-[#003366]/65"></div>

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-white/10 backdrop-blur-md rounded-full mb-8 border border-white/20">
              <Shield className="w-4 h-4 text-[#BFA14A]" />
              <span className="text-white/90 text-sm font-medium">Our Foundation</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Core Values That Define Us
            </h2>
            <p className="text-xl text-white/80 max-w-3xl mx-auto leading-relaxed">
              The principles that guide every decision we make and every service we deliver
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
            {values.map((value, index) => (
              <div
                key={value.title}
                className="group relative bg-white/10 backdrop-blur-lg rounded-2xl p-8 border border-white/20 hover:bg-white/15 transition-all duration-500 hover:-translate-y-2"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#BFA14A]/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                <div className="relative">
                  <div className="w-16 h-16 bg-gradient-to-br from-[#BFA14A] to-[#d4b560] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
                    <value.icon className="w-8 h-8 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-4 group-hover:text-[#BFA14A] transition-colors">
                    {value.title}
                  </h3>

                  <p className="text-white/80 leading-relaxed text-sm">
                    {value.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Certifications />

      <section className="py-24 bg-gradient-to-b from-white to-[#F4F4F4]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="bg-gradient-to-br from-[#003366] to-[#002244] rounded-3xl p-12 md:p-16 text-center shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-64 h-64 bg-[#BFA14A] rounded-full filter blur-3xl"></div>
              <div className="absolute bottom-0 right-0 w-64 h-64 bg-[#234F1E] rounded-full filter blur-3xl"></div>
            </div>

            <div className="relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
                Ready to Work With Kenya's Premier Law Firm?
              </h2>
              <p className="text-xl text-white/80 mb-10 max-w-2xl mx-auto">
                Let's discuss how we can help protect your interests and achieve your business goals.
              </p>
              <a
                href="/contact"
                className="inline-flex items-center gap-3 bg-[#BFA14A] text-white px-10 py-5 rounded-lg font-bold text-lg hover:bg-[#d4b560] transition-all duration-300 hover:scale-105 shadow-xl"
              >
                <span>Get In Touch</span>
                <Target className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
