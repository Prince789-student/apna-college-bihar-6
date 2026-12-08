import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../firebase';
import SEO from '../components/SEO';
import GateMockSimulator from '../components/GateMockSimulator';
import { GATE_2027_DATA } from '../data/gate2027Data';
import useScrollToTop from '../hooks/useScrollToTop';
import {
  GraduationCap, FileText, Download, ExternalLink, Search,
  Calendar, Award, Calculator, CheckCircle2, Layers, Sparkles,
  BookOpen, Clock, ShieldCheck, ArrowRight, RotateCcw, ChevronDown, ChevronUp,
  X, Maximize2, Minimize2, Play
} from 'lucide-react';

const TABS = [
  { id: 'syllabus', label: 'Syllabus & Papers', icon: BookOpen },
  { id: 'pyqs', label: 'Previous Year Papers', icon: FileText },
  { id: 'pattern', label: 'Pattern & 2-Paper', icon: Layers },
  { id: 'mocks', label: 'Mock Tests & Dates', icon: Calendar },
  { id: 'calculator', label: 'Marks Calc & Tracker', icon: Calculator },
];

const BRANCH_FILTERS = ['All', 'CSE / IT', 'ECE / EE', 'Mechanical', 'Civil', 'Chemical / Bio'];

const PREP_STORAGE_KEY = 'acb_gate_2027_prep_tracker_v1';

