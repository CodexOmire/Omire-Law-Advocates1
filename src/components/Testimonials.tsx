import { Star, Quote, Award, Users, TrendingUp } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'James Mwangi',
    role: 'CEO, Tech Innovations Kenya',
    location: 'Nairobi',
    rating: 5,
    text: 'Omire Law Advocates provided exceptional guidance during our company merger. Their expertise in corporate law and attention to detail ensured a smooth transaction. Highly recommended for any business legal matters.',
    caseType: 'Corporate Law'
  },
  {
    id: 2,
    name: 'Sarah Wanjiku',
    role: 'Property Developer',
    location: 'Mombasa',
    rating: 5,
    text: 'When I faced a complex property dispute, Omire Law Advocates resolved it efficiently. Their deep knowledge of Kenyan real estate law and strategic approach saved me significant time and resources.',
    caseType: 'Real Estate Law'
  },
  {
    id: 3,
    name: 'David Omondi',
    role: 'International Business Consultant',
    location: 'Kisumu',
    rating: 5,
    text: 'The immigration team at Omire Law Advocates made my work permit application seamless. Their professionalism and knowledge of immigration procedures are outstanding. I now recommend them to all my international colleagues.',
    caseType: 'Immigration Law'
  },
  {
    id: 4,
    name: 'Grace Njeri',
    role: 'HR Director',
    location: 'Nairobi',
    rating: 5,
    text: 'Omire Law Advocates helped us navigate a challenging employment dispute. Their strategic advice and representation in tribunal proceedings led to a favorable outcome. They truly understand employment law.',
    caseType: 'Employment Law'
  },
  {
    id: 5,
    name: 'Michael Kamau',
    role: 'Small Business Owner',
    location: 'Nakuru',
    rating: 5,
    text: 'As a small business owner, I needed affordable yet high-quality legal services. Omire Law Advocates delivered beyond expectations, helping with contracts, compliance, and business registration. Professional and reliable.',
    caseType: 'Commercial Law'
  },
  {
    id: 6,
    name: 'Amina Hassan',
    role: 'Family Law Client',
    location: 'Nairobi',
    rating: 5,
    text: 'During a difficult family law matter, Omire Law Advocates provided compassionate and professional support. They handled my case with sensitivity and achieved the best possible outcome for my family.',
    caseType: 'Family Law'
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-gradient-to-b from-[#F4F4F4]/50 to-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#BFA14A] rounded-full filter blur-3xl animate-blob"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#003366] rounded-full filter blur-3xl animate-blob animation-delay-2000"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-[#BFA14A]/10 rounded-full mb-6">
            <Users className="w-4 h-4 text-[#BFA14A]" />
            <span className="text-[#BFA14A] font-semibold text-sm">Client Success Stories</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-[#003366] mb-6">
            Trusted by Clients Across Kenya
          </h2>
          <p className="text-xl text-[#777777] max-w-3xl mx-auto leading-relaxed">
            Real experiences from satisfied clients who trusted us with their legal matters
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {testimonials.map((testimonial, index) => (
            <div
              key={testimonial.id}
              className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-700 hover:-translate-y-4 border-2 border-transparent hover:border-[#BFA14A]/30 animate-fade-in-up"
              style={{
                animationDelay: `${index * 150}ms`,
                animationFillMode: 'backwards'
              }}
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-[#BFA14A] via-[#003366] to-[#BFA14A] rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition-opacity duration-700"></div>

              <div className="absolute inset-0 bg-gradient-to-br from-[#BFA14A]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-3xl"></div>

              <div className="absolute top-0 right-0 w-32 h-32 bg-[#BFA14A]/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 animate-pulse-slow"></div>

              <Quote className="absolute top-6 right-6 w-16 h-16 text-[#BFA14A]/10 group-hover:text-[#BFA14A]/30 group-hover:scale-125 group-hover:rotate-12 transition-all duration-700" />

              <div className="relative">
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-bold text-[#222222] text-lg group-hover:text-[#BFA14A] transition-colors duration-500">{testimonial.name}</h4>
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#BFA14A] to-[#d4b560] rounded-full blur-md opacity-0 group-hover:opacity-60 transition-opacity duration-700"></div>
                      <div className="relative w-10 h-10 bg-gradient-to-br from-[#BFA14A] to-[#d4b560] rounded-full flex items-center justify-center group-hover:scale-125 group-hover:rotate-[360deg] transition-all duration-700 shadow-lg">
                        <span className="text-white font-bold text-sm">{testimonial.name.split(' ').map(n => n[0]).join('')}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-sm text-[#777777] group-hover:text-[#003366] transition-colors duration-500">{testimonial.role}</p>
                  <p className="text-xs text-[#BFA14A] font-semibold mt-1 group-hover:scale-105 inline-block transition-transform duration-500">{testimonial.location}</p>
                </div>

                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-[#BFA14A] text-[#BFA14A] group-hover:scale-125 group-hover:-rotate-12 transition-all duration-500 drop-shadow-md"
                      style={{
                        transitionDelay: `${i * 80}ms`,
                        filter: 'drop-shadow(0 0 2px rgba(191, 161, 74, 0))',
                      }}
                    />
                  ))}
                </div>

                <p className="text-[#222222] leading-relaxed mb-6 group-hover:text-[#003366] transition-colors duration-500">
                  {testimonial.text}
                </p>

                <div className="pt-4 border-t border-[#F4F4F4] group-hover:border-[#BFA14A]/30 transition-colors duration-500">
                  <span className="inline-block px-4 py-2 bg-gradient-to-r from-[#003366]/10 to-[#BFA14A]/10 text-[#003366] text-xs font-semibold rounded-full group-hover:from-[#BFA14A]/30 group-hover:to-[#003366]/30 group-hover:scale-105 transition-all duration-500 shadow-sm group-hover:shadow-md">
                    {testimonial.caseType}
                  </span>
                </div>
              </div>

              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-1 bg-gradient-to-r from-transparent via-[#BFA14A] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            </div>
          ))}
        </div>

        <div className="relative">
          <div className="absolute -inset-4 bg-gradient-to-r from-[#BFA14A]/10 via-[#003366]/10 to-[#BFA14A]/10 rounded-3xl blur-xl animate-pulse-slow"></div>
          <div className="relative bg-gradient-to-br from-white to-[#F4F4F4] rounded-3xl p-12 shadow-xl border border-[#003366]/10 overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#BFA14A] to-transparent"></div>
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#003366] to-transparent"></div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#BFA14A]/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#BFA14A] to-[#d4b560] rounded-2xl blur-lg opacity-0 group-hover:opacity-40 transition-opacity duration-700"></div>
                  <div className="relative w-16 h-16 bg-gradient-to-br from-[#BFA14A] to-[#d4b560] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-125 group-hover:rotate-[360deg] transition-all duration-700 shadow-lg">
                    <Award className="w-8 h-8 text-white group-hover:scale-110 transition-transform duration-700" />
                  </div>
                </div>
                <div className="text-5xl font-bold text-[#003366] mb-2 group-hover:text-[#BFA14A] group-hover:scale-110 transition-all duration-500">300+</div>
                <div className="text-sm text-[#777777] font-medium group-hover:text-[#003366] transition-colors duration-500">Cases Successfully Won</div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-transparent via-[#BFA14A] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              </div>

              <div className="text-center group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#003366]/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#003366] to-[#004488] rounded-2xl blur-lg opacity-0 group-hover:opacity-40 transition-opacity duration-700"></div>
                  <div className="relative w-16 h-16 bg-gradient-to-br from-[#003366] to-[#004488] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-125 group-hover:rotate-[360deg] transition-all duration-700 shadow-lg">
                    <Users className="w-8 h-8 text-white group-hover:scale-110 transition-transform duration-700" />
                  </div>
                </div>
                <div className="text-5xl font-bold text-[#003366] mb-2 group-hover:text-[#BFA14A] group-hover:scale-110 transition-all duration-500">300+</div>
                <div className="text-sm text-[#777777] font-medium group-hover:text-[#003366] transition-colors duration-500">Satisfied Clients</div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-transparent via-[#003366] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              </div>

              <div className="text-center group relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#234F1E]/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#234F1E] to-[#2d6327] rounded-2xl blur-lg opacity-0 group-hover:opacity-40 transition-opacity duration-700"></div>
                  <div className="relative w-16 h-16 bg-gradient-to-br from-[#234F1E] to-[#2d6327] rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-125 group-hover:rotate-[360deg] transition-all duration-700 shadow-lg">
                    <TrendingUp className="w-8 h-8 text-white group-hover:scale-110 transition-transform duration-700" />
                  </div>
                </div>
                <div className="text-5xl font-bold text-[#003366] mb-2 group-hover:text-[#BFA14A] group-hover:scale-110 transition-all duration-500">10+</div>
                <div className="text-sm text-[#777777] font-medium group-hover:text-[#003366] transition-colors duration-500">Years of Excellence</div>
                <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-transparent via-[#234F1E] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
