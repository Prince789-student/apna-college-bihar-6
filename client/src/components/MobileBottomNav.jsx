import React, { useState } from 'react';
import { NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  Home, BookOpen, Timer, GraduationCap, Compass,
  FileText, Library, Youtube, UserCheck, Calendar, Bell, Link2,
  Users, Calculator, Award, Send, Building2, X, ChevronRight
} from 'lucide-react';

const CATEGORY_MENUS = {
  beu: {
    title: 'BEU Material',
    subtitle: 'Bihar Engineering University resources',
    items: [
      { name: 'Notes Hub', path: '/notes', icon: BookOpen },
      { name: 'PYQ Papers', path: '/pyq', icon: FileText },
      { name: 'BEU Syllabus', path: '/syllabus', icon: Library },
      { name: 'SGPA / CGPA', path: '/cgpa', icon: GraduationCap },
      { name: 'Lecture Finder', path: '/lecture-finder', icon: Youtube },
      { name: 'Attendance', path: '/attendance', icon: UserCheck },
      { name: 'Timetable', path: '/timetable', icon: Calendar },
      { name: 'BEU Notices', path: '/notifications', icon: Bell },
    ],
  },
  study: {
    title: 'Study & Productivity',
    subtitle: 'Focus tools, mentorship & study groups',
    items: [
      { name: 'Focus Study Timer', path: '/study', icon: Timer },
      { name: 'Study Resources', path: '/study-resources', icon: Link2 },
      { name: 'Study Groups', path: '/groups', icon: Users },
      { name: 'Senior Mentorship', path: '/mentorship', icon: GraduationCap },
      { name: 'Scientific Calc', path: '/calculator', icon: Calculator },
      { name: 'Blog & Guidance', path: '/blog', icon: FileText },
      { name: 'Achievements', path: '/achievements', icon: Award },
    ],
  },
  gate: {
    title: 'GATE 2027 (IIT Madras)',
    subtitle: 'Tap any feature to open directly',
    items: [
      { name: 'Syllabus & 30 Papers', path: '/gate?tab=syllabus', icon: BookOpen },
      { name: 'Previous Year Papers', path: '/gate?tab=pyqs', icon: FileText },
      { name: 'Pattern & 2-Paper', path: '/gate?tab=pattern', icon: Library },
      { name: 'Mock Tests & Dates', path: '/gate?tab=mocks', icon: Timer },
      { name: 'Marks Calc & Tracker', path: '/gate?tab=calculator', icon: Calculator },
    ],
  },
  ugeac: {
    title: 'UGEAC & Colleges',
    subtitle: 'Counselling, cutoffs & 38+ Govt colleges',
    items: [
      { name: 'College Predictor', path: '/ugeac-predictor?tab=finder', icon: Send },
      { name: 'Rank Predictor', path: '/ugeac-predictor?tab=predictor', icon: Calculator },
      { name: 'Counselling Guide', path: '/ugeac-predictor?tab=guide', icon: BookOpen },
      { name: 'Compare Colleges', path: '/compare-colleges', icon: Send },
      { name: '38+ Govt Colleges', path: '/colleges', icon: Building2 },
      { name: 'UGEAC Info', path: '/ugeac/info', icon: FileText },
    ],
  },
};