export default function GateHub() {
  const [searchParams, setSearchParams] = useSearchParams();
  const urlTab = searchParams.get('tab');
  const initialTab = TABS.some((t) => t.id === urlTab) ? urlTab : 'syllabus';
  const [activeTab, setActiveTabState] = useState(initialTab);

  useEffect(() => {
    if (urlTab && TABS.some((t) => t.id === urlTab)) {
      setActiveTabState(urlTab);
      setActiveMockTest(null);
    }
  }, [urlTab]);

  const setActiveTab = useCallback((nextTab) => {
    setActiveTabState(nextTab);
    setSearchParams((prev) => {
      const p = new URLSearchParams(prev);
      p.set('tab', nextTab);
      return p;
    }, { replace: true });
  }, [setSearchParams]);

  const [searchQuery, setSearchQuery] = useState('');
  const [branchFilter, setBranchFilter] = useState('All');
  const [selectedYear, setSelectedYear] = useState('2026');
  const [pyqSearch, setPyqSearch] = useState('');
  const [selectedPrimaryPaper, setSelectedPrimaryPaper] = useState('CS');
  const [expandedSectional, setExpandedSectional] = useState('XE');
  const [activeMockTest, setActiveMockTest] = useState(() => {
    try {
      const saved = sessionStorage.getItem('gate_active_mock');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [adminNotice, setAdminNotice] = useState('');

  useEffect(() => {
    try {
      if (activeMockTest) {
        sessionStorage.setItem('gate_active_mock', JSON.stringify(activeMockTest));
      } else {
        sessionStorage.removeItem('gate_active_mock');
      }
    } catch {}
  }, [activeMockTest]);

  useEffect(() => {
    getDoc(doc(db, 'gateSettings', 'config'))
      .then((snap) => {
        if (snap.exists() && snap.data()?.notice) {
          setAdminNotice(snap.data().notice);
        }
      })
      .catch(() => {});
  }, []);

  // Keep browser Back button closing the mock test while staying on the same tab
  useEffect(() => {
    if (!activeMockTest) return;
    window.history.pushState({ gateMockOpen: true, tab: activeTab }, '');
    const handlePop = () => {
      setActiveMockTest(null);
    };
    window.addEventListener('popstate', handlePop);
    return () => window.removeEventListener('popstate', handlePop);
  }, [activeMockTest, activeTab]);

  const closeMockTest = useCallback(() => {
    setActiveMockTest(null);
    if (window.history.state?.gateMockOpen) {
      window.history.back();
    }
  }, []);

  // Marks Calculator State
  const [mcq1Correct, setMcq1Correct] = useState('');
  const [mcq1Wrong, setMcq1Wrong] = useState('');
  const [mcq2Correct, setMcq2Correct] = useState('');
  const [mcq2Wrong, setMcq2Wrong] = useState('');
  const [nonNeg1Correct, setNonNeg1Correct] = useState('');
  const [nonNeg2Correct, setNonNeg2Correct] = useState('');

  // Prep Tracker State (persisted in localStorage)
  const [prepState, setPrepState] = useState(() => {
    try {
      const saved = localStorage.getItem(PREP_STORAGE_KEY);
      return saved ? JSON.parse(saved) : { targetPaper: 'CS', completedItems: {} };
    } catch {
      return { targetPaper: 'CS', completedItems: {} };
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(PREP_STORAGE_KEY, JSON.stringify(prepState));
    } catch {
      // ignore storage errors
    }
  }, [prepState]);

  useScrollToTop([activeTab, activeMockTest]);

  const { meta, papers, sectionalPapers, pyqsByYear, importantDates, pattern } = GATE_2027_DATA;
  const pyqYears = useMemo(() => Object.keys(pyqsByYear).sort((a, b) => Number(b) - Number(a)), [pyqsByYear]);

  const filteredPapers = useMemo(() => {
    return papers.filter((p) => {
      const matchesBranch = branchFilter === 'All' || p.branchGroup === branchFilter;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery = !q || p.code.toLowerCase().includes(q) || p.name.toLowerCase().includes(q);
      return matchesBranch && matchesQuery;
    });
  }, [papers, branchFilter, searchQuery]);

  const filteredPyqs = useMemo(() => {
    const list = pyqsByYear[selectedYear] || [];
    const q = pyqSearch.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (item) =>
        item.code.toLowerCase().includes(q) ||
        (item.name && item.name.toLowerCase().includes(q))
    );
  }, [pyqsByYear, selectedYear, pyqSearch]);

  const primaryPaperObj = useMemo(
    () => papers.find((p) => p.code === selectedPrimaryPaper) || papers[0],
    [papers, selectedPrimaryPaper]
  );

  // Marks calculation
  const marksSummary = useMemo(() => {
    const m1c = Math.max(0, Number(mcq1Correct) || 0);
    const m1w = Math.max(0, Number(mcq1Wrong) || 0);
    const m2c = Math.max(0, Number(mcq2Correct) || 0);
    const m2w = Math.max(0, Number(mcq2Wrong) || 0);
    const n1c = Math.max(0, Number(nonNeg1Correct) || 0);
    const n2c = Math.max(0, Number(nonNeg2Correct) || 0);

    const positive = m1c * 1 + m2c * 2 + n1c * 1 + n2c * 2;
    const negative = m1w * (1 / 3) + m2w * (2 / 3);
    const net = positive - negative;
    const totalAttempted = m1c + m1w + m2c + m2w + n1c + n2c;

    return {
      positive: positive.toFixed(2),
      negative: negative.toFixed(2),
      net: net.toFixed(2),
      totalAttempted,
    };
  }, [mcq1Correct, mcq1Wrong, mcq2Correct, mcq2Wrong, nonNeg1Correct, nonNeg2Correct]);

  const togglePrepItem = (key) => {
    setPrepState((prev) => ({
      ...prev,
      completedItems: {
        ...prev.completedItems,
        [key]: !prev.completedItems[key],
      },
    }));
  };

  const prepChecklistItems = [
    { id: 'ga_syl', label: 'Download & review General Aptitude (15 Marks) Syllabus' },
    { id: 'core_syl', label: `Download & review ${prepState.targetPaper} Core Syllabus PDF` },
    { id: 'pyq_2026', label: `Solve ${prepState.targetPaper} GATE 2026 Question Paper & Verify Key` },
    { id: 'pyq_2025', label: `Solve ${prepState.targetPaper} GATE 2025 Question Paper & Verify Key` },
    { id: 'pyq_2024', label: `Solve ${prepState.targetPaper} GATE 2024 Question Paper & Verify Key` },
    { id: 'pyq_2023', label: `Solve ${prepState.targetPaper} GATE 2023 Question Paper & Verify Key` },
    { id: 'mock_test', label: `Attempt Official TCS iON Mock Test for ${prepState.targetPaper}` },
    { id: 'two_paper', label: 'Check Permitted Two-Paper Combination & Eligibility' },
  ];

  const completedCount = prepChecklistItems.filter((item) => prepState.completedItems[`${prepState.targetPaper}_${item.id}`]).length;

  // Render native CBT Mock Test Simulator in-place (replaces GateHub body so zero text bleeds through & BrandFilmBackground shines behind it)
  if (activeMockTest) {
    return (
      <>
        <SEO
          title={`${activeMockTest.code} Mock Test | GATE 2027 | Apna College Bihar`}
          description={`Practice ${activeMockTest.name} (${activeMockTest.code}) 65-question GATE 2027 CBT Mock Test inside Apna College Bihar.`}
        />
        <GateMockSimulator paper={activeMockTest} onClose={closeMockTest} />
      </>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-4 pb-24 space-y-6 animate-in fade-in duration-300 overflow-x-clip">
      <SEO
        title="GATE 2027 Preparation Hub | Syllabus, PYQs (2021–2026), Mock Tests | Apna College Bihar"
        description="Complete GATE 2027 (IIT Madras) hub for B.Tech students: all 30 paper syllabi, 2021-2026 previous year question papers & answer keys, two-paper combinations, official mock tests, and marks calculator."
      />

      {adminNotice && (
        <div className="rounded-2xl bg-amber-500/15 border border-amber-400/30 px-4 py-3 text-xs font-bold text-amber-200 flex items-center gap-2">
          <Sparkles size={15} className="text-amber-400 shrink-0" />
          <span>{adminNotice}</span>
        </div>
      )}

      {/* Hero Header (Full on /gate, Compact when a specific ?tab= feature is opened) */}
      {urlTab ? (
        <section className="rounded-2xl bg-slate-950 md:bg-black/45 text-white border border-slate-800 md:border-white/15 px-4 py-3.5 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2 rounded-xl bg-amber-500/15 border border-amber-400/30 text-amber-300 shrink-0">
              <GraduationCap size={18} />
            </div>
            <div className="min-w-0">
              <h1 className="text-base sm:text-lg font-black text-white truncate">
                {TABS.find((t) => t.id === activeTab)?.label || 'GATE 2027'}
              </h1>
              <p className="text-[11px] text-slate-400 truncate">
                GATE 2027 • {meta.organizingInstitute} • Exam: {meta.examDates}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <Link
              to="/gate"
              className="min-h-[36px] px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold text-xs flex items-center gap-1.5 transition-colors"
            >
              <span>All GATE Features</span>
            </Link>
            <a
              href={meta.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[36px] px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition-colors"
            >
              <span>Official</span>
              <ExternalLink size={12} />
            </a>
            <a
              href={meta.brochureUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[36px] px-3 py-1.5 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-400/30 font-bold text-xs flex items-center gap-1.5 transition-colors"
            >
              <Download size={12} />
              <span>Brochure</span>
            </a>
          </div>
        </section>
      ) : (
        <section className="relative overflow-hidden rounded-3xl bg-slate-950 md:bg-black/45 text-white border border-slate-800 md:border-white/15 p-5 sm:p-8 shadow-xl">
          <div className="absolute -top-24 -right-24 w-72 h-72 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/15 border border-amber-400/30 text-amber-300 text-xs font-bold">
                <GraduationCap size={14} />
                <span>GATE 2027 • Organizing Institute: {meta.organizingInstitute}</span>
              </div>
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-white">
                GATE 2027 Study &amp; Exam Hub
              </h1>
              <p className="text-sm text-slate-300 leading-relaxed">
                Official revised syllabi for all 30 test papers (including new Robotics &amp; Automation),
                previous year papers &amp; answer keys (2021–2026), official mock tests, two-paper combinations, and marks calculator.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-1 text-xs text-slate-300">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">
                  <Calendar size={13} className="text-cyan-400" />
                  Exam: {meta.examDates}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/5 border border-white/10">
                  <Award size={13} className="text-emerald-400" />
                  Result: {meta.resultDate}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:flex sm:flex-wrap lg:flex-col gap-2.5 shrink-0">
              <a
                href={meta.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <span>Official GATE 2027</span>
                <ExternalLink size={14} />
              </a>
              <a
                href={meta.goapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <span>GOAPS Portal</span>
                <ExternalLink size={14} />
              </a>
              <a
                href={meta.brochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-300 border border-cyan-400/30 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <Download size={14} />
                <span>Info Brochure PDF</span>
              </a>
              <a
                href={meta.gaSyllabusUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] px-4 py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <FileText size={14} />
                <span>GA Syllabus (15M)</span>
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Navigation Tabs (Only shown on /gate landing, hidden when a specific ?tab= feature is opened) */}
      {!urlTab && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {TABS.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`min-h-[44px] px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap flex items-center gap-2 transition-all cursor-pointer border ${
                  active
                    ? 'bg-slate-900 md:bg-cyan-600 text-white border-slate-900 md:border-cyan-400 shadow-md'
                    : 'bg-white md:bg-black/35 text-slate-600 md:text-slate-200 border-slate-200 md:border-white/15 hover:bg-slate-50 md:hover:bg-white/10 hover:text-slate-900 md:hover:text-white'
                }`}
              >
                <Icon size={15} className={active ? 'text-cyan-400' : 'text-slate-400'} />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      )}

      {/* TAB 1: SYLLABUS & ALL 30 PAPERS */}
      {activeTab === 'syllabus' && (
        <div className="space-y-6">
          {/* Search & Branch Filter */}
          <div className="bg-white md:bg-black/35 border border-slate-200 md:border-white/15 rounded-2xl p-4 space-y-4 shadow-sm">
            <div className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search paper by code or name (e.g. CS, DA, EC, EE, ME, CE, RA)..."
                  className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl border border-slate-200 md:border-white/15 bg-white md:bg-black/45 text-sm text-slate-900 md:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500"
                />
              </div>
              <Link
                to="/study"
                className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-100 md:bg-white/10 hover:bg-slate-200 md:hover:bg-white/20 text-slate-800 md:text-white border border-transparent md:border-white/15 text-xs font-bold flex items-center justify-center gap-2 transition-colors shrink-0"
              >
                <Clock size={14} className="text-cyan-600 md:text-cyan-400" />
                <span>Open Focus Study Timer</span>
              </Link>
            </div>

            <div className="flex flex-wrap gap-2">
              {BRANCH_FILTERS.map((branch) => (
                <button
                  key={branch}
                  onClick={() => setBranchFilter(branch)}
                  className={`min-h-[36px] px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    branchFilter === branch
                      ? 'bg-cyan-600 text-white'
                      : 'bg-slate-100 md:bg-white/10 text-slate-600 md:text-slate-200 hover:bg-slate-200 md:hover:bg-white/20'
                  }`}
                >
                  {branch}
                </button>
              ))}
            </div>
          </div>

          {/* Papers Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredPapers.map((paper) => (
              <div
                key={paper.code}
                className="bg-white md:bg-black/35 border border-slate-200 md:border-white/15 rounded-2xl p-4 flex flex-col justify-between gap-4 hover:border-cyan-400/60 hover:shadow-md transition-all md:text-white"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-lg bg-slate-900 md:bg-cyan-500/20 md:border md:border-cyan-400/30 text-white md:text-cyan-300 text-xs font-black tracking-wide">
                        {paper.code}
                      </span>
                      {paper.isNew && (
                        <span className="px-2 py-0.5 rounded-md bg-emerald-100 md:bg-emerald-500/20 text-emerald-700 md:text-emerald-300 text-[10px] font-black uppercase">
                          New 2027
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] font-semibold text-slate-500 md:text-slate-300">{paper.branchGroup}</span>
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 md:text-white leading-snug">{paper.name}</h3>
                  {paper.twoPaperOptions?.length > 0 && (
                    <p className="text-[11px] text-slate-500 md:text-slate-300">
                      2nd Paper Options: <span className="font-semibold text-slate-700 md:text-cyan-300">{paper.twoPaperOptions.join(', ')}</span>
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 pt-2 border-t border-slate-100 md:border-white/10">
                  <a
                    href={paper.syllabusUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 min-h-[44px] px-3 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Download size={14} />
                    <span>Syllabus PDF</span>
                  </a>
                  {paper.mockTests?.[0] && (
                    <button
                      type="button"
                      onClick={() => {
                        setActiveMockTest({
                          code: paper.code,
                          name: paper.mockTests[0].label || paper.name,
                          url: paper.mockTests[0].url,
                        });
                      }}
                      className="min-h-[44px] px-3 py-2 rounded-xl bg-slate-100 md:bg-white/10 hover:bg-slate-200 md:hover:bg-white/20 text-slate-800 md:text-white border border-transparent md:border-white/15 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      title="Open Mock Test Inside Website"
                    >
                      <Play size={13} className="text-cyan-600 md:text-cyan-400" />
                      <span>Mock</span>
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>

          {filteredPapers.length === 0 && (
            <div className="text-center py-12 bg-white md:bg-black/35 border border-slate-200 md:border-white/15 rounded-2xl">
              <p className="text-sm font-bold text-slate-600 md:text-slate-300">No GATE paper matched "{searchQuery}"</p>
            </div>
          )}

          {/* Sectional Papers (XE / XH / XL) */}
          <div className="bg-white md:bg-black/35 border border-slate-200 md:border-white/15 rounded-2xl p-5 space-y-4 md:text-white">
            <div>
              <h2 className="text-base font-black text-slate-900 md:text-white">Sectional Syllabi (XE, XH &amp; XL)</h2>
              <p className="text-xs text-slate-500 md:text-slate-300 mt-0.5">
                Download individual section PDFs for Engineering Sciences (XE), Humanities (XH), and Life Sciences (XL).
              </p>
            </div>
            <div className="flex gap-2">
              {['XE', 'XH', 'XL'].map((grp) => (
                <button
                  key={grp}
                  onClick={() => setExpandedSectional(expandedSectional === grp ? '' : grp)}
                  className={`min-h-[40px] px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer border transition-colors ${
                    expandedSectional === grp
                      ? 'bg-slate-900 md:bg-cyan-600 text-white border-slate-900 md:border-cyan-400'
                      : 'bg-slate-50 md:bg-white/10 text-slate-700 md:text-slate-200 border-slate-200 md:border-white/15 hover:bg-slate-100 md:hover:bg-white/20'
                  }`}
                >
                  <span>{grp} Sections ({sectionalPapers[grp]?.length || 0})</span>
                  {expandedSectional === grp ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                </button>
              ))}
            </div>

            {expandedSectional && sectionalPapers[expandedSectional] && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 pt-2">
                {sectionalPapers[expandedSectional].map((sec) => (
                  <a
                    key={sec.code}
                    href={sec.syllabusUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[44px] p-3 rounded-xl border border-slate-200 md:border-white/15 bg-white md:bg-black/30 hover:border-cyan-500 hover:bg-cyan-50/30 md:hover:bg-white/10 flex items-center justify-between gap-2 transition-colors"
                  >
                    <div className="min-w-0">
                      <span className="text-xs font-black text-cyan-700 md:text-cyan-300">{sec.code}</span>
                      <p className="text-xs font-semibold text-slate-800 md:text-white truncate">{sec.name}</p>
                    </div>
                    <Download size={14} className="text-slate-400 md:text-cyan-400 shrink-0" />
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: PREVIOUS YEAR QUESTION PAPERS (2021-2026) */}
      {activeTab === 'pyqs' && (
        <div className="space-y-5">
          {/* Sample QP Highlight for Robotics & Automation */}
          <div className="bg-emerald-50 md:bg-emerald-950/50 border border-emerald-200 md:border-emerald-400/30 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-600 text-white shrink-0">
                <Sparkles size={18} />
              </div>
              <div>
                <h3 className="text-sm font-black text-emerald-950 md:text-emerald-200">New Paper: Robotics &amp; Automation (RA) Sample QP</h3>
                <p className="text-xs text-emerald-800 md:text-emerald-300/90 mt-0.5">
                  Official IIT Madras sample question paper for the newly introduced RA paper in GATE 2027.
                </p>
              </div>
            </div>
            <a
              href="https://gate2027.iitm.ac.in/static/doc/sample-question-paper/RoboticsAutomation-SampleQP.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[44px] px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-2 shrink-0 transition-colors"
            >
              <Download size={14} />
              <span>Download RA Sample QP</span>
            </a>
          </div>

          {/* Year Selector & Search */}
          <div className="bg-white md:bg-black/35 border border-slate-200 md:border-white/15 rounded-2xl p-4 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold text-slate-500 md:text-slate-300 mr-1">Select Year:</span>
              {pyqYears.map((yr) => (
                <button
                  key={yr}
                  onClick={() => setSelectedYear(yr)}
                  className={`min-h-[40px] px-4 py-1.5 rounded-xl text-xs font-black cursor-pointer transition-colors ${
                    selectedYear === yr
                      ? 'bg-slate-900 md:bg-cyan-600 text-white shadow-sm'
                      : 'bg-slate-100 md:bg-white/10 text-slate-700 md:text-slate-200 hover:bg-slate-200 md:hover:bg-white/20'
                  }`}
                >
                  GATE {yr}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={pyqSearch}
                onChange={(e) => setPyqSearch(e.target.value)}
                placeholder={`Filter ${selectedYear} papers by code or subject (e.g. CS, EC, EE, ME, CE)...`}
                className="w-full min-h-[44px] pl-10 pr-4 py-2 rounded-xl border border-slate-200 md:border-white/15 bg-white md:bg-black/45 text-sm text-slate-900 md:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/30 focus:border-cyan-500"
              />
            </div>
          </div>

          {/* PYQ List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredPyqs.map((item) => (
              <div
                key={`${selectedYear}-${item.code}`}
                className="bg-white md:bg-black/35 border border-slate-200 md:border-white/15 rounded-2xl p-4 flex items-center justify-between gap-3 hover:border-cyan-400/60 transition-colors"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-slate-900 md:bg-cyan-500/20 md:border md:border-cyan-400/30 text-white md:text-cyan-300 text-xs font-black">
                      {item.code}
                    </span>
                    <span className="text-xs font-bold text-slate-500 md:text-slate-300">GATE {selectedYear}</span>
                  </div>
                  <p className="text-sm font-bold text-slate-900 md:text-white truncate mt-1">
                    {item.name !== item.code ? item.name : `${item.code} Question Paper`}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {item.qpUrl && (
                    <a
                      href={item.qpUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-3 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <Download size={13} />
                      <span>QP</span>
                    </a>
                  )}
                  {item.keyUrl && (
                    <a
                      href={item.keyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[44px] px-3 py-2 rounded-xl bg-slate-100 md:bg-white/10 hover:bg-slate-200 md:hover:bg-white/20 text-slate-800 md:text-white border border-transparent md:border-white/15 text-xs font-bold flex items-center gap-1.5 transition-colors"
                    >
                      <CheckCircle2 size={13} className="text-emerald-600 md:text-emerald-400" />
                      <span>Key</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: EXAM PATTERN & TWO-PAPER COMBINATIONS */}
      {activeTab === 'pattern' && (
        <div className="space-y-6">
          {/* Quick Pattern Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: 'Exam Mode', value: 'CBT (Online)' },
              { label: 'Duration', value: '3 Hours' },
              { label: 'Total Questions', value: '65 Questions' },
              { label: 'Total Marks', value: '100 Marks' },
            ].map((stat) => (
              <div key={stat.label} className="bg-white md:bg-black/35 border border-slate-200 md:border-white/15 rounded-2xl p-4">
                <p className="text-xs font-semibold text-slate-500 md:text-slate-300">{stat.label}</p>
                <p className="text-lg font-black text-slate-900 md:text-white mt-1">{stat.value}</p>
              </div>
            ))}
          </div>

          {/* Question Types & Negative Marking */}
          <div className="bg-white md:bg-black/35 border border-slate-200 md:border-white/15 rounded-2xl p-5 space-y-4">
            <h2 className="text-base font-black text-slate-900 md:text-white">Question Types &amp; Negative Marking</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {pattern.questionTypes.map((qt) => (
                <div key={qt.type} className="p-4 rounded-xl bg-slate-50 md:bg-black/35 border border-slate-200 md:border-white/10 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-black text-slate-900 md:text-white">{qt.type}</h3>
                    <span className="px-2 py-0.5 rounded bg-cyan-100 md:bg-cyan-500/20 text-cyan-800 md:text-cyan-300 text-[11px] font-bold">{qt.marks}</span>
                  </div>
                  <p className="text-xs text-slate-600 md:text-slate-300 leading-relaxed">{qt.negative}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Marks Distribution */}
          <div className="bg-white md:bg-black/35 border border-slate-200 md:border-white/15 rounded-2xl p-5 space-y-3">
            <h2 className="text-base font-black text-slate-900 md:text-white">Marks Distribution (100 Marks)</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-slate-200 md:border-white/15 text-slate-500 md:text-slate-300">
                    <th className="py-2.5 pr-4 font-bold">Paper Group</th>
                    <th className="py-2.5 px-3 font-bold">General Aptitude</th>
                    <th className="py-2.5 px-3 font-bold">Engg. Maths</th>
                    <th className="py-2.5 px-3 font-bold">Core Subject</th>
                    <th className="py-2.5 pl-3 font-bold">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 md:divide-white/10">
                  {pattern.marksDistribution.map((row) => (
                    <tr key={row.group}>
                      <td className="py-3 pr-4 font-semibold text-slate-800 md:text-white">{row.group}</td>
                      <td className="py-3 px-3 text-slate-700 md:text-slate-300">{row.ga}</td>
                      <td className="py-3 px-3 text-slate-700 md:text-slate-300">{row.math}</td>
                      <td className="py-3 px-3 text-slate-700 md:text-slate-300">{row.core}</td>
                      <td className="py-3 pl-3 font-black text-slate-900 md:text-cyan-300">{row.total}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Interactive Two-Paper Combination Checker */}
          <div className="bg-white md:bg-black/35 border border-slate-200 md:border-white/15 rounded-2xl p-5 space-y-4">
            <div>
              <h2 className="text-base font-black text-slate-900 md:text-white">Two-Paper Combination Checker</h2>
              <p className="text-xs text-slate-500 md:text-slate-300 mt-0.5">
                Select your Primary Paper to see which Secondary Papers are permitted in GATE 2027.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
              <select
                value={selectedPrimaryPaper}
                onChange={(e) => setSelectedPrimaryPaper(e.target.value)}
                className="min-h-[44px] px-3 py-2 rounded-xl border border-slate-200 md:border-white/15 text-sm font-bold text-slate-900 md:text-white bg-white md:bg-black/45 focus:outline-none focus:ring-2 focus:ring-cyan-500/30"
              >
                {papers.map((p) => (
                  <option key={p.code} value={p.code} className="text-slate-900 bg-white">
                    {p.code} — {p.name}
                  </option>
                ))}
              </select>
              <ArrowRight size={18} className="text-slate-400 hidden sm:block" />
              <div className="flex flex-wrap gap-2">
                {primaryPaperObj?.twoPaperOptions?.length > 0 ? (
                  primaryPaperObj.twoPaperOptions.map((sec) => (
                    <span
                      key={sec}
                      className="px-3 py-2 rounded-xl bg-cyan-50 md:bg-cyan-500/20 border border-cyan-200 md:border-cyan-400/30 text-cyan-900 md:text-cyan-300 text-xs font-black"
                    >
                      {sec}
                    </span>
                  ))
                ) : (
                  <span className="text-xs font-semibold text-slate-500 md:text-slate-300">
                    No secondary paper combination listed for {primaryPaperObj?.code}.
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: OFFICIAL MOCK TESTS & IMPORTANT DATES */}
      {activeTab === 'mocks' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Official Mock Tests */}
          <div className="bg-white md:bg-black/35 text-slate-900 md:text-white border border-slate-200 md:border-white/15 rounded-2xl p-5 space-y-4">
            <div>
              <h2 className="text-base font-black text-slate-900 md:text-white">Official GATE Mock Tests (TCS iON)</h2>
              <p className="text-xs text-slate-500 md:text-slate-300 mt-0.5">
                Practice with the exact official computer-based exam interface &amp; virtual scientific calculator.
              </p>
            </div>
            <div className="space-y-2">
              {papers.map((p) =>
                p.mockTests?.map((m, idx) => (
                  <button
                    key={`${p.code}-${idx}`}
                    type="button"
                    onClick={() => {
                      setActiveMockTest({
                        code: p.code,
                        name: m.label || p.name,
                        url: m.url,
                      });
                    }}
                    className="w-full text-left min-h-[44px] p-3 rounded-xl border border-slate-200 md:border-white/15 bg-white md:bg-black/30 hover:border-cyan-500 hover:bg-cyan-50/40 md:hover:bg-white/10 flex items-center justify-between gap-3 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="px-2 py-0.5 rounded bg-slate-900 md:bg-cyan-500/20 md:border md:border-cyan-400/30 text-white md:text-cyan-300 text-xs font-black shrink-0">
                        {p.code}
                      </span>
                      <span className="text-xs font-bold text-slate-800 md:text-white truncate">{m.label}</span>
                    </div>
                    <span className="text-xs font-bold text-cyan-600 md:text-cyan-300 flex items-center gap-1 shrink-0">
                      <Play size={12} /> Start
                    </span>
                  </button>
                ))
              )}
            </div>
          </div>

          {/* Important Dates */}
          <div className="bg-white md:bg-black/35 text-slate-900 md:text-white border border-slate-200 md:border-white/15 rounded-2xl p-5 space-y-4 h-fit">
            <div>
              <h2 className="text-base font-black text-slate-900 md:text-white">GATE 2027 Important Dates</h2>
              <p className="text-xs text-slate-500 md:text-slate-300 mt-0.5">
                Official schedule published by {meta.organizingInstitute}.
              </p>
            </div>
            <div className="space-y-2.5">
              {importantDates.map((d, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-slate-50 md:bg-black/30 border border-slate-200/80 md:border-white/10 space-y-1">
                  <p className="text-xs font-bold text-slate-900 md:text-white">{d.activity}</p>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-cyan-700 md:text-cyan-300">{d.date}</span>
                    {d.day && <span className="text-slate-500 md:text-slate-400">{d.day}</span>}
                  </div>
                </div>
              ))}
            </div>
            <div className="p-3 rounded-xl bg-slate-900 md:bg-black/50 border border-transparent md:border-white/10 text-slate-200 text-xs flex flex-wrap items-center justify-between gap-2">
              <span>Helpdesk: {meta.helpdeskEmail}</span>
              <span>Phone: {meta.helpdeskPhone}</span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: MARKS CALCULATOR & PREP TRACKER */}
      {activeTab === 'calculator' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Marks Calculator */}
          <div className="bg-white md:bg-black/35 border border-slate-200 md:border-white/15 rounded-2xl p-5 space-y-4 md:text-white">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-base font-black text-slate-900 md:text-white">GATE Net Marks Calculator</h2>
                <p className="text-xs text-slate-500 md:text-slate-300">Applies -1/3 for 1M MCQ and -2/3 for 2M MCQ automatically.</p>
              </div>
              <button
                onClick={() => {
                  setMcq1Correct('');
                  setMcq1Wrong('');
                  setMcq2Correct('');
                  setMcq2Wrong('');
                  setNonNeg1Correct('');
                  setNonNeg2Correct('');
                }}
                className="min-h-[36px] px-3 py-1.5 rounded-lg bg-slate-100 md:bg-white/10 hover:bg-slate-200 md:hover:bg-white/20 text-slate-700 md:text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw size={13} /> Reset
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {[
                { label: '1-Mark MCQ Correct', val: mcq1Correct, set: setMcq1Correct },
                { label: '1-Mark MCQ Wrong', val: mcq1Wrong, set: setMcq1Wrong },
                { label: '2-Mark MCQ Correct', val: mcq2Correct, set: setMcq2Correct },
                { label: '2-Mark MCQ Wrong', val: mcq2Wrong, set: setMcq2Wrong },
                { label: '1-Mark MSQ/NAT Correct', val: nonNeg1Correct, set: setNonNeg1Correct },
                { label: '2-Mark MSQ/NAT Correct', val: nonNeg2Correct, set: setNonNeg2Correct },
              ].map((field) => (
                <div key={field.label} className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 md:text-slate-300 block">{field.label}</label>
                  <input
                    type="number"
                    min="0"
                    max="65"
                    value={field.val}
                    onChange={(e) => field.set(e.target.value)}
                    placeholder="0"
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl border border-slate-200 md:border-white/15 bg-white md:bg-black/45 text-sm font-bold text-slate-900 md:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/30"
                  />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="p-3 rounded-xl bg-emerald-50 md:bg-emerald-950/50 border border-emerald-200 md:border-emerald-400/30">
                <p className="text-[11px] font-bold text-emerald-700 md:text-emerald-300">Positive</p>
                <p className="text-lg font-black text-emerald-900 md:text-emerald-200">+{marksSummary.positive}</p>
              </div>
              <div className="p-3 rounded-xl bg-rose-50 md:bg-rose-950/50 border border-rose-200 md:border-rose-400/30">
                <p className="text-[11px] font-bold text-rose-700 md:text-rose-300">Negative</p>
                <p className="text-lg font-black text-rose-900 md:text-rose-200">-{marksSummary.negative}</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-900 md:bg-black/60 border border-transparent md:border-cyan-400/30 text-white">
                <p className="text-[11px] font-bold text-cyan-300">Net Score</p>
                <p className="text-lg font-black">{marksSummary.net} / 100</p>
              </div>
            </div>
          </div>

          {/* Personal Prep Tracker */}
          <div className="bg-white md:bg-black/35 border border-slate-200 md:border-white/15 rounded-2xl p-5 space-y-4 md:text-white">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-black text-slate-900 md:text-white">Personal Prep Checklist</h2>
                <p className="text-xs text-slate-500 md:text-slate-300">
                  {completedCount} of {prepChecklistItems.length} milestones completed (saved locally)
                </p>
              </div>
              <select
                value={prepState.targetPaper}
                onChange={(e) => setPrepState((prev) => ({ ...prev, targetPaper: e.target.value }))}
                className="min-h-[40px] px-3 py-1.5 rounded-xl border border-slate-200 md:border-white/15 text-xs font-bold text-slate-900 md:text-white bg-white md:bg-black/45"
              >
                {papers.map((p) => (
                  <option key={p.code} value={p.code} className="text-slate-900 bg-white">
                    Target: {p.code}
                  </option>
                ))}
              </select>
            </div>

            <div className="w-full h-2 rounded-full bg-slate-100 md:bg-white/10 overflow-hidden">
              <div
                className="h-full bg-cyan-600 md:bg-cyan-400 transition-all duration-300"
                style={{ width: `${(completedCount / prepChecklistItems.length) * 100}%` }}
              />
            </div>

            <div className="space-y-2">
              {prepChecklistItems.map((item) => {
                const key = `${prepState.targetPaper}_${item.id}`;
                const checked = Boolean(prepState.completedItems[key]);
                return (
                  <button
                    key={item.id}
                    onClick={() => togglePrepItem(key)}
                    className={`w-full min-h-[44px] p-3 rounded-xl border text-left flex items-center gap-3 transition-colors cursor-pointer ${
                      checked
                        ? 'bg-emerald-50/70 md:bg-emerald-950/45 border-emerald-200 md:border-emerald-400/35 text-emerald-950 md:text-emerald-200'
                        : 'bg-slate-50 md:bg-black/30 border-slate-200 md:border-white/10 text-slate-800 md:text-slate-200 hover:bg-slate-100 md:hover:bg-white/10'
                    }`}
                  >
                    <ShieldCheck
                      size={18}
                      className={checked ? 'text-emerald-600 md:text-emerald-400 shrink-0' : 'text-slate-300 md:text-slate-500 shrink-0'}
                    />
                    <span className={`text-xs font-semibold ${checked ? 'line-through text-emerald-800 md:text-emerald-300' : ''}`}>
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
