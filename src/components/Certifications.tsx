import { Award, Shield, CheckCircle, Briefcase } from 'lucide-react';

export default function Certifications() {
  const memberships = [
    {
      icon: Award,
      title: 'Law Society of Kenya',
      description: 'All our advocates are registered members in good standing',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Shield,
      title: 'East African Law Society',
      description: 'Regional accreditation for cross-border legal matters',
      color: 'from-emerald-500 to-teal-500'
    },
    {
      icon: Briefcase,
      title: 'International Bar Association',
      description: 'Global standards in legal practice and ethics',
      color: 'from-amber-500 to-orange-500'
    },
    {
      icon: CheckCircle,
      title: 'Certified Arbitrators',
      description: 'Chartered Institute of Arbitrators accreditation',
      color: 'from-rose-500 to-pink-500'
    }
  ];

  const certifications = [
    'ISO 9001:2015 Quality Management Certification',
    'Data Protection and Privacy Compliance',
    'Anti-Money Laundering Certified Professionals',
    'Certified Public Secretaries (CPS-K)',
    'Advocates of the High Court of Kenya',
    'Notary Public Certification'
  ];

  return (
    <section className="py-20 bg-gradient-to-b from-[#F4F4F4]/50 to-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-[#BFA14A]/10 rounded-full mb-6">
            <Award className="w-4 h-4 text-[#BFA14A]" />
            <span className="text-[#BFA14A] font-semibold text-sm">Credentials</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#003366] mb-6">
            Professional Memberships & Certifications
          </h2>
          <p className="text-xl text-[#777777] max-w-3xl mx-auto">
            Recognized and accredited by leading legal bodies in Kenya and internationally
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {memberships.map((membership, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-[#BFA14A]/20"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${membership.color} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                <membership.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-bold text-[#003366] mb-3">
                {membership.title}
              </h3>
              <p className="text-[#777777] text-sm leading-relaxed">
                {membership.description}
              </p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-[#003366] to-[#002244] rounded-3xl p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#BFA14A]/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#BFA14A]/10 rounded-full blur-3xl"></div>

          <div className="relative">
            <h3 className="text-3xl font-bold text-white mb-8 text-center">
              Additional Certifications & Qualifications
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="flex items-start gap-3 bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-colors"
                >
                  <CheckCircle className="w-5 h-5 text-[#BFA14A] flex-shrink-0 mt-0.5" />
                  <span className="text-white text-sm leading-relaxed">{cert}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-[#777777] mb-4">
            We maintain the highest standards of professional conduct and ethics
          </p>
          <p className="text-sm text-[#777777]">
            All our attorneys undergo continuous professional development to stay current with legal developments
          </p>
        </div>
      </div>
    </section>
  );
}
