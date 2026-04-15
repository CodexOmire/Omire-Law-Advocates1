import { Briefcase, Building2, Users, Home, FileText, Shield, TrendingUp, Globe } from 'lucide-react';

const services = [
  {
    icon: Briefcase,
    title: 'Corporate Law',
    description: 'Comprehensive corporate legal services including business formation, mergers & acquisitions, and corporate governance.',
  },
  {
    icon: Building2,
    title: 'Commercial Litigation',
    description: 'Expert representation in commercial disputes, arbitration, contract litigation, and business-related court proceedings.',
  },
  {
    icon: Users,
    title: 'Employment Law',
    description: 'Protecting employers and employees with expert guidance on labor disputes, contracts, workplace policies, and compliance.',
  },
  {
    icon: Home,
    title: 'Real Estate Law',
    description: 'Complete property law services including conveyancing, lease agreements, property disputes, land registration, and foreign investment.',
  },
  {
    icon: FileText,
    title: 'Contract Drafting',
    description: 'Meticulous drafting and review of commercial contracts, agreements, and legal documents to protect your interests.',
  },
  {
    icon: Shield,
    title: 'Intellectual Property',
    description: 'Protection of trademarks, patents, copyrights, and trade secrets for individuals and businesses in Kenya and regionally.',
  },
  {
    icon: TrendingUp,
    title: 'Tax Advisory',
    description: 'Strategic tax planning, compliance, and representation in tax disputes and revenue authority matters.',
  },
  {
    icon: Globe,
    title: 'Immigration Law',
    description: 'Work permits, visas, citizenship matters, foreign investment compliance, and comprehensive immigration support.',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-amber-50 rounded-full mb-4">
            <span className="text-amber-600 font-semibold text-sm">Our Expertise</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Comprehensive Legal Services
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            We provide a full spectrum of legal solutions tailored to meet the diverse needs of our clients
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="group bg-white rounded-2xl p-8 border border-slate-200 hover:border-amber-500/50 hover:shadow-xl hover:shadow-amber-500/10 transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-14 h-14 bg-amber-50 rounded-xl flex items-center justify-center mb-6 group-hover:bg-amber-500 transition-colors duration-300">
                  <Icon className="w-7 h-7 text-amber-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-amber-600 transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
