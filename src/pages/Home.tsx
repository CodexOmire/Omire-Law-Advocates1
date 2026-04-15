import Hero from '../components/Hero';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import { CTASection } from '../components/CTAButtons';
import SEOHead from '../components/SEOHead';
import { Building2, TrendingUp, Shield, ArrowRight, CheckCircle, Home as HomeIcon, Briefcase, Scale, Users, Zap, Target, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "LegalService",
    "name": "Omire Law Advocates",
    "image": "https://omirelawadvocates.co.ke/OLA LOGO2.png",
    "url": "https://omirelawadvocates.co.ke",
    "telephone": "+254719208803",
    "email": "info@omirelawadvocates.co.ke",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Concert House, Wood Avenue",
      "addressLocality": "Nairobi",
      "postalCode": "00100",
      "addressCountry": "KE"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": -1.286389,
      "longitude": 36.817223
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "09:00",
        "closes": "17:00"
      }
    ],
    "priceRange": "$$",
    "areaServed": ["Nairobi", "Mombasa", "Kisumu", "Kenya"],
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Legal Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Corporate & Commercial Law"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Real Estate & Property Law"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Immigration Law"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Litigation & Dispute Resolution"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Family & Matrimonial Law"
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Employment & Labour Law"
          }
        }
      ]
    }
  };

  const practiceAreas = [
    {
      icon: Building2,
      title: 'Corporate & Commercial Law',
      description: 'Company formation, mergers, acquisitions, and comprehensive commercial transactions.',
      link: '/practice-areas/corporate-commercial',
      gradient: 'from-blue-500 to-cyan-500',
      bgImage: '/premium_photo-1670213989468-1db381c16cb2.jpeg'
    },
    {
      icon: HomeIcon,
      title: 'Real Estate & Property Law',
      description: 'Property transactions, land disputes, conveyancing, and real estate development.',
      link: '/practice-areas/real-estate',
      gradient: 'from-emerald-500 to-teal-500',
      bgImage: '/OLA Real-estate.jpeg'
    },
    {
      icon: TrendingUp,
      title: 'Immigration Law',
      description: 'Work permits, visas, citizenship matters, and comprehensive immigration support.',
      link: '/practice-areas/immigration',
      gradient: 'from-violet-500 to-purple-500',
      bgImage: '/OLA Immigration.jpeg'
    },
    {
      icon: Scale,
      title: 'Litigation & Dispute Resolution',
      description: 'Civil litigation, arbitration, mediation, and strategic dispute resolution.',
      link: '/practice-areas/litigation',
      gradient: 'from-amber-500 to-orange-500',
      bgImage: 'https://images.pexels.com/photos/5668772/pexels-photo-5668772.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Users,
      title: 'Family & Matrimonial Law',
      description: 'Divorce, custody, matrimonial property, and family law matters.',
      link: '/practice-areas/family-law',
      gradient: 'from-rose-500 to-pink-500',
      bgImage: 'https://images.pexels.com/photos/1648387/pexels-photo-1648387.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      icon: Briefcase,
      title: 'Employment & Labour Law',
      description: 'Employment contracts, disputes, workplace policies, and labour relations.',
      link: '/practice-areas/employment-labour',
      gradient: 'from-indigo-500 to-blue-500',
      bgImage: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
  ];

  return (
    <div>
      <SEOHead
        title="Best Law Firm in Kenya - Expert Legal Services"
        description="Omire Law Advocates is Kenya's leading law firm offering expert legal services in corporate law, real estate, immigration, litigation, family law, and employment law. Serving Nairobi, Mombasa, Kisumu, and all of Kenya."
        keywords="best law firm Kenya, top lawyers Kenya, Nairobi lawyers, corporate lawyer Kenya, real estate lawyer Kenya, immigration lawyer Kenya, family lawyer Kenya, employment lawyer Kenya, Kenya legal services, Kenyan attorneys, law firm Nairobi, legal consultation Kenya"
        canonicalUrl="https://omirelawadvocates.co.ke/"
        structuredData={structuredData}
      />
      <Hero />

      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#BFA14A] to-transparent"></div>

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-[#BFA14A]/10 rounded-full mb-6">
              <Globe className="w-4 h-4 text-[#BFA14A]" />
              <span className="text-[#BFA14A] font-semibold text-sm">Trusted Partners</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#003366] mb-4">
              Trusted By Industry Leaders
            </h2>
            <p className="text-xl text-[#777777] max-w-2xl mx-auto">
              Global brands trust us with their legal matters across Kenya and beyond
            </p>
          </div>

          <div className="relative overflow-hidden">
            <div className="absolute -inset-6 bg-gradient-to-r from-[#BFA14A] via-[#003366] to-[#BFA14A] rounded-3xl blur-2xl opacity-20 animate-pulse"></div>

            <div className="relative bg-gradient-to-br from-white via-[#F4F4F4] to-white rounded-3xl py-16 shadow-2xl border border-[#BFA14A]/10 overflow-hidden">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-[#BFA14A] to-transparent opacity-50"></div>
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-[#003366] to-transparent opacity-50"></div>

              <div className="flex animate-scroll-logos">
                <div className="flex items-center gap-20 px-10 shrink-0">
                  <div className="h-20 flex items-center opacity-90 transition-opacity duration-300 hover:opacity-100">
                    <img src="/puma logo.png" alt="PUMA" className="h-16 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-500" loading="lazy" />
                  </div>
                  <div className="h-20 flex items-center opacity-90 transition-opacity duration-300 hover:opacity-100">
                    <img src="/Logo copy.svg" alt="Omire Law Advocates Client" className="h-16 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-500" loading="lazy" />
                  </div>
                  <div className="h-20 flex items-center opacity-90 transition-opacity duration-300 hover:opacity-100">
                    <img src="/logo adiddas.jpg" alt="Adidas" className="h-16 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-500" loading="lazy" />
                  </div>
                  <div className="h-20 flex items-center opacity-90 transition-opacity duration-300 hover:opacity-100">
                    <img src="/Logo Aldo.png" alt="Aldo" className="h-16 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-500" loading="lazy" />
                  </div>
                  <div className="h-20 flex items-center opacity-90 transition-opacity duration-300 hover:opacity-100">
                    <img src="/WhatsApp Image 2025-10-08 at 3.47.29 PM.jpeg" alt="Town Team" className="h-16 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-500" loading="lazy" />
                  </div>
                </div>

                <div className="flex items-center gap-20 px-10 shrink-0" aria-hidden="true">
                  <div className="h-20 flex items-center opacity-90 transition-opacity duration-300 hover:opacity-100">
                    <img src="/puma logo.png" alt="PUMA" className="h-16 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-500" loading="lazy" />
                  </div>
                  <div className="h-20 flex items-center opacity-90 transition-opacity duration-300 hover:opacity-100">
                    <img src="/Logo copy.svg" alt="Omire Law Advocates Client" className="h-16 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-500" loading="lazy" />
                  </div>
                  <div className="h-20 flex items-center opacity-90 transition-opacity duration-300 hover:opacity-100">
                    <img src="/logo adiddas.jpg" alt="Adidas" className="h-16 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-500" loading="lazy" />
                  </div>
                  <div className="h-20 flex items-center opacity-90 transition-opacity duration-300 hover:opacity-100">
                    <img src="/Logo Aldo.png" alt="Aldo" className="h-16 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-500" loading="lazy" />
                  </div>
                  <div className="h-20 flex items-center opacity-90 transition-opacity duration-300 hover:opacity-100">
                    <img src="/WhatsApp Image 2025-10-08 at 3.47.29 PM.jpeg" alt="Town Team" className="h-16 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-500" loading="lazy" />
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-2 -right-2 w-24 h-24 bg-gradient-to-br from-[#BFA14A]/5 to-[#003366]/5 rounded-full blur-2xl"></div>
              <div className="absolute -top-2 -left-2 w-24 h-24 bg-gradient-to-br from-[#003366]/5 to-[#BFA14A]/5 rounded-full blur-2xl"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-24 bg-gradient-to-b from-white to-[#F4F4F4]/50 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#BFA14A] rounded-full filter blur-3xl animate-blob"></div>
          <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-[#003366] rounded-full filter blur-3xl animate-blob animation-delay-2000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-6 py-3 bg-[#BFA14A]/10 rounded-full mb-6">
              <Scale className="w-4 h-4 text-[#BFA14A]" />
              <span className="text-[#BFA14A] font-semibold text-sm">Our Expertise</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#003366] mb-6">
              Comprehensive Legal Solutions
            </h2>
            <p className="text-xl text-[#777777] max-w-3xl mx-auto leading-relaxed">
              Specialized legal services tailored to your unique needs across Nairobi, Mombasa, Kisumu, and beyond
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {practiceAreas.map((area, index) => (
              <Link
                key={area.title}
                to={area.link}
                className="group relative bg-white rounded-xl overflow-hidden hover:shadow-xl transition-all duration-300 border border-gray-200 hover:border-[#BFA14A]/40 flex flex-col h-full"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="relative h-56 overflow-hidden bg-gray-100">
                  <img
                    src={area.bgImage}
                    alt={area.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#003366]/60 via-[#003366]/20 to-transparent"></div>

                  <div className="absolute top-4 right-4 w-12 h-12 bg-white/95 backdrop-blur-sm rounded-lg flex items-center justify-center shadow-lg">
                    <area.icon className="w-6 h-6 text-[#003366]" />
                  </div>
                </div>

                <div className="flex-1 p-6 flex flex-col">
                  <h3 className="text-xl font-bold text-[#003366] mb-3 group-hover:text-[#BFA14A] transition-colors leading-tight">
                    {area.title}
                  </h3>

                  <p className="text-gray-600 mb-6 leading-relaxed flex-1 text-sm">
                    {area.description}
                  </p>

                  <div className="flex items-center text-[#003366] font-semibold text-sm group-hover:text-[#BFA14A] transition-colors pt-4 border-t border-gray-100">
                    <span>Learn More</span>
                    <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Testimonials />

      <FAQ />

      <CTASection />
    </div>
  );
}