export default function MobileBottomNav() {
  const location = useLocation();
  const navigate = useNavigate();
  const [openCategory, setOpenCategory] = useState(null);

  const isStandalone = typeof window !== 'undefined' && Boolean(
    new URLSearchParams(window.location.search).get('standalone') === 'true' ||
    sessionStorage.getItem('standalone') === 'true'
  );

  const withStandalone = (path) => {
    if (!isStandalone) return path;
    return path.includes('?') ? `${path}&standalone=true` : `${path}?standalone=true`;
  };

  const isHomeActive = location.pathname === '/' || location.pathname === '/hub';
  const isBeuActive = ['/notes', '/pyq', '/syllabus', '/cgpa', '/lecture-finder', '/attendance', '/timetable', '/notifications'].some((p) => location.pathname.startsWith(p));
  const isStudyActive = ['/study', '/study-resources', '/groups', '/mentorship', '/calculator', '/blog', '/achievements'].some((p) => location.pathname.startsWith(p));
  const isGateActive = location.pathname.startsWith('/gate');
  const isUgeacActive = ['/ugeac', '/compare-colleges', '/colleges'].some((p) => location.pathname.startsWith(p));

  const activeSheet = openCategory ? CATEGORY_MENUS[openCategory] : null;

  return (
    <>
      {/* Category Feature Drawer Sheet */}
      {activeSheet && (
        <div
          className="fixed inset-0 z-[195] md:hidden bg-slate-950/60 backdrop-blur-xs flex items-end"
          onClick={() => setOpenCategory(null)}
        >
          <div
            className="w-full bg-white rounded-t-3xl border-t border-slate-200 p-4 pb-24 shadow-2xl animate-in slide-in-from-bottom-4 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
              <div>
                <h3 className="text-sm font-black text-slate-900">{activeSheet.title}</h3>
                <p className="text-[11px] text-slate-500">{activeSheet.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setOpenCategory(null)}
                className="w-9 h-9 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center cursor-pointer"
                aria-label="Close menu"
              >
                <X size={16} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2 max-h-[55vh] overflow-y-auto">
              {activeSheet.items.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => {
                      setOpenCategory(null);
                      navigate(withStandalone(item.path));
                    }}
                    className="min-h-[46px] p-2.5 rounded-xl bg-slate-50 hover:bg-blue-50 border border-slate-200/80 flex items-center justify-between gap-2 text-left cursor-pointer active:scale-95 transition-all"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <Icon size={15} className="text-blue-600 shrink-0" />
                      <span className="text-xs font-bold text-slate-800 truncate">{item.name}</span>
                    </div>
                    <ChevronRight size={13} className="text-slate-400 shrink-0" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      <nav
        aria-label="Mobile Bottom Navigation"
        className="fixed bottom-0 inset-x-0 z-[200] md:hidden bg-white/95 backdrop-blur-2xl border-t border-slate-200/90 shadow-[0_-4px_25px_rgba(15,23,42,0.06)] px-1 pt-1.5 pb-[max(env(safe-area-inset-bottom,0px),0.5rem)]"
      >
        <div className="max-w-md mx-auto grid grid-cols-5 items-center gap-0.5">
          {/* Home */}
          <NavLink
            to={isStandalone ? '/hub?standalone=true' : '/'}
            onClick={() => setOpenCategory(null)}
            className={`flex flex-col items-center justify-center min-h-[48px] py-1 rounded-xl transition-all select-none active:scale-95 ${
              isHomeActive && !openCategory ? 'text-blue-600 font-extrabold' : 'text-slate-500 font-medium'
            }`}
          >
            <div className={`px-2.5 py-1 rounded-lg ${isHomeActive && !openCategory ? 'bg-blue-50 text-blue-600' : ''}`}>
              <Home size={18} strokeWidth={isHomeActive ? 2.5 : 2} />
            </div>
            <span className={`text-[10px] mt-0.5 leading-none ${isHomeActive && !openCategory ? 'font-black text-blue-600' : 'text-slate-600'}`}>
              Home
            </span>
          </NavLink>

          {/* Category Drawers */}
          {[
            { id: 'beu', label: 'BEU', icon: BookOpen, active: isBeuActive },
            { id: 'study', label: 'Study', icon: Timer, active: isStudyActive },
            { id: 'gate', label: 'GATE', icon: GraduationCap, active: isGateActive },
            { id: 'ugeac', label: 'UGEAC', icon: Compass, active: isUgeacActive },
          ].map((cat) => {
            const Icon = cat.icon;
            const isSelected = openCategory === cat.id || (cat.active && !openCategory);
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setOpenCategory((prev) => (prev === cat.id ? null : cat.id))}
                className={`flex flex-col items-center justify-center min-h-[48px] py-1 rounded-xl transition-all select-none active:scale-95 cursor-pointer ${
                  isSelected ? 'text-blue-600 font-extrabold' : 'text-slate-500 font-medium'
                }`}
              >
                <div className={`px-2.5 py-1 rounded-lg ${isSelected ? 'bg-blue-50 text-blue-600' : ''}`}>
                  <Icon size={18} strokeWidth={isSelected ? 2.5 : 2} />
                </div>
                <span className={`text-[10px] mt-0.5 leading-none ${isSelected ? 'font-black text-blue-600' : 'text-slate-600'}`}>
                  {cat.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
