import { Link, useLocation, useNavigate } from 'react-router-dom';
import { BarChart2, BookOpen, LogOut, Settings, Mail } from 'lucide-react';
import { supabase } from '../lib/supabase';

const NAV_LINKS = [
  { to: '/analytics', label: 'Analytics', icon: BarChart2 },
  { to: '/admin/enquiries', label: 'Enquiries', icon: Mail },
  { to: '/admin/blog', label: 'Blog Manager', icon: BookOpen },
];

export default function AdminNav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/admin/login');
  };

  return (
    <div className="sticky top-[112px] z-40 bg-[#003366] border-b border-[#002244] shadow-md">
      <div className="max-w-7xl mx-auto px-8 h-14 flex items-center justify-between">
        <div className="flex items-center gap-1">
          <Settings className="w-4 h-4 text-white/30 mr-3" />
          {NAV_LINKS.map(({ to, label, icon: Icon }) => {
            const active = pathname === to || pathname.startsWith(to + '/');
            return (
              <Link
                key={to}
                to={to}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  active
                    ? 'bg-white/20 text-white'
                    : 'text-white/65 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                {label}
              </Link>
            );
          })}
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 px-4 py-2 text-sm text-white/65 hover:text-white hover:bg-white/10 rounded-md transition-colors"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>
    </div>
  );
}
