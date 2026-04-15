import { Link } from 'react-router-dom';
import { Mail, Linkedin, ArrowRight } from 'lucide-react';

export default function TeamPage() {
  const teamMembers = [
    {
      name: 'Omire Cheryl',
      title: 'Founding Partner',
      slug: 'omire-cheryl',
      expertise: 'Corporate Law, Real Estate, Immigration',
      bio: 'Seasoned legal professional with over 10 years of experience leading complex corporate transactions and property matters.',
    },
    {
      name: 'Odhiambo Awuor Veralucy',
      title: 'Senior Associate',
      slug: 'odhiambo-awuor',
      expertise: 'Litigation, Family Law, Employment',
      bio: 'Expert litigator with extensive courtroom experience and a proven track record in dispute resolution.',
    },
    {
      name: 'Nyamita Iver Aska',
      title: 'Associate',
      slug: 'nyamita-iver',
      expertise: 'Corporate Law, Immigration, Commercial Transactions',
      bio: 'Dynamic advocate specializing in corporate advisory and immigration matters for local and international clients.',
    },
  ];

  return (
    <div className="pt-32">
      <section className="py-20 bg-gradient-to-br from-professional-blue-900 to-professional-blue-700 text-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-5xl font-bold mb-6">Meet Our Leaders: Expertise You Can Trust</h1>
            <p className="text-xl text-blue-100 leading-relaxed">
              Our team of seasoned legal professionals brings together diverse expertise, unwavering dedication, and a shared commitment to achieving optimal outcomes for our clients.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <div key={member.slug} className="bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-2xl hover:border-professional-blue-300 transition-all duration-300 group">
                {member.slug === 'omire-cheryl' ? (
                  <div className="h-64 overflow-hidden bg-slate-100">
                    <img src="/Founding%20partner.png" alt={member.name} className="w-full h-full object-cover object-top" />
                  </div>
                ) : member.slug === 'odhiambo-awuor' ? (
                  <div className="h-64 overflow-hidden bg-slate-100">
                    <img src="/WhatsApp%20Image%202025-09-24%20at%204.30.39%20PM%20(1).jpeg" alt={member.name} className="w-full h-full object-cover object-top" />
                  </div>
                ) : member.slug === 'nyamita-iver' ? (
                  <div className="h-64 overflow-hidden bg-slate-100">
                    <img src="/WhatsApp%20Image%202025-09-24%20at%204.39.25%20PM%20(2).jpeg" alt={member.name} className="w-full h-full object-cover object-top" />
                  </div>
                ) : (
                  <div className="h-64 bg-gradient-to-br from-professional-blue-100 to-accent-teal-100"></div>
                )}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-professional-blue-900 mb-2">{member.name}</h3>
                  <p className="text-accent-teal-600 font-semibold mb-4">{member.title}</p>
                  <p className="text-sm text-slate-500 mb-4">{member.expertise}</p>
                  <p className="text-slate-600 mb-6 leading-relaxed">{member.bio}</p>
                  <Link to={`/team/${member.slug}`} className="inline-flex items-center text-professional-blue-600 font-semibold group-hover:translate-x-2 transition-transform duration-300">
                    View Profile
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
