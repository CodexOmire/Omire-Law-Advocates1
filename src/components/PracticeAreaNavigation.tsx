import { Link } from 'react-router-dom';
import { Home, Plane, Scale, Building2, Heart, Briefcase, ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';

interface PracticeArea {
  id: string;
  title: string;
  shortTitle: string;
  path: string;
  icon: React.ElementType;
  color: string;
  gradient: string;
}

const practiceAreas: PracticeArea[] = [
  {
    id: 'real-estate',
    title: 'Real Estate & Property Law',
    shortTitle: 'Real Estate',
    path: '/practice-areas/real-estate',
    icon: Home,
    color: '#BFA14A',
    gradient: 'from-[#BFA14A] to-[#d4b560]'
  },
  {
    id: 'immigration',
    title: 'Immigration Law',
    shortTitle: 'Immigration',
    path: '/practice-areas/immigration',
    icon: Plane,
    color: '#BFA14A',
    gradient: 'from-[#003366] to-[#BFA14A]'
  },
  {
    id: 'litigation',
    title: 'Litigation & Dispute Resolution',
    shortTitle: 'Litigation',
    path: '/practice-areas/litigation',
    icon: Scale,
    color: '#BFA14A',
    gradient: 'from-[#BFA14A] to-[#003366]'
  },
  {
    id: 'corporate-commercial',
    title: 'Corporate & Commercial Law',
    shortTitle: 'Corporate Law',
    path: '/practice-areas/corporate-commercial',
    icon: Building2,
    color: '#BFA14A',
    gradient: 'from-[#003366] to-[#002244]'
  },
  {
    id: 'family-law',
    title: 'Family & Matrimonial Law',
    shortTitle: 'Family Law',
    path: '/practice-areas/family-law',
    icon: Heart,
    color: '#BFA14A',
    gradient: 'from-[#234F1E] to-[#BFA14A]'
  },
  {
    id: 'employment-labour',
    title: 'Employment & Labour Law',
    shortTitle: 'Employment Law',
    path: '/practice-areas/employment-labour',
    icon: Briefcase,
    color: '#003366',
    gradient: 'from-[#003366] to-[#BFA14A]'
  }
];

interface PracticeAreaNavigationProps {
  currentId: string;
}

export default function PracticeAreaNavigation({ currentId }: PracticeAreaNavigationProps) {
  const currentIndex = practiceAreas.findIndex(area => area.id === currentId);
  const previousArea = currentIndex > 0 ? practiceAreas[currentIndex - 1] : practiceAreas[practiceAreas.length - 1];
  const nextArea = currentIndex < practiceAreas.length - 1 ? practiceAreas[currentIndex + 1] : practiceAreas[0];
  const otherAreas = practiceAreas.filter(area => area.id !== currentId);

  return (
    <section className="py-20 bg-gradient-to-br from-[#F4F4F4] to-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#BFA14A] rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#003366] rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-[#003366] mb-4">
              Explore Our Practice Areas
            </h2>
            <p className="text-xl text-[#777777] max-w-2xl mx-auto">
              Comprehensive legal services across multiple practice areas
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {otherAreas.map((area, index) => (
              <Link
                key={area.id}
                to={area.path}
                className="group relative bg-white rounded-2xl p-8 border-2 border-[#F4F4F4] hover:border-[#BFA14A] transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl overflow-hidden"
                style={{
                  animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`
                }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${area.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>

                <div className="relative">
                  <div className="flex items-center justify-between mb-6">
                    <div className={`w-16 h-16 bg-gradient-to-br ${area.gradient} rounded-2xl flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}>
                      <area.icon className="w-8 h-8 text-white" />
                    </div>
                    <ChevronRight className="w-6 h-6 text-[#BFA14A] opacity-0 group-hover:opacity-100 transform translate-x-[-10px] group-hover:translate-x-0 transition-all duration-500" />
                  </div>

                  <h3 className="text-xl font-bold text-[#003366] mb-3 group-hover:text-[#BFA14A] transition-colors">
                    {area.title}
                  </h3>

                  <div className="flex items-center gap-2 text-[#777777] group-hover:text-[#BFA14A] transition-colors text-sm font-medium">
                    <span>Learn more</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>

                <div className="absolute top-0 right-0 w-32 h-32 opacity-5">
                  <area.icon className="w-full h-full text-[#003366]" />
                </div>
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link
              to={previousArea.path}
              className="group relative bg-gradient-to-br from-[#003366] to-[#002244] rounded-2xl p-8 text-white overflow-hidden hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>

              <div className="relative flex items-center gap-6">
                <div className="flex-shrink-0">
                  <ArrowLeft className="w-12 h-12 text-[#BFA14A] group-hover:-translate-x-2 transition-transform duration-300" />
                </div>

                <div className="flex-1">
                  <div className="text-sm text-white/60 mb-2 font-medium">Previous Practice Area</div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-white/10 backdrop-blur-xl rounded-xl flex items-center justify-center">
                      <previousArea.icon className="w-6 h-6 text-[#BFA14A]" />
                    </div>
                    <h3 className="text-2xl font-bold">{previousArea.shortTitle}</h3>
                  </div>
                </div>
              </div>
            </Link>

            <Link
              to={nextArea.path}
              className="group relative bg-gradient-to-br from-[#BFA14A] to-[#d4b560] rounded-2xl p-8 text-white overflow-hidden hover:shadow-2xl transition-all duration-500 hover:scale-[1.02]"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>

              <div className="relative flex items-center gap-6">
                <div className="flex-1">
                  <div className="text-sm text-white/80 mb-2 font-medium">Next Practice Area</div>
                  <div className="flex items-center justify-end gap-4">
                    <h3 className="text-2xl font-bold">{nextArea.shortTitle}</h3>
                    <div className="w-12 h-12 bg-white/20 backdrop-blur-xl rounded-xl flex items-center justify-center">
                      <nextArea.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                </div>

                <div className="flex-shrink-0">
                  <ArrowRight className="w-12 h-12 text-white group-hover:translate-x-2 transition-transform duration-300" />
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>
  );
}
