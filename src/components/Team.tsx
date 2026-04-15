import { Linkedin, Mail } from 'lucide-react';

const team = [
  {
    name: 'Sarah Omire',
    role: 'Senior Partner',
    specialty: 'Corporate & Commercial Law'
  },
  {
    name: 'James Mwangi',
    role: 'Partner',
    specialty: 'Litigation & Dispute Resolution'
  },
  {
    name: 'Grace Kimani',
    role: 'Partner',
    specialty: 'Real Estate & Property Law'
  },
  {
    name: 'David Omondi',
    role: 'Senior Associate',
    specialty: 'Employment & Tax Law'
  },
];

export default function Team() {
  return (
    <section id="team" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="text-center mb-16">
          <div className="inline-flex items-center px-4 py-2 bg-amber-50 rounded-full mb-4">
            <span className="text-amber-600 font-semibold text-sm">Our Team</span>
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Meet Our Legal Experts
          </h2>
          <p className="text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
            A distinguished team of experienced advocates dedicated to delivering exceptional legal solutions
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-white to-slate-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-slate-100"
            >
              <div className="relative h-48 overflow-hidden bg-gradient-to-br from-[#BFA14A] to-[#d4b560] flex items-center justify-center">
                <div className="w-32 h-32 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                  <span className="text-6xl font-bold text-white">{member.name.split(' ').map(n => n[0]).join('')}</span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-slate-900 mb-1 group-hover:text-amber-600 transition-colors">
                  {member.name}
                </h3>
                <p className="text-amber-600 font-semibold mb-2">{member.role}</p>
                <p className="text-slate-600 text-sm mb-4">{member.specialty}</p>
                <div className="flex gap-3 pt-4 border-t border-slate-200">
                  <button className="flex-1 p-2 bg-slate-100 rounded-lg hover:bg-amber-100 hover:text-amber-600 transition-colors">
                    <Mail className="w-5 h-5 mx-auto" />
                  </button>
                  <button className="flex-1 p-2 bg-slate-100 rounded-lg hover:bg-amber-100 hover:text-amber-600 transition-colors">
                    <Linkedin className="w-5 h-5 mx-auto" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
