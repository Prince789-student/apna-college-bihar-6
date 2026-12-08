import React, { useState, useEffect } from 'react';
import { Outlet, useLocation, useNavigate, Link } from 'react-router-dom';
import { 
  ChevronLeft, Shield, Timer, X, LayoutDashboard, Library, BookOpen, Calendar, 
  Clock, FileText, GraduationCap, Calculator, User, LogOut, Menu, UserCheck, 
  Flame, Send, ChevronDown, Globe, Award, Link2, ArrowRight, UserX, Youtube,
  Layers, Download, Sparkles, Building2, Smartphone, Laptop, Copy, Heart, Bell, Users, ArrowUp
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useStudy } from '../context/StudyContext';
import { Capacitor, registerPlugin } from '@capacitor/core';
import { App } from '@capacitor/app';
import { LocalNotifications } from '@capacitor/local-notifications';
import { AdMob, BannerAdSize, BannerAdPosition } from '@capacitor-community/admob';
import BrandFilmBackground from '../components/BrandFilmBackground';

const AppBlocker = registerPlugin('AppBlocker');
import { doc, updateDoc, collection, query, where, onSnapshot, getDocs } from 'firebase/firestore';
import { getFirebaseMessaging, VAPID_KEY, db } from '../firebase';
import SEO from '../components/SEO';
import Footer from '../components/Footer';
import MobileBottomNav from '../components/MobileBottomNav';
import { toast } from 'react-hot-toast';

export default function DashboardLayout() {
  const isDesktop = typeof window !== 'undefined' && Boolean(
    window.__ACB_DESKTOP__ || 
    window.isDesktopApp || 
    window.desktopBridge?.isDesktop || 
    (typeof navigator !== 'undefined' && navigator.userAgent.includes('ApnaCollegeBiharDesktop'))
  );
  const isStandaloneSession = typeof window !== 'undefined' && Boolean(
    new URLSearchParams(window.location.search).get('standalone') === 'true' ||
    sessionStorage.getItem('standalone') === 'true'
  );
  const isMobileApp = Capacitor.isNativePlatform() || isStandaloneSession;
  const isNative = isMobileApp || isDesktop;
  const location = useLocation();
  const navigate = useNavigate();
  const { user, updateProfileData, logout, loading } = useAuth();
  const [phone, setPhone] = useState('');
  const [isPhoneModalOpen, setPhoneModalOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const { timerActive, lockMode } = useStudy();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileProfileOpen, setMobileProfileOpen] = useState(false);
  
  const [activeFeatureIndex, setActiveFeatureIndex] = useState(null);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showSupportModal, setShowSupportModal] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const isHomePage = location.pathname === '/';

  const userEmail = (user?.email || '').trim().toLowerCase();
  const userRole = (user?.role || '').trim().toUpperCase();
  const isAdminUser = 
    userEmail === 'prince86944@gmail.com' || 
    userEmail === 'prince8694@gmail.com' || 
    userRole === 'SUPER_ADMIN' || 
    userRole === 'ADMIN' || 
    user?.role === 'admin' || 
    user?.role === 'super_admin';

  const [isMobileScreen, setIsMobileScreen] = useState(() => {
    if (typeof window === 'undefined') return false;
    return Boolean(
      isMobileApp ||
      ((window.innerWidth < 768 || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '')) &&
        !new URLSearchParams(window.location.search).get('desktop') &&
        !new URLSearchParams(window.location.search).get('mode')?.includes('desktop'))
    );
  });

  useEffect(() => {
    const checkMobile = () => {
      setIsMobileScreen(
        Boolean(
          isMobileApp ||
          ((window.innerWidth < 768 || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || '')) &&
            !new URLSearchParams(window.location.search).get('desktop') &&
            !new URLSearchParams(window.location.search).get('mode')?.includes('desktop'))
        )
      );
    };
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, [isMobileApp]);

  useEffect(() => {
    if (typeof window !== 'undefined' && new URLSearchParams(window.location.search).get('standalone') === 'true') {
      try { sessionStorage.setItem('standalone', 'true'); } catch {}
    }
    if (isMobileScreen) {
      document.body.classList.add('app-light-mode');
    } else {
      document.body.classList.remove('app-light-mode');
    }
    return () => {
      document.body.classList.remove('app-light-mode');
    };
  }, [isMobileScreen]);

  useEffect(() => {
    if (isNative) {
      // AdMob banner has been temporarily disabled because it overlaps the UI
      /*
      const showBanner = async () => {
        try {
          await AdMob.initialize();
          await AdMob.showBanner({
            adId: 'ca-app-pub-3940256099942544/6300978111', 
            adSize: BannerAdSize.BANNER,
            position: BannerAdPosition.BOTTOM_CENTER,
            margin: 0,
            isTesting: true,
          });
        } catch (e) {
          console.error('AdMob Banner error', e);
        }
      };
      showBanner();

      return () => {
        AdMob.hideBanner().catch(console.error);
      };
      */
    }
  }, [isNative]);

  const featureCategories = [
    {
      title: 'BEU Academic',
      items: [
        { name: 'Notes Hub', path: '/notes', icon: <BookOpen size={16} /> },
        { name: 'PYQ Papers', path: '/pyq', icon: <FileText size={16} /> },
        { name: 'BEU Syllabus', path: '/syllabus', icon: <Library size={16} /> },
        { name: 'SGPA / CGPA', path: '/cgpa', icon: <GraduationCap size={16} /> },
        { name: 'Lecture Finder', path: '/lecture-finder', icon: <Youtube size={16} /> },
        { name: 'Attendance Tracker', path: '/attendance', icon: <UserCheck size={16} /> },
        { name: 'Class Timetable', path: '/timetable', icon: <Calendar size={16} /> },
      ],
    },
    {
      title: 'Counselling & Colleges',
      items: [
        { name: 'College Predictor', path: '/ugeac-predictor?tab=finder', icon: <Send size={16} /> },
        { name: 'Rank Predictor', path: '/ugeac-predictor?tab=predictor', icon: <Calculator size={16} /> },
        { name: 'Counselling Guide', path: '/ugeac-predictor?tab=guide', icon: <BookOpen size={16} /> },
        { name: 'Compare Colleges', path: '/compare-colleges', icon: <Send size={16} /> },
        { name: 'Colleges Directory', path: '/colleges', icon: <Building2 size={16} /> },
      ],
    },
    {
      title: 'Study & Productivity',
      items: [
        { name: 'Free Senior Mentorship', path: '/mentorship', icon: <GraduationCap size={16} /> },
        { name: 'Focus Study Timer', path: '/study', icon: <Timer size={16} /> },
        { name: 'Scientific Calc', path: '/calculator', icon: <Calculator size={16} /> },
        { name: 'Study Resources', path: '/study-resources', icon: <Link2 size={16} /> },
        { name: 'GATE 2027 Hub', path: '/gate', icon: <GraduationCap size={16} /> },
        { name: 'Blog & Guidance', path: '/blog', icon: <FileText size={16} /> },
        ...(!isNative ? [{ name: 'Download Apps', path: '/download', icon: <Download size={16} /> }] : []),
        { name: 'Achievements', path: '/achievements', icon: <Award size={16} /> },
      ],
    }
  ];

