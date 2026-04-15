import { Award, Target, Heart, Zap } from 'lucide-react';

const values = [
  {
    icon: Award,
    title: 'Excellence',
    description: 'Committed to delivering the highest quality legal services with meticulous attention to detail.',
  },
  {
    icon: Target,
    title: 'Integrity',
    description: 'Upholding the highest ethical standards in every case and maintaining complete transparency.',
  },
  {
    icon: Heart,
    title: 'Client-Focused',
    description: 'Putting our clients first, understanding their needs, and delivering personalized solutions.',
  },
  {
    icon: Zap,
    title: 'Innovation',
    description: 'Leveraging modern legal strategies and technology to achieve optimal outcomes efficiently.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <div className="inline-flex items-center px-4 py-2 bg-amber-50 rounded-full mb-6">
              <span className="text-amber-600 font-semibold text-sm">About Us</span>
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-6 leading-tight">
              Leading Legal Practice in Nairobi
            </h2>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              Omire Law Advocates is a distinguished law firm based in Nairobi, renowned for providing exceptional legal services to businesses and individuals across Kenya and East Africa. We bring international standards to regional practice.
            </p>
            <p className="text-lg text-slate-600 mb-6 leading-relaxed">
              With over 10 years of experience, our team combines deep knowledge of Kenyan law with international training and practical business acumen to deliver results that exceed expectations. We serve local businesses, multinational companies with Kenyan operations, and foreign investors.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              From corporate transactions to litigation matters, we handle each case with dedication and expertise, building lasting relationships founded on trust and success with diverse clients across multiple sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-slate-100"
                >
                  <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