// Track online/offline status
  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    // Disable duplicate local phone modal
    setPhoneModalOpen(false);

    // Setup push notifications:
    // - On NATIVE app (Android): skip web push - native app uses DailyNotificationPlugin
    //   which sends notifications directly to the phone tray via Android AlarmManager.
    // - On WEB (browser): use Firebase Web Push (Chrome notifications).
    const setupNotifications = async () => {
      if (!user || !isOnline) return;
      if (isNative) {
        // Native Android: notifications handled by DailyNotificationPlugin.java
        // No web push needed - notifications go to phone tray automatically.
        return;
      }
      // Web only: Firebase web push (lazy-loaded to speed up initial boot)
      try {
        if (typeof Notification === 'undefined') return;
        const permission = await Notification.requestPermission();
        if (permission === 'granted') {
          const msgInstance = await getFirebaseMessaging();
          if (!msgInstance) return;
          const { getToken } = await import('firebase/messaging');
          const token = await getToken(msgInstance, { vapidKey: VAPID_KEY });
          if (token) {
            await updateDoc(doc(db, 'users', user.uid), { fcmToken: token });
          }
        }
      } catch (err) {
        console.error('Push notification setup failed:', err);
      }
    };
    setupNotifications();
  }, [user, isOnline, isNative]);

  // Only official BEU notifications are allowed.
  // Cancel all pending local notifications on native devices.
  useEffect(() => {
    if (isNative) {
      try {
        LocalNotifications.getPending().then(pending => {
          if (pending && pending.notifications && pending.notifications.length > 0) {
            LocalNotifications.cancel({ notifications: pending.notifications }).catch(() => {});
          }
        }).catch(() => {});
      } catch (e) {}
    }
  }, [isNative]);


  const handlePhoneSubmit = async (e) => {
    e.preventDefault();
    if (phone.length < 10) return;
    setIsUpdating(true);
    try { await updateProfileData({ phone }); setPhoneModalOpen(false); }
    catch (err) { console.error(err); } finally { setIsUpdating(false); }
  };

  useEffect(() => {
    if (Capacitor.isNativePlatform()) {
      if (timerActive) {
        AppBlocker.lockApp().catch(console.error);
      } else {
        AppBlocker.unlockApp().catch(console.error);
      }

      // Re-lock the app when returning from a whitelisted app
      const appStateListener = App.addListener('appStateChange', ({ isActive }) => {
        if (isActive && timerActive) {
          AppBlocker.lockApp().catch(console.error);
        }
      });

      return () => {
        appStateListener.then(listener => listener.remove());
      };
    }
  }, [timerActive, lockMode]);

  useEffect(() => {
    if (isNative) {
      LocalNotifications.requestPermissions().catch(console.error);
    }
  }, [isNative]);

  useEffect(() => {
    const scroller = document.getElementById('main-scroll-container');
    if (!scroller) return;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setShowScrollTop(scroller.scrollTop > 260);
        ticking = false;
      });
    };
    onScroll();
    scroller.addEventListener('scroll', onScroll, { passive: true });
    return () => scroller.removeEventListener('scroll', onScroll);
  }, [location.pathname, location.search]);

  const joinDate = user?.metadata?.creationTime 
    ? new Date(user.metadata.creationTime).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    : 'Recently';

  const HeaderTimer = () => {
    const { timerActive, timerTime } = useStudy();
    if (!timerActive || location.pathname === '/study') return null;
    const m = Math.floor((timerTime % 3600) / 60);
    const sec = timerTime % 60;
    return (
      <div 
        onClick={() => navigate('/study')}
        className="flex items-center gap-2 px-3 md:px-4 py-2 md:py-2.5 bg-slate-900 border border-slate-700 hover:border-blue-500/50 rounded-xl md:rounded-2xl cursor-pointer hover:bg-slate-800 transition-all shadow-lg active:scale-95 group animate-pulse"
      >
        <Timer size={14} className="text-blue-500 group-hover:text-white transition-colors" />
        <span className="text-xs font-bold text-white tabular-nums">
          {m.toString().padStart(2, '0')}:{sec.toString().padStart(2, '0')}
        </span>
      </div>
    );
  };

  const getPageTitle = (pathname) => {
    if (pathname === '/') return 'Home';
    if (pathname.includes('/study-resources')) return 'Study Resources';
    if (pathname.includes('/gate')) return 'GATE 2027';
    if (pathname.includes('/study')) return 'Study Zone';
    if (pathname.includes('/notes')) return 'B.Tech Notes';
    if (pathname.includes('/pyq')) return 'PYQ Papers';
    if (pathname.includes('/lecture-finder')) return 'Lecture Finder';
    if (pathname.includes('/syllabus')) return 'BEU Syllabus';
    if (pathname.includes('/cgpa')) return 'CGPA Calculator';
    if (pathname.includes('/ugeac-predictor')) return 'UGEAC Predictor';
    if (pathname.includes('/calculator')) return 'Calculator';
    if (pathname.includes('/achievements')) return 'Achievements';
    if (pathname.includes('/groups')) return 'Study Groups';
    if (pathname.includes('/timetable')) return 'BEU Timetable';
    if (pathname.includes('/attendance')) return 'BEU Attendance Tracker';
    if (pathname.includes('/extras')) return 'Personal Manager';
    if (pathname.includes('/calendar')) return 'Calendar';
    if (pathname.includes('/admin')) return 'Admin Panel';
    return 'ACB Hub';
  };
  const pageTitle = getPageTitle(location.pathname);

  const BottomNavItem = ({ to, icon: Icon, label }) => {
    const isActive = location.pathname === to || (to !== '/' && location.pathname.startsWith(to));
    return (
      <Link 
        to={to} 
        className="flex flex-col items-center justify-center gap-1 flex-1 py-2"
      >
        <div className={`p-1.5 rounded-xl transition-all ${isActive ? 'bg-blue-100 text-blue-600' : 'text-slate-400'}`}>
          <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
        </div>
        <span className={`text-xs font-semibold ${isActive ? 'text-blue-600' : 'text-slate-400'}`}>{label}</span>
      </Link>
    );
  };

  const MobileMenuLink = ({ to, icon: Icon, label }) => {
    const isActive = location.pathname === to || (to !== '/' && location.pathname.startsWith(to));
    return (
      <Link 
        to={to} 
        onClick={() => setMobileMenuOpen(false)}
        className={`flex items-center gap-3 px-4 py-3 rounded-2xl transition-all font-bold ${isActive ? 'bg-blue-600 text-white shadow-md shadow-blue-600/20' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'}`}
      >
        <div className={`${isActive ? 'text-white' : 'text-slate-400'}`}>
          {typeof Icon === 'function' ? <Icon size={18} /> : Icon}
        </div>
        <span className="text-xs uppercase tracking-wide font-bold">{label}</span>
      </Link>
    );
  };

  return (
    <div className={`flex flex-col h-[100dvh] min-h-[100dvh] w-full max-w-[100vw] ${
      isMobileScreen ? 'bg-[#f8fafc] bg-mesh-light text-slate-900' : 'bg-[#070b14] text-white'
    } overflow-x-clip overflow-y-hidden font-['Inter'] selection:bg-cyan-500/30 relative`}>
      <SEO 
        title={pageTitle} 
        url={window.location.href} 
      />

      {/* ── Global Full-Page Brand Film Video Background across ALL pages (Laptop & Tablet only) ── */}
      {!isMobileScreen && <BrandFilmBackground />}

      {/* Global Native Header (for Mobile Phone only - Sub-pages only; Home page has its own app header) */}
      {(isMobileApp || isMobileScreen) && !isHomePage && (
        <header className="bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-xs z-[200] shrink-0 sticky top-0 px-3 sm:px-4 py-2.5 flex items-center justify-between pt-[max(env(safe-area-inset-top,0px),0.625rem)] text-slate-900">
          <button
            onClick={() => {
              if (window.history.state && window.history.state.idx > 0) {
                navigate(-1);
              } else {
                navigate(isMobileApp ? '/hub?standalone=true' : '/');
              }
            }}
            className="min-w-[44px] min-h-[44px] rounded-xl bg-slate-100 text-slate-600 hover:bg-slate-200 transition-colors active:scale-95 flex items-center justify-center cursor-pointer"
            aria-label="Go Back"
          >
            <ChevronLeft size={20} strokeWidth={2.5} />
          </button>
          <div className="flex items-center justify-center">
            <span className="text-xs font-black text-slate-900 uppercase tracking-tight truncate px-2">{pageTitle}</span>
          </div>
          <div className="flex items-center gap-2">
            <HeaderTimer />
          </div>
        </header>
      )}

      {/* Top Header Navigation (Desktop Web, Laptop & Tablet) */}
      {!(isMobileApp || isMobileScreen) && (
        <header className="border-b border-white/10 shadow-[0_2px_15px_rgba(0,0,0,0.5)] z-[200] shrink-0 sticky top-0 transition-all pt-[max(env(safe-area-inset-top,0px),0px)] bg-slate-950/95 text-white">
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-cyan-500/80 to-transparent"></div>
          <div className="max-w-[1440px] mx-auto px-3 sm:px-4 md:px-8 py-2.5 sm:py-3 flex items-center justify-between">
            
            {/* Logo & Brand */}
            <div className="flex items-center gap-2 sm:gap-2.5 group cursor-pointer select-none" onClick={() => navigate('/')}>
              <div className="relative w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 rounded-xl p-0.5 bg-gradient-to-tr from-blue-600 via-indigo-500 to-blue-400 shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform shrink-0">
                <img src="/logo-acb.png?v=99" alt="Logo" className="w-full h-full object-cover rounded-[10px] bg-white" />
              </div>
              <div className="block min-w-0">
                <span className="font-heading font-black text-xs sm:text-sm md:text-base lg:text-lg tracking-tight uppercase leading-none block text-white">
                  Apna College <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Bihar</span>
                </span>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1.5 text-xs font-heading font-bold">
              <Link
                to="/"
                onClick={() => setActiveFeatureIndex(null)}
                className={`px-3 py-2 rounded-xl transition-colors ${
                  location.pathname === '/'
                    ? 'text-cyan-400 bg-white/10'
                    : 'text-slate-300 hover:text-cyan-400 hover:bg-white/10'
                }`}
              >
                Home
              </Link>

              {[
                {
                  id: 'beu',
                  label: 'BEU Material',
                  active: ['/notes', '/pyq', '/syllabus', '/cgpa', '/lecture-finder', '/attendance', '/timetable', '/notifications'].some((p) => location.pathname.startsWith(p)),
                  items: [
                    { name: 'Notes Hub', desc: 'Unit-wise B.Tech notes', path: '/notes', icon: <BookOpen size={15} /> },
                    { name: 'PYQ Papers', desc: '5+ years university papers', path: '/pyq', icon: <FileText size={15} /> },
                    { name: 'BEU Syllabus', desc: '1st to 8th sem curriculum', path: '/syllabus', icon: <Library size={15} /> },
                    { name: 'SGPA / CGPA', desc: '10-point credit calculator', path: '/cgpa', icon: <GraduationCap size={15} /> },
                    { name: 'Lecture Finder', desc: 'Syllabus-mapped videos', path: '/lecture-finder', icon: <Youtube size={15} /> },
                    { name: 'Attendance Tracker', desc: '75% attendance guard', path: '/attendance', icon: <UserCheck size={15} /> },
                    { name: 'Class Timetable', desc: 'Weekly branch routine', path: '/timetable', icon: <Calendar size={15} /> },
                    { name: 'BEU Notices', desc: 'Live university circulars', path: '/notifications', icon: <Bell size={15} /> },
                  ]
                },
                {
                  id: 'study',
                  label: 'Study',
                  active: ['/study', '/study-resources', '/groups', '/mentorship', '/calculator', '/blog', '/achievements'].some((p) => location.pathname.startsWith(p)),
                  items: [
                    { name: 'Focus Study Timer', desc: 'Pomodoro & session tracker', path: '/study', icon: <Timer size={15} /> },
                    { name: 'Study Resources', desc: 'Verified links & guides', path: '/study-resources', icon: <Link2 size={15} /> },
                    { name: 'Study Groups', desc: 'Peer study rooms', path: '/groups', icon: <Users size={15} /> },
                    { name: 'Senior Mentorship', desc: 'Free 1-on-1 guidance', path: '/mentorship', icon: <GraduationCap size={15} /> },
                    { name: 'Scientific Calc', desc: 'Engineering calculator', path: '/calculator', icon: <Calculator size={15} /> },
                    { name: 'Blog & Guidance', desc: 'Exam & career articles', path: '/blog', icon: <FileText size={15} /> },
                    { name: 'Achievements', desc: 'Badges & study streaks', path: '/achievements', icon: <Award size={15} /> },
                  ]
                },
                {
                  id: 'gate',
                  label: 'GATE 2027',
                  badge: 'NEW',
                  active: location.pathname.startsWith('/gate'),
                  items: [
                    { name: 'Syllabus & 30 Papers', desc: 'Revised 2027 PDFs + RA', path: '/gate?tab=syllabus', icon: <BookOpen size={15} /> },
                    { name: 'Previous Year Papers', desc: '2021–2026 QPs & Keys', path: '/gate?tab=pyqs', icon: <FileText size={15} /> },
                    { name: 'Pattern & 2-Paper', desc: 'MCQ/MSQ/NAT & combos', path: '/gate?tab=pattern', icon: <Library size={15} /> },
                    { name: 'Mock Tests & Dates', desc: '65-Q CBT simulator', path: '/gate?tab=mocks', icon: <Timer size={15} /> },
                    { name: 'Marks Calc & Tracker', desc: 'Score calc & checklist', path: '/gate?tab=calculator', icon: <Calculator size={15} /> },
                  ]
                },
                {
                  id: 'ugeac',
                  label: 'UGEAC',
                  active: ['/ugeac', '/compare-colleges', '/colleges'].some((p) => location.pathname.startsWith(p)),
                  items: [
                    { name: 'College Predictor', desc: 'BCECEB rank-based finder', path: '/ugeac-predictor?tab=finder', icon: <Send size={15} /> },
                    { name: 'Rank Predictor', desc: 'Percentile to rank tool', path: '/ugeac-predictor?tab=predictor', icon: <Calculator size={15} /> },
                    { name: 'Counselling Guide', desc: 'Step-by-step UGEAC help', path: '/ugeac-predictor?tab=guide', icon: <BookOpen size={15} /> },
                    { name: 'Compare Colleges', desc: 'Side-by-side comparison', path: '/compare-colleges', icon: <Send size={15} /> },
                    { name: '38+ Govt Colleges', desc: 'Official college directory', path: '/colleges', icon: <Building2 size={15} /> },
                    { name: 'UGEAC Info', desc: 'Eligibility & documents', path: '/ugeac-info', icon: <FileText size={15} /> },
                  ]
                }
              ].map((group) => {
                const isOpen = activeFeatureIndex === group.id;
                return (
                  <div
                    key={group.id}
                    className="relative"
                    onMouseEnter={() => setActiveFeatureIndex(group.id)}
                    onMouseLeave={() => setActiveFeatureIndex(null)}
                  >
                    <button
                      type="button"
                      onClick={() => setActiveFeatureIndex(isOpen ? null : group.id)}
                      className={`flex items-center gap-1.5 px-3 py-2 rounded-xl transition-colors text-xs font-heading font-bold cursor-pointer whitespace-nowrap ${
                        isOpen || group.active
                          ? 'bg-white/15 text-cyan-300 border border-cyan-400/30'
                          : 'text-slate-200 hover:text-cyan-400 hover:bg-white/10 border border-transparent'
                      }`}
                    >
                      <span>{group.label}</span>
                      {group.badge && (
                        <span className="px-1.5 py-0.5 rounded-full text-[9px] font-black bg-amber-500 text-slate-950">
                          {group.badge}
                        </span>
                      )}
                      <ChevronDown size={13} className={`transition-transform duration-150 ${isOpen ? 'rotate-180' : ''}`} />
                    </button>

                    {isOpen && (
                      <div className="absolute left-0 top-full pt-2 w-72 z-[2000]">
                        <div className="bg-slate-950/95 border border-white/15 rounded-2xl shadow-2xl p-2.5 text-white space-y-1">
                          {group.items.map((it) => (
                            <Link
                              key={it.name}
                              to={it.path}
                              onClick={() => setActiveFeatureIndex(null)}
                              className="flex items-start gap-2.5 p-2.5 rounded-xl hover:bg-white/10 text-slate-200 hover:text-cyan-400 transition-colors"
                            >
                              <span className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5">{it.icon}</span>
                              <div className="min-w-0">
                                <span className="text-xs font-heading font-bold block truncate">{it.name}</span>
                                <span className="text-[10px] text-slate-400 block truncate">{it.desc}</span>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* User Profile & Actions */}
            <div className="flex items-center gap-2.5 sm:gap-3">
              {!isNative && (
                <Link 
                  to="/download" 
                  className="hidden md:flex h-9 items-center gap-1.5 px-3 rounded-xl font-heading font-bold text-xs transition-all shadow-xs active:scale-95 shrink-0 bg-blue-500/20 hover:bg-blue-500/30 text-cyan-300 border border-blue-400/30"
                  title="Download Official Windows, Mac, Linux & Android Apps"
                >
                  <Download size={14} className="text-cyan-400" />
                  <span>Download App</span>
                </Link>
              )}

              {loading ? (
                <div className="w-5 h-5 border-2 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
              ) : user ? (
                <div className="flex items-center gap-2 md:gap-3">
                  <HeaderTimer />
                  
                  <div
                    className="relative"
                    onMouseEnter={() => setShowProfileMenu(true)}
                    onMouseLeave={() => setShowProfileMenu(false)}
                  >
                    <button 
                      onClick={() => setShowProfileMenu(!showProfileMenu)}
                      className="h-9 flex items-center gap-2 px-3 rounded-xl font-heading font-bold text-xs transition-all shadow-xs active:scale-95 group shrink-0 bg-white/10 hover:bg-white/20 border border-white/15 text-white"
                    >
                      <div className="w-5 h-5 rounded-lg overflow-hidden bg-slate-100">
                        <img src="/logo-acb.png?v=99" alt="Profile" className="w-full h-full object-cover" />
                      </div>
                      <span className="hidden sm:inline">My Profile</span>
                      <ChevronDown size={14} className={`transition-transform duration-200 ${showProfileMenu ? 'rotate-180' : ''}`} />
                    </button>

                    {showProfileMenu && (
                      <div className="absolute right-0 top-full pt-2 w-64 z-[2000]">
                        <div className="bg-white border border-slate-200 rounded-2xl shadow-2xl p-2 text-slate-900">
                          <div className="px-5 py-5 border-b border-slate-100 mb-2 text-center">
                            <div className="w-16 h-16 rounded-xl overflow-hidden mb-3 mx-auto border border-slate-100 shadow-md">
                              <img src="/logo-acb.png?v=99" alt="ACB" className="w-full h-full object-cover" />
                            </div>
                            <p className="text-xs font-bold text-blue-600 leading-none mb-1">ACB Official Account</p>
                            <p className="text-xs font-bold text-slate-900 truncate">{user.email}</p>
                            <div className="flex items-center justify-center gap-1 text-xs text-slate-500 mt-1.5 font-medium">
                              <Calendar size={12} className="text-blue-500" />
                              <span>Joined: <strong className="text-slate-900">{joinDate}</strong></span>
                            </div>
                          </div>
                          
                          <div className="p-2 space-y-1">
                            {isAdminUser && (
                              <Link 
                                to="/dashboard/admin"
                                onClick={() => setShowProfileMenu(false)}
                                className="flex items-center gap-3 w-full p-2.5 hover:bg-blue-50 text-blue-600 rounded-xl transition-all group"
                              >
                                <div className="p-2 bg-blue-50 group-hover:bg-blue-100 rounded-lg transition-colors">
                                  <Shield size={14} />
                                </div>
                                <span className="text-xs font-bold">Admin Panel</span>
                              </Link>
                            )}
                            
                            {!isNative && (
                              <button 
                                onClick={() => {
                                  setShowProfileMenu(false);
                                  setShowSupportModal(true);
                                }}
                                className="flex items-center gap-3 w-full p-2.5 hover:bg-blue-50 text-blue-600 rounded-xl transition-all group"
                              >
                                <div className="p-2 bg-blue-50 group-hover:bg-blue-100 rounded-lg transition-colors">
                                  <Award size={14} />
                                </div>
                                <span className="text-xs font-bold">Support Us / Donate</span>
                              </button>
                            )}

                            <button 
                              onClick={async () => {
                                setShowProfileMenu(false);
                                const shareData = {
                                  title: 'Apna College Bihar App - No More Distractions!',
                                  text: '📱 Padhai ke waqt Instagram/Reels se distract hote ho? Apna College Bihar App try karo! Isme "Strict Study Blocker" hai!\n\nSteps:\n1. App Download karke Dashboard me jao.\n2. Niche "Focus Mode" on karo.\n3. Timer set karo aur padhai shuru! (Baki saare apps block ho jayenge)\n\nSaare Notes aur PYQs bhi yahi milenge!\nDownload now: ',
                                  url: 'https://play.google.com/store/apps/details?id=com.apnacollegebihar.online&pcampaignid=web_share'
                                };
                                try {
                                  if (navigator.share) {
                                    await navigator.share(shareData);
                                  } else {
                                    await navigator.clipboard.writeText(shareData.text + " " + shareData.url);
                                    import('react-hot-toast').then(m => m.toast.success("App link copied to clipboard!"));
                                  }
                                } catch (err) {
                                  // console.log removed
                                }
                              }}
                              className="flex items-center gap-3 w-full p-2.5 hover:bg-emerald-50 text-slate-600 hover:text-emerald-600 rounded-xl transition-all group"
                            >
                              <div className="p-2 bg-slate-100 group-hover:bg-emerald-600/10 rounded-lg transition-colors">
                                <Send size={14} />
                              </div>
                              <span className="text-xs font-bold">Share App Link</span>
                            </button>

                            <button 
                              onClick={async () => {
                                setShowProfileMenu(false);
                                await logout();
                              }}
                              className="flex items-center gap-3 w-full p-2.5 hover:bg-red-50 text-slate-600 hover:text-red-600 rounded-xl transition-all group cursor-pointer"
                            >
                              <div className="p-2 bg-slate-100 group-hover:bg-red-600/10 rounded-lg transition-colors">
                                <LogOut size={14} />
                              </div>
                              <span className="text-xs font-bold">Logout Session</span>
                            </button>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2 sm:gap-3">
                  <HeaderTimer />

                  <Link 
                    to="/login" 
                    className="hidden sm:flex h-9 items-center px-3 font-heading font-bold text-xs transition-colors text-slate-300 hover:text-white"
                  >
                    Login
                  </Link>
                  <Link 
                    to="/signup" 
                    className="h-9 flex items-center px-4 bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white rounded-xl font-heading font-bold text-xs transition-all shadow-md active:scale-95 shrink-0"
                  >
                    Sign Up
                  </Link>
                </div>
              )}

              {/* Mobile Menu Hamburger */}
              <button 
                onClick={() => setMobileMenuOpen(true)} 
                className="w-11 h-11 min-w-[44px] min-h-[44px] flex xl:hidden items-center justify-center rounded-xl transition-all ml-1 shrink-0 active:scale-95 cursor-pointer text-white bg-white/10 hover:bg-white/20 border border-white/15"
                aria-label="Open Navigation Menu"
              >
                <Menu size={20} strokeWidth={2.2} />
              </button>
            </div>
          </div>
        </header>
      )}

      {/* Main Content Area */}
      <main id="main-scroll-container" className="flex-1 overflow-y-auto custom-scrollbar relative z-10 bg-transparent flex flex-col overscroll-y-contain scroll-pt-4">
        <div className={`w-full grow shrink-0 ${isMobileApp ? 'pb-8' : 'pb-28 md:pb-8'} min-h-[80vh] ${location.pathname === '/' ? '' : 'px-3 pt-3 sm:p-4 md:p-6 lg:p-8 max-w-7xl mx-auto'}`}>
          <React.Suspense fallback={
            <div className="flex flex-col items-center justify-center w-full h-[60vh]">
              <div className="w-10 h-10 border-4 border-slate-200 border-t-blue-600 rounded-full animate-spin"></div>
              <p className="text-xs font-bold text-slate-400 mt-4">Loading Module...</p>
            </div>
          }>
            <Outlet />
          </React.Suspense>
        </div>

        {/* Global Footer */}
        <Footer />
      </main>

      {/* Floating Scroll to Top Button (Clean contrast, zero overlap with WhatsApp/BottomNav) */}
      {showScrollTop && (
        <button
          type="button"
          onClick={() => {
            const scroller = document.getElementById('main-scroll-container');
            if (scroller) scroller.scrollTo({ top: 0, behavior: 'smooth' });
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          aria-label="Scroll to top"
          className="fixed bottom-[calc(4.85rem+env(safe-area-inset-bottom,0px))] left-4 md:left-auto md:bottom-24 md:right-7 z-[165] px-3.5 py-2.5 rounded-full bg-slate-900/95 hover:bg-cyan-600 text-white border border-cyan-400/50 shadow-xl flex items-center gap-1.5 text-xs font-black tracking-wide transition-all cursor-pointer active:scale-95"
        >
          <ArrowUp size={15} />
          <span>Top</span>
        </button>
      )}

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-[250] xl:hidden" onClick={() => setMobileMenuOpen(false)} />
      )}

      {/* Mobile Sidebar/Drawer (Slide from right) */}
      <aside className={`fixed inset-y-0 right-0 w-[85vw] max-w-xs sm:w-80 bg-white border-l border-slate-200 shadow-2xl z-[300] transform transition-transform duration-300 ease-in-out flex flex-col xl:hidden ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between px-4 sm:px-6 py-3.5 sm:py-5 border-b border-slate-100 bg-slate-50 pt-[max(env(safe-area-inset-top,0px),0.875rem)]">
          <span className="text-xs font-black text-slate-400 uppercase tracking-widest block leading-none">Navigation Menu</span>
          <button onClick={() => setMobileMenuOpen(false)} className="text-slate-400 hover:text-slate-900 bg-white w-10 h-10 min-w-[40px] min-h-[40px] flex items-center justify-center rounded-xl shadow-xs border border-slate-200 active:scale-95 cursor-pointer" aria-label="Close Navigation Menu">
            <X size={18} strokeWidth={2.5} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-6 custom-scrollbar">
          {isAdminUser && (
            <div className="px-1 pb-1">
              <Link
                to="/dashboard/admin"
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center gap-3 p-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl shadow-lg shadow-blue-500/25 active:scale-95 transition-all"
              >
                <div className="p-2 bg-white/20 rounded-xl text-cyan-200">
                  <Shield size={18} />
                </div>
                <div className="text-left">
                  <span className="text-xs font-black block uppercase tracking-wide">Admin Control Panel</span>
                  <span className="text-[10px] text-blue-100 font-medium">Access Governance &amp; Controls</span>
                </div>
              </Link>
            </div>
          )}

          {featureCategories.map((cat) => (
             <div key={cat.title}>
               <p className="px-4 text-xs font-bold text-slate-400 mb-3 flex items-center gap-2">
                 <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span> {cat.title}
               </p>
               <div className="space-y-1">
                 {cat.items.map(it => (
                    <MobileMenuLink key={it.name} to={it.path} icon={() => it.icon} label={it.name} />
                 ))}
               </div>
             </div>
          ))}

          {!isNative && (
            <div className="px-3 pt-4 border-t border-slate-100 space-y-2">
               <Link 
                 to="/download"
                 onClick={() => setMobileMenuOpen(false)}
                 className="flex items-center gap-3 w-full p-3 hover:bg-emerald-50 text-emerald-700 rounded-xl transition-all group border border-emerald-200 bg-emerald-50/60 shadow-xs"
               >
                  <div className="p-2 bg-white rounded-xl shadow-xs text-emerald-600">
                    <Download size={16} />
                  </div>
                  <div className="text-left">
                    <span className="text-xs font-bold block text-emerald-800">Download Android App</span>
                    <span className="text-xs text-emerald-600 font-medium">BEU Alerts & Fast Notes (v59)</span>
                  </div>
               </Link>

               <button 
                 onClick={() => {
                   setMobileMenuOpen(false);
                   setShowSupportModal(true);
                 }}
                 className="flex items-center gap-3 w-full p-3 hover:bg-rose-50 text-rose-600 rounded-xl transition-all group border border-rose-100 bg-rose-50/50"
               >
                  <div className="p-2 bg-white rounded-xl shadow-xs">
                    <Award size={16} className="text-rose-600" />
                  </div>
                  <div className="text-left">
                    <span className="text-xs font-bold block text-rose-700">Dil Se Support</span>
                    <span className="text-xs text-rose-500 font-medium">Keep 38 GECs Education Free</span>
                  </div>
               </button>
            </div>
          )}
        </div>

        <div className="p-4 border-t border-slate-100 bg-slate-50">
          <button onClick={async () => { setMobileMenuOpen(false); await logout(); }} className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-white hover:bg-red-50 text-slate-600 hover:text-red-600 rounded-xl transition-all font-bold text-xs shadow-sm border border-slate-200 cursor-pointer">
            <LogOut size={16} strokeWidth={2.5} /> Logout Session
          </button>
        </div>
      </aside>
      
      {/* Mobile Website Bottom Navigation Bar (hidden in App / Standalone mode) */}
      {!isMobileApp && !isStandaloneApp && (
        <MobileBottomNav 
          onOpenMenu={() => setMobileMenuOpen(true)} 
          onOpenProfile={() => setMobileProfileOpen(true)}
        />
      )}

      {/* ── Native Mobile Profile Bottom Sheet / Modal ── */}
      {mobileProfileOpen && (
        <div 
          className="fixed inset-0 z-[350] bg-slate-950/60 backdrop-blur-sm flex items-end justify-center md:hidden animate-fadeIn"
          onClick={() => setMobileProfileOpen(false)}
        >
          <div 
            className="w-full max-w-md bg-white rounded-t-3xl border-t border-slate-200/90 shadow-2xl p-5 pb-8 space-y-4 max-h-[85vh] overflow-y-auto custom-scrollbar animate-slideUp text-slate-900"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Sheet Handle */}
            <div className="w-12 h-1.5 bg-slate-300 rounded-full mx-auto -mt-1 mb-2"></div>

            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="text-xs font-black uppercase tracking-widest text-slate-400">My Account Profile</span>
              <button 
                onClick={() => setMobileProfileOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center active:scale-95"
                aria-label="Close Profile"
              >
                <X size={16} />
              </button>
            </div>

            {/* User Profile Header */}
            <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200/70">
              <div className="w-14 h-14 rounded-2xl p-0.5 bg-gradient-to-tr from-blue-600 to-cyan-400 shadow-md shrink-0">
                <div className="w-full h-full rounded-[14px] bg-white flex items-center justify-center font-black text-blue-600 text-xl font-heading">
                  {user?.displayName?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || 'E'}
                </div>
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="font-heading font-black text-sm text-slate-900 truncate">
                  {user?.displayName || 'Engineering Student'}
                </h3>
                <p className="text-xs font-semibold text-slate-500 truncate">{user?.email}</p>
                <div className="flex items-center gap-1.5 mt-1 text-[10px] font-bold text-blue-600">
                  <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                  <span>Active Session • Joined {joinDate}</span>
                </div>
              </div>
            </div>

            {/* Quick Actions List */}
            <div className="space-y-1.5 pt-1">
              {isAdminUser && (
                <Link
                  to="/dashboard/admin"
                  onClick={() => setMobileProfileOpen(false)}
                  className="flex items-center justify-between p-3 rounded-xl bg-blue-50 hover:bg-blue-100/70 border border-blue-200/80 text-blue-700 font-bold text-xs active:scale-[0.98] transition-all"
                >
                  <div className="flex items-center gap-2.5">
                    <Shield size={16} className="text-blue-600" />
                    <span>Admin Control Panel</span>
                  </div>
                  <ChevronDown size={14} className="-rotate-90 text-blue-400" />
                </Link>
              )}

              <Link
                to="/extras"
                onClick={() => setMobileProfileOpen(false)}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/80 text-slate-800 font-bold text-xs active:scale-[0.98] transition-all"
              >
                <div className="flex items-center gap-2.5">
                  <FileText size={16} className="text-indigo-600" />
                  <span>Personal Study Manager & Folders</span>
                </div>
                <ChevronDown size={14} className="-rotate-90 text-slate-400" />
              </Link>

              <Link
                to="/mentorship"
                onClick={() => setMobileProfileOpen(false)}
                className="flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/80 text-slate-800 font-bold text-xs active:scale-[0.98] transition-all"
              >
                <div className="flex items-center gap-2.5">
                  <GraduationCap size={16} className="text-emerald-600" />
                  <span>Free Senior Mentorship</span>
                </div>
                <ChevronDown size={14} className="-rotate-90 text-slate-400" />
              </Link>

              <button
                onClick={() => {
                  setMobileProfileOpen(false);
                  setMobileMenuOpen(true);
                }}
                className="w-full flex items-center justify-between p-3 rounded-xl bg-slate-50 hover:bg-slate-100 border border-slate-200/80 text-slate-800 font-bold text-xs active:scale-[0.98] transition-all"
              >
                <div className="flex items-center gap-2.5">
                  <Layers size={16} className="text-cyan-600" />
                  <span>All Academic Tools & Menu</span>
                </div>
                <ChevronDown size={14} className="-rotate-90 text-slate-400" />
              </button>

              <button
                onClick={() => {
                  setMobileProfileOpen(false);
                  setShowSupportModal(true);
                }}
                className="w-full flex items-center justify-between p-3 rounded-xl bg-rose-50 hover:bg-rose-100/70 border border-rose-200/70 text-rose-700 font-bold text-xs active:scale-[0.98] transition-all"
              >
                <div className="flex items-center gap-2.5">
                  <Heart size={16} className="text-rose-600 fill-rose-500/20" />
                  <span>Support Us / Donate (UPI)</span>
                </div>
                <ChevronDown size={14} className="-rotate-90 text-rose-400" />
              </button>
            </div>

            {/* Logout Button */}
            <div className="pt-2">
              <button
                onClick={async () => {
                  setMobileProfileOpen(false);
                  await logout();
                }}
                className="w-full flex items-center justify-center gap-2 p-3.5 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200/80 rounded-2xl font-bold text-xs active:scale-[0.98] transition-all cursor-pointer"
              >
                <LogOut size={16} />
                <span>Log Out of Account</span>
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* Verification Modal */}
      {isPhoneModalOpen && isOnline && <div className="fixed inset-0 z-[400] flex items-center justify-center p-6 bg-slate-50/80 backdrop-blur-xl"><div className="w-full max-w-md bg-white border border-slate-200 rounded-2xl p-8 text-center space-y-6 shadow-2xl relative overflow-hidden"><div className="inline-flex p-4 bg-blue-600/20 text-blue-500 rounded-2xl"><Shield size={32} /></div><h2 className="text-2xl font-bold text-slate-900 tracking-tight">Security Update</h2><p className="text-slate-500 text-sm">Please link your active mobile number to secure your college portal access.</p><form onSubmit={handlePhoneSubmit} className="space-y-4"><div className="flex gap-2"><div className="bg-slate-100 px-4 py-3 rounded-xl text-xs font-bold flex items-center">+91</div><input type="tel" maxLength={10} value={phone} onChange={(e) => setPhone(e.target.value.replace(/\D/g, ''))} placeholder="10-digit mobile number" className="flex-1 bg-slate-100 rounded-xl p-3 text-sm font-semibold outline-none" /></div><button type="submit" className="w-full py-3.5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-sm transition-all shadow-md">Save & Continue</button></form></div></div>}

      {/* Support / Payment Scanner Modal (Frontend Only) */}
      {showSupportModal && !isNative && (
        <div className="fixed inset-0 z-[5000] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl relative overflow-hidden flex flex-col animate-in zoom-in-95 duration-200">
            <div className="bg-gradient-to-r from-indigo-600 to-blue-600 p-6 text-center relative">
              <button 
                onClick={() => setShowSupportModal(false)}
                className="absolute top-4 right-4 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 p-2 rounded-xl transition-colors"
              >
                <X size={16} strokeWidth={3} />
              </button>
              <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mx-auto mb-3 shadow-inner">
                <Award size={28} className="text-white" />
              </div>
              <h3 className="text-lg font-bold text-white mb-1">Support Our Team</h3>
              <p className="text-indigo-100 text-xs font-medium">Help us pay server bills!</p>
            </div>
            
            <div className="p-6 flex flex-col items-center">
              <div className="text-xs text-slate-500 text-center font-medium mb-6 leading-relaxed space-y-2">
                <p>Apna College Bihar is a 100% free platform built by students, for students. We provide notes, PYQs, important questions, study materials, and exam resources to help thousands of students prepare better.</p>
                <p>Maintaining our servers, website, and developing new features requires continuous support. If our platform has helped you in any way, please consider making a small contribution.</p>
              </div>
              
              <div className="p-2 bg-slate-50 border-2 border-dashed border-indigo-200 rounded-2xl mb-4">
                <div className="w-48 h-48 bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden relative group flex items-center justify-center flex-col gap-2">
                  <img 
                    src="/scanner-qr.jpg" 
                    alt="Payment QR Code" 
                    onError={(e) => {
                      e.target.style.display = 'none';
                      e.target.nextSibling.style.display = 'flex';
                    }}
                    className="w-full h-full object-contain p-2"
                  />
                  <div className="absolute inset-0 bg-slate-100 flex flex-col items-center justify-center hidden">
                    <span className="text-xs font-bold text-slate-400">QR Code Image</span>
                    <span className="text-xs text-slate-400">(Place scanner-qr.jpg in public folder)</span>
                  </div>
                </div>
              </div>

              <div 
                className="bg-indigo-50/70 hover:bg-indigo-100/60 border border-indigo-200/80 px-4 py-3 rounded-2xl w-full flex items-center justify-between group cursor-pointer transition-all shadow-xs" 
                onClick={() => {
                  navigator.clipboard.writeText("apnacollegebihar@slc");
                  toast.success("UPI ID Copied! ✅");
                }}
              >
                <div className="text-left">
                  <p className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-0.5">UPI ID (Tap to Copy)</p>
                  <p className="text-sm font-[900] text-slate-900 font-mono">apnacollegebihar@slc</p>
                </div>
                <button
                  type="button"
                  className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-black uppercase tracking-wider flex items-center gap-1.5 transition-all shadow-sm group-hover:scale-105 cursor-pointer"
                >
                  <Copy size={13} strokeWidth={2.5} /> Copy
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
