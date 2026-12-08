import React, { useState, useEffect, useMemo } from 'react';
import {
  BookOpen, Search, Download, Eye,
  FolderOpen, FileDigit, ArrowRight, ArrowLeft,
  ShieldCheck, Bookmark, ChevronRight, Pencil, Trash2,
  RefreshCw, WifiOff
} from 'lucide-react';
import { db } from '../firebase';
import { collection, orderBy, onSnapshot, query, where, doc, deleteDoc, updateDoc, getDocs } from 'firebase/firestore';
import { getCachedData, setCachedData, invalidateCache, CACHE_KEYS } from '../utils/dataCache';
import notesDefaultData from '../data/notesDefaultData.json';
import { useParams, useNavigate } from 'react-router-dom';
import BranchShortcutGrid from '../components/BranchShortcutGrid';
import { getSavedBranch } from '../constants/branches';
import GlobalSearch from '../components/GlobalSearch';
import PremiumAds from '../components/PremiumAds';
import DonateModal from '../components/DonateModal';
import SEO from '../components/SEO';
import { useAuth } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import { Capacitor } from '@capacitor/core';
import { showRewardedInterstitialOnAction } from '../utils/admobHelper';

const BRANCHES = [
  // Core Branches
  { id: 'CSE', label: 'Computer Science', short: 'CSE', color: 'indigo', emoji: '💻', type: 'core' },
  { id: 'CIVIL', label: 'Civil Engineering', short: 'CIVIL', color: 'emerald', emoji: '🏗️', type: 'core' },
  { id: 'ME',  label: 'Mechanical Engg.', short: 'ME',  color: 'orange', emoji: '⚙️', type: 'core' },
  { id: 'EE',  label: 'Electrical Engg.', short: 'EE',  color: 'yellow', emoji: '⚡', type: 'core' },
  { id: 'ECE', label: 'Electronics & Comm.', short: 'ECE', color: 'violet', emoji: '📡', type: 'core' },
  { id: 'EEE', label: 'Electrical & Electronics', short: 'EEE', color: 'pink', emoji: '🔌', type: 'core' },
  { id: 'IT', label: 'Information Tech.', short: 'IT', color: 'indigo', emoji: 'ℹ️', type: 'core' },
  { id: 'MINING', label: 'Mining Engineering', short: 'MINING', color: 'orange', emoji: '⛏️', type: 'core' },
  { id: 'CHEMICAL', label: 'Chemical Engineering', short: 'CHEMICAL', color: 'emerald', emoji: '🧪', type: 'core' },
  { id: 'BIOMEDICAL', label: 'Biomedical Engg.', short: 'BIOMEDICAL', color: 'pink', emoji: '🧬', type: 'core' },
  { id: 'FOOD', label: 'Food Technology', short: 'FOOD', color: 'yellow', emoji: '🍎', type: 'core' },
  { id: 'AERONAUTICAL', label: 'Aeronautical Engg.', short: 'AERONAUTICAL', color: 'violet', emoji: '🚀', type: 'core' },
  { id: 'ROBOTICS', label: 'Robotics Engineering', short: 'ROBOTICS', color: 'indigo', emoji: '🤖', type: 'core' },
  { id: 'FIRE', label: 'Fire & Safety Engg.', short: 'FIRE', color: 'orange', emoji: '🔥', type: 'core' },
  { id: 'MECHATRONICS', label: 'Mechatronics Engg.', short: 'MECHATRONICS', color: 'violet', emoji: '⚙️🤖', type: 'core' },

  // Specialization Branches
  { id: 'CSE_DS', label: 'CSE (Data Science)', short: 'CSE DS', color: 'indigo', emoji: '📊', type: 'spec' },
  { id: 'CSE_AIML', label: 'CSE (AI & ML)', short: 'CSE AI/ML', color: 'indigo', emoji: '🤖', type: 'spec' },
  { id: 'CSE_AI', label: 'CSE (Artificial Intel.)', short: 'CSE AI', color: 'indigo', emoji: '🧠', type: 'spec' },
  { id: 'CSE_CYBER', label: 'CSE (Cyber Security)', short: 'CSE Cyber', color: 'indigo', emoji: '🔒', type: 'spec' },
  { id: 'CSE_IOT', label: 'CSE (IoT)', short: 'CSE IoT', color: 'indigo', emoji: '🌐', type: 'spec' },
  { id: 'CSE_NETWORKS', label: 'CSE (Networks)', short: 'CSE Networks', color: 'indigo', emoji: '🕸️', type: 'spec' },
  { id: 'CSE_IOT_CS_BC', label: 'CSE (IoT, Cyber & BC)', short: 'CSE IoT/CS/BC', color: 'indigo', emoji: '⛓️', type: 'spec' },
  { id: 'ANIMATION_3D', label: '3-D Animation & Graphics', short: '3D Animation', color: 'indigo', emoji: '🎬', type: 'spec' },
  { id: 'MATH_COMP', label: 'Mathematics & Computing', short: 'Math & Comp', color: 'indigo', emoji: '📐', type: 'spec' },
  { id: 'ECE_VLSI', label: 'ECE (VLSI Design)', short: 'ECE VLSI', color: 'violet', emoji: '🎛️', type: 'spec' },
  { id: 'ECE_ACT', label: 'ECE (Adv. Comm. Tech)', short: 'ECE ACT', color: 'violet', emoji: '📶', type: 'spec' },
  { id: 'EIE', label: 'Electronics & Instrumentation', short: 'EIE', color: 'violet', emoji: '🎚️', type: 'spec' },
  { id: 'ME_SMART', label: 'Mechanical & Smart Mfg.', short: 'ME Smart', color: 'orange', emoji: '🦾', type: 'spec' },
  { id: 'CIVIL_CA', label: 'Civil (Computer App.)', short: 'Civil CA', color: 'emerald', emoji: '🏛️', type: 'spec' },
  { id: 'PETROCHEMICAL', label: 'Petrochemical Engg.', short: 'Petrochemical', color: 'emerald', emoji: '🛢️', type: 'spec' },
  { id: 'CHEM_LEATHER', label: 'Chemical (Leather Tech.)', short: 'Chem Leather', color: 'emerald', emoji: '🧥', type: 'spec' },
  { id: 'CHEM_PLASTIC', label: 'Chemical (Plastic & Polymer)', short: 'Chem Plastic', color: 'emerald', emoji: '🧴', type: 'spec' },
  { id: 'WASTE_MGMT', label: 'Waste Management', short: 'Waste Mgmt', color: 'emerald', emoji: '♻️', type: 'spec' },
  { id: 'FOOD_PP', label: 'Food Processing & Pres.', short: 'Food PP', color: 'yellow', emoji: '🥫', type: 'spec' },
  { id: 'CSE_IOT_CS_BC', label: 'CSE (IoT, CS, Blockchain)', short: 'CSE IoT/CS/BC', color: 'indigo', emoji: '⛓️', type: 'spec' },
  { id: 'CIVIL_CA', label: 'Civil (Computer Appl.)', short: 'Civil CA', color: 'emerald', emoji: '🏗️💻', type: 'spec' },
];

const SEMESTERS = [1,2,3,4,5,6,7,8];

const BRANCH_COLORS = {
  indigo: { bg: 'bg-indigo-50', border: 'border-indigo-200', text: 'text-indigo-700', active: 'bg-indigo-600 text-white border-indigo-600', badge: 'bg-indigo-100 text-indigo-600' },
  violet: { bg: 'bg-sky-50', border: 'border-sky-200', text: 'text-sky-700', active: 'bg-sky-600 text-white border-sky-600', badge: 'bg-sky-100 text-sky-600' },
  orange: { bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-700', active: 'bg-orange-600 text-white border-orange-600', badge: 'bg-orange-100 text-orange-600' },
  emerald:{ bg: 'bg-emerald-50', border: 'border-emerald-200', text: 'text-emerald-700', active: 'bg-emerald-600 text-white border-emerald-600', badge: 'bg-emerald-100 text-emerald-600' },
  lime:   { bg: 'bg-lime-50',   border: 'border-lime-200',   text: 'text-lime-700',   active: 'bg-lime-600 text-white border-lime-600',     badge: 'bg-lime-100 text-lime-600' },
  amber:  { bg: 'bg-amber-50',  border: 'border-amber-200',  text: 'text-amber-700',  active: 'bg-amber-600 text-white border-amber-600',   badge: 'bg-amber-100 text-amber-600' },
  red:    { bg: 'bg-red-50',    border: 'border-red-200',    text: 'text-red-700',    active: 'bg-red-600 text-white border-red-600',       badge: 'bg-red-100 text-red-600' },
  yellow: { bg: 'bg-yellow-50', border: 'border-yellow-200', text: 'text-yellow-700', active: 'bg-yellow-500 text-white border-yellow-500', badge: 'bg-yellow-100 text-yellow-600' },
  pink:   { bg: 'bg-pink-50', border: 'border-pink-200', text: 'text-pink-700', active: 'bg-pink-600 text-white border-pink-600', badge: 'bg-pink-100 text-pink-600' },
};

export default function Notes() {
  const { branchId, semesterId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  // Parse URL params for initial state
  const initialBranch = branchId ? BRANCHES.find(b => b.id.toLowerCase() === branchId.toLowerCase()) : null;
  const initialSem = semesterId ? parseInt(semesterId) : null;

  const filterValidNotes = (rawList) => {
    if (!Array.isArray(rawList)) return [];
    return rawList;
  };

  const [docs, setDocs] = useState(() => {
    const cached = getCachedData(CACHE_KEYS.NOTES, 30 * 60 * 1000);
    if (cached && Array.isArray(cached.data) && cached.data.length > 0) {
      const filtered = filterValidNotes(cached.data);
      if (filtered.length > 0) return filtered;
    }
    return Array.isArray(notesDefaultData) ? notesDefaultData : [];
  });
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState('');

  // Navigation state
  const [branch, setBranch] = useState(initialBranch);
  const [sem, setSem] = useState(initialSem);
  const [folder, setFolder] = useState(null);
  const [navHistory, setNavHistory] = useState([]); // for sub-folders

  const [donateModal, setDonateModal] = useState({ isOpen: false, mode: 'SUPPORT', onProceed: null });

  useEffect(() => {
    const b = branchId ? BRANCHES.find(x => x.id.toLowerCase() === branchId.toLowerCase()) : null;
    const s = semesterId ? parseInt(semesterId) : null;
    setBranch(b);
    setSem(s);
    if (!s) {
       setFolder(null);
       setNavHistory([]);
    }
  }, [branchId, semesterId]);

  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const fetchNotes = async (force = false) => {
    // 1. Instant load from local cache if available (0ms render, 100% offline support)
    if (!force) {
      const cached = getCachedData(CACHE_KEYS.NOTES, 30 * 60 * 1000); // 30 min cache
      if (cached && Array.isArray(cached.data) && cached.data.length > 0) {
        const filtered = filterValidNotes(cached.data);
        if (filtered.length > 0) {
          setDocs(filtered);
          setLoading(false);
          // If fresh and not forcing, skip network to save thousands of reads
          if (!cached.isExpired) {
            return;
          }
        }
      }
    }

    if (window.__PRERENDER_INJECTED && !window.Capacitor?.isNativePlatform?.()) {
      setLoading(false);
      return;
    }

    // 2. If offline and no network, retain cached docs
    if (!navigator.onLine) {
      setLoading(false);
      return;
    }

    // 3. Fetch from Firestore
    try {
      setIsRefreshing(true);
      const q = query(collection(db, 'documents'), where('category', '==', 'NOTES'));
      const snap = await getDocs(q);
      const rawDocs = snap.docs.map(d => ({ id: d.id, ...d.data() }));
      const freshDocs = filterValidNotes(rawDocs);
      if (freshDocs.length > 0) {
        // Merge Firestore docs with bundled notesDefaultData so default subjects never lose files
        const defaultList = Array.isArray(notesDefaultData) ? filterValidNotes(notesDefaultData) : [];
        const mergedMap = new Map();
        for (const item of defaultList) {
          mergedMap.set(item.id, item);
        }
        for (const item of freshDocs) {
          mergedMap.set(item.id, item);
        }
        const mergedDocs = Array.from(mergedMap.values());
        setDocs(mergedDocs);
        setCachedData(CACHE_KEYS.NOTES, mergedDocs);
      } else if (Array.isArray(notesDefaultData) && notesDefaultData.length > 0) {
        setDocs(notesDefaultData);
        setCachedData(CACHE_KEYS.NOTES, notesDefaultData);
      }
      if (force) {
        toast.success("Notes refreshed with latest data!");
      }
    } catch (err) {
      console.warn('[Notes] Fetch fallback (quota/network):', err.message);
      // Fallback to static default notes data so website always renders smoothly
      if (Array.isArray(notesDefaultData) && notesDefaultData.length > 0) {
        setDocs(prev => (prev && prev.length > 0 ? prev : notesDefaultData));
        setCachedData(CACHE_KEYS.NOTES, notesDefaultData);
      }
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchNotes(false);
  }, []);

  const handleAction = (url, callback) => {
    if (url === 'generate-python-unit1') {
      import('../utils/pythonNotesPdf').then(m => m.generatePythonUnit1Notes());
      return;
    }
    if (!url || url.includes('localhost')) {
      toast.error('Bhai, ye file link abhi active nahi hai. Admin se sampark karein.');
      return;
    }
    // Show Rewarded Interstitial Ad on native, then Donate Modal before continuing
    showRewardedInterstitialOnAction(() => {
      setDonateModal({ isOpen: true, mode: 'DOWNLOAD', onProceed: callback });
    });
  };

  const handleEditNote = async (note) => {
    const newTitle = window.prompt("Enter new title:", note.title);
    if (!newTitle) return;
    const newSubject = window.prompt("Enter new subject:", note.subject);
    if (!newSubject) return;
    const newUrl = window.prompt("Enter new file URL:", note.fileUrl);
    if (!newUrl) return;

    try {
      await updateDoc(doc(db, 'documents', note.id), {
        title: newTitle,
        subject: newSubject,
        fileUrl: newUrl
      });
      invalidateCache(CACHE_KEYS.NOTES);
      fetchNotes(true);
      toast.success('Note updated successfully!');
    } catch (err) {
      toast.error('Error updating note: ' + err.message);
    }
  };

  const handleDeleteNote = async (note) => {
    if (!window.confirm(`Are you sure you want to delete "${note.title}"?`)) return;
    try {
      await deleteDoc(doc(db, 'documents', note.id));
      invalidateCache(CACHE_KEYS.NOTES);
      fetchNotes(true);
      toast.success('Note deleted successfully!');
    } catch (err) {
      toast.error('Error deleting note: ' + err.message);
    }
  };

  // Current folder id for display
  const currentFolderId = folder ? folder.id : null;

  // Subject folders at branch+sem level (parentId='root', branch=branch, semester=sem)
  const subjectFolders = useMemo(() => {
    if (!branch || !sem) return [];
    const list = docs.filter(d =>
      d.type === 'folder' &&
      (d.parentId === 'root' || !d.parentId) &&
      d.branch === branch.id &&
      String(d.semester) === String(sem) &&
      (d.category === 'NOTES' || !d.category)
    );

    // Deduplicate folders by normalized title (e.g. merge multiple DIGITAL ELECTRONICS or OOPS folders into one)
    const folderMap = new Map();
    for (const f of list) {
      const key = (f.title || '').trim().toUpperCase();
      if (!key) continue;

      const matchingFiles = docs.filter(x =>
        x.type !== 'folder' &&
        (x.parentId === f.id || (x.subjectFolder && x.subjectFolder.toUpperCase() === key) || (x.subject && x.subject.toUpperCase() === key)) &&
        String(x.semester) === String(sem) &&
        x.branch === branch.id
      );

      if (!folderMap.has(key)) {
        folderMap.set(key, {
          ...f,
          allFolderIds: [f.id],
          fileCount: matchingFiles.length
        });
      } else {
        const existing = folderMap.get(key);
        existing.allFolderIds.push(f.id);
        const allAssociated = docs.filter(x =>
          x.type !== 'folder' &&
          (existing.allFolderIds.includes(x.parentId) || (x.subjectFolder && x.subjectFolder.toUpperCase() === key) || (x.subject && x.subject.toUpperCase() === key)) &&
          String(x.semester) === String(sem) &&
          x.branch === branch.id
        );
        const uniqueKeys = new Set(allAssociated.map(x => (x.fileUrl || x.title || '').toLowerCase().trim()));
        existing.fileCount = uniqueKeys.size;
        if (f.id.startsWith('folder_notes_')) {
          folderMap.set(key, {
            ...f,
            allFolderIds: existing.allFolderIds,
            fileCount: existing.fileCount
          });
        }
      }
    }

    return Array.from(folderMap.values()).sort((a, b) => (a.title || '').localeCompare(b.title || '', undefined, { numeric: true }));
  }, [docs, branch, sem]);

  // Orphan files: notes at root level that don't belong to any folder
  const looseFiles = useMemo(() => {
    if (!branch || !sem) return [];
    return docs.filter(d =>
      d.type !== 'folder' &&
      (!d.parentId || d.parentId === 'root') &&
      d.branch === branch.id &&
      String(d.semester) === String(sem) &&
      (d.category === 'NOTES' || !d.category) &&
      d.fileUrl &&
      !subjectFolders.some(f => (f.title || '').trim().toUpperCase() === (d.subject || d.subjectFolder || '').trim().toUpperCase())
    ).sort((a, b) => (a.title || '').localeCompare(b.title || '', undefined, { numeric: true }));
  }, [docs, branch, sem, subjectFolders]);

  // Files inside selected folder
  const folderFiles = useMemo(() => {
    if (!folder) return [];
    const folderIds = folder.allFolderIds || [folder.id];
    const folderTitle = (folder.title || '').trim().toUpperCase();

    const matches = docs.filter(d =>
      d.type !== 'folder' &&
      (
        folderIds.includes(d.parentId) ||
        (folderTitle && (d.subjectFolder?.toUpperCase() === folderTitle || d.subject?.toUpperCase() === folderTitle) && String(d.semester) === String(sem) && d.branch === branch?.id)
      ) &&
      (d.category === 'NOTES' || !d.category)
    );

    // Deduplicate files inside folder by fileUrl / title
    const seen = new Set();
    const uniqueFiles = [];
    for (const f of matches) {
      const fileKey = (f.fileUrl || f.title || '').toLowerCase().trim();
      if (fileKey && !seen.has(fileKey)) {
        seen.add(fileKey);
        uniqueFiles.push(f);
      }
    }

    return uniqueFiles.sort((a, b) => (a.title || '').localeCompare(b.title || '', undefined, { numeric: true }));
  }, [docs, folder, sem, branch]);

  // Search across all NOTES files
  const searchResults = useMemo(() => {
    if (!search.trim()) return [];
    return docs.filter(d =>
      d.category === 'NOTES' &&
      d.type !== 'folder' &&
      (d.title?.toLowerCase().includes(search.toLowerCase()) ||
       d.subject?.toLowerCase().includes(search.toLowerCase()))
    );
  }, [docs, search]);

  const handleBranchSelect = (b) => {
    setBranch(b);
    setSem(null);
    setFolder(null);
    setSearch('');
    navigate(`/notes/${b.id.toLowerCase()}`);
  };

  const handleSemSelect = (s) => {
    setSem(s);
    setFolder(null);
    setSearch('');
    if (branch) navigate(`/notes/${branch.id.toLowerCase()}/${s}`);
  };

  const goHome = () => { setBranch(null); setSem(null); setFolder(null); setNavHistory([]); navigate('/notes'); };
  const goToBranch = () => { setSem(null); setFolder(null); setNavHistory([]); navigate(`/notes/${branch.id.toLowerCase()}`); };
  const goToSem = () => { setFolder(null); setNavHistory([]); navigate(`/notes/${branch.id.toLowerCase()}/${sem}`); };

  const selectFolder = (f) => {
    if (folder) setNavHistory(h => [...h, folder]);
    setFolder(f);
  };

  const goBack = () => {
    if (navHistory.length > 0) {
      const prev = navHistory[navHistory.length - 1];
      setNavHistory(h => h.slice(0, -1));
      setFolder(prev);
    } else {
      setFolder(null);
    }
  };

  const step = !branch ? 'branch' : !sem ? 'sem' : !folder ? 'subject' : 'files';

  useEffect(() => {
    const mainContainer = document.getElementById('main-scroll-container');
    if (mainContainer) {
      mainContainer.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
    }
  }, [step]);

  const branchColor = (branch && BRANCH_COLORS[branch.color]) || BRANCH_COLORS.indigo;

  return (
    <div className="max-w-5xl mx-auto px-3 md:px-4 pb-24 space-y-4 md:space-y-6 relative overflow-x-clip">
      {/* Subtle Ambient Accent Orbs (Mobile light mode only - desktop uses BrandFilmBackground) */}
      <div className="md:hidden absolute -top-10 left-1/4 w-72 h-72 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)' }} />
      <div className="md:hidden absolute top-40 right-10 w-80 h-80 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)' }} />

      {/* Header */}
      <div className="bg-white/95 md:bg-slate-900/85 p-4 md:p-10 rounded-2xl md:rounded-[2.5rem] border border-slate-200/80 md:border-white/15 shadow-xl relative overflow-hidden group md:text-white">
        <div className="md:hidden absolute -top-12 -right-12 w-64 h-64 bg-gradient-to-br from-indigo-500/15 via-blue-500/10 to-transparent rounded-full pointer-events-none"></div>
        <div className="relative z-10">
          {/* Top Live Badge */}
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-blue-50 to-indigo-50 md:bg-none md:bg-blue-500/20 border border-blue-200/80 md:border-blue-400/30 rounded-full text-blue-700 md:text-cyan-300 text-[10px] font-black uppercase tracking-wider mb-4 shadow-2xs">
            <span className="w-2 h-2 rounded-full bg-blue-600 md:bg-cyan-400 animate-ping" />
            <span>BEU Syllabus Vault • 100% Free Verified Notes</span>
          </div>

          <div className="flex items-center justify-between gap-3 md:gap-4 mb-4 md:mb-6">
            <div className="flex items-center gap-3 md:gap-4">
              <div className="p-2.5 md:p-3.5 bg-gradient-to-br from-indigo-600 to-blue-600 text-white rounded-xl md:rounded-2xl shadow-md shadow-indigo-600/20 group-hover:scale-105 transition-transform duration-300">
                <BookOpen size={22} className="md:hidden" />
                <BookOpen size={30} className="hidden md:block" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-xl md:text-3xl font-[1000] text-slate-900 md:text-white tracking-tighter uppercase leading-none">Notes Library</h1>
                  {isOffline && (
                    <span className="inline-flex items-center gap-1 text-[8px] md:text-[9px] font-black uppercase px-2 py-0.5 bg-amber-500/10 text-amber-600 border border-amber-500/20 rounded-full">
                      <WifiOff size={10} /> Offline
                    </span>
                  )}
                </div>
                <p className="text-[8px] md:text-[10px] text-slate-400 md:text-slate-400 font-black uppercase tracking-[0.2em] md:tracking-[0.3em] mt-0.5 md:mt-1">Branch → Semester → Subject → Files</p>
              </div>
            </div>

            <button
              onClick={() => fetchNotes(true)}
              disabled={isRefreshing}
              title="Sync latest notes"
              className="p-2.5 md:p-3 rounded-xl bg-slate-100 md:bg-white/10 hover:bg-indigo-50 md:hover:bg-indigo-500/20 text-slate-600 md:text-slate-300 hover:text-indigo-600 md:hover:text-cyan-300 transition-all border border-slate-200/60 md:border-white/10 active:scale-95 shrink-0 flex items-center gap-1.5 shadow-2xs hover:shadow-sm"
            >
              <RefreshCw size={14} className={isRefreshing ? 'animate-spin text-indigo-600' : 'group-hover:rotate-180 transition-transform duration-500'} />
              <span className="hidden sm:inline text-[9px] font-black uppercase tracking-wider">Sync</span>
            </button>
          </div>

          {/* Breadcrumb */}
          <div className="flex items-center gap-1 md:gap-1.5 flex-wrap mb-3 md:mb-5">
            <button onClick={goHome} className={`inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg transition-all ${step === 'branch' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 md:hover:bg-white/10'}`}><BookOpen size={12} /> Notes</button>
            {branch && <><ChevronRight size={12} className="text-slate-300 md:text-slate-500" /><button onClick={goToBranch} className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg transition-all ${step === 'sem' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 md:hover:bg-white/10'}`}>{branch.short}</button></>}
            {sem && <><ChevronRight size={12} className="text-slate-300 md:text-slate-500" /><button onClick={goToSem} className={`text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg transition-all ${step === 'subject' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 md:hover:bg-white/10'}`}>Sem {sem}</button></>}
            {folder && <><ChevronRight size={12} className="text-slate-300 md:text-slate-500" />{navHistory.map((h, i) => (<React.Fragment key={h.id}><button onClick={() => { setNavHistory(nh => nh.slice(0, i)); setFolder(h); }} className="text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 md:hover:bg-white/10">{h.title}</button><ChevronRight size={12} className="text-slate-300 md:text-slate-500" /></React.Fragment>))}<span className="text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg bg-indigo-600 text-white">{folder.title}</span></>}
          </div>

          {/* Search */}
          <div className="relative group">
            <Search className="absolute left-4 md:left-5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-indigo-500" size={16} />
            <input value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search notes..."
              className="w-full bg-slate-100 md:bg-black/40 border-2 border-transparent md:border-white/10 focus:border-indigo-500/40 rounded-xl md:rounded-2xl py-3 md:py-4 pl-11 md:pl-14 pr-4 md:pr-5 text-slate-900 md:text-white text-xs md:text-sm font-bold outline-none transition-all placeholder:text-slate-400" />
          </div>
        </div>
      </div>
      
      {/* SEO Tags */}
      {folder && branch && sem ? (
        <SEO 
          title={`${folder.title} Notes - BEU ${branch.short} Sem ${sem} | Apna College Bihar`}
          description={`Download free PDF notes for ${folder.title} (Semester ${sem} ${branch.short}) at Apna College Bihar.`}
          keywords={`BEU Notes, ${folder.title} Notes, ${branch.short} Semester ${sem}`}
        />
      ) : branch && sem ? (
        <SEO 
          title={`BEU ${branch.short} Semester ${sem} Notes PDF Download`} 
          description={`Download free B.Tech ${branch.label} Semester ${sem} notes for Bihar Engineering University (BEU). Best study material, chapter-wise PDFs.`}
          keywords={`BEU Notes, ${branch.short} Notes, Semester ${sem} Notes, Bihar Engineering Notes, B.Tech Notes PDF`}
        />
      ) : branch ? (
        <SEO 
          title={`BEU ${branch.short} B.Tech Notes PDF Download - All Semesters`} 
          description={`Free B.Tech ${branch.label} notes for all semesters under Bihar Engineering University (BEU). Organized study material and PDFs.`}
          keywords={`BEU Notes, ${branch.short} Notes, Bihar Engineering Notes, B.Tech Notes PDF`}
        />
      ) : (
        <SEO 
          title="BEU B.Tech Notes PDF Download | Apna College Bihar" 
          description="Download free B.Tech semester notes and study material for all branches under Bihar Engineering University (BEU)."
        />
      )}

      {/* Search Results */}
      {search.trim() && (
        <div>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">{searchResults.length} result(s) found</p>
          {searchResults.length === 0 ? (
            <div className="py-16 text-center bg-white rounded-[2rem] border border-dashed border-slate-200">
              <p className="text-slate-400 font-bold text-sm">No notes found for "{search}"</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
              {searchResults.map(d => <FileCard key={d.id} d={d} onAction={handleAction} accentColor="indigo" user={user} onEdit={handleEditNote} onDelete={handleDeleteNote} />)}
            </div>
          )}
        </div>
      )}

      {/* Step: Branch Selection */}
      {!search.trim() && step === 'branch' && (
        <BranchShortcutGrid onSelect={(b) => { setBranch(b); setSem(null); setFolder(null); }} />
      )}

      {/* Step: Semester Selection */}
      {!search.trim() && step === 'sem' && (
        <div>
          <div className="flex items-center gap-3 mb-4">
            <button onClick={goHome} className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 transition-all"><ArrowLeft size={16} className="text-slate-600" /></button>
            <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">{branch.label} · Select Semester</p>
          </div>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-2.5 md:gap-3">
            {SEMESTERS.map(s => (
              <button key={s} onClick={() => setSem(s)}
                className={`aspect-square rounded-2xl flex flex-col items-center justify-center border-2 font-[900] text-xl transition-all hover:scale-105 active:scale-95 shadow-sm hover:shadow-md ${branchColor.bg} ${branchColor.border} ${branchColor.text} md:bg-black/25 md:hover:bg-white/10 md:border-white/15 md:text-white md:hover:border-cyan-400 cursor-pointer`}>
                {s}
                <span className="text-[8px] font-bold text-slate-400 md:text-cyan-300 mt-0.5">SEM</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Step: Subject Folders */}
      {!search.trim() && step === 'subject' && (
        <div>
          <div className="flex items-center gap-3 mb-4">
            <button onClick={goToBranch} className="p-2 rounded-xl bg-slate-100 md:bg-white/10 hover:bg-slate-200 transition-all cursor-pointer"><ArrowLeft size={16} className="text-slate-600 md:text-white" /></button>
            <p className="text-[11px] font-black text-slate-400 md:text-slate-300 uppercase tracking-[0.2em]">{branch.short} · Semester {sem} · Select Subject</p>
          </div>
          {loading ? (
            <div className="py-16 text-center"><p className="text-slate-400 font-black uppercase tracking-widest animate-pulse text-sm">Loading subjects...</p></div>
          ) : subjectFolders.length === 0 && looseFiles.length === 0 ? (
            <div className="py-12 px-6 text-center bg-white md:bg-slate-900/95 rounded-[2rem] border border-slate-200 md:border-white/15">
              <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-500"><FolderOpen size={24} /></div>
              <p className="text-slate-800 md:text-white font-black text-base uppercase tracking-tight">Subjects Being Curated</p>
              <p className="text-slate-500 md:text-slate-300 text-xs font-medium mt-1 max-w-md mx-auto">Verified unit-wise PDFs for this semester are being organized. Meanwhile, explore the official BEU syllabus or previous year question papers.</p>
              <div className="mt-4 flex items-center justify-center gap-2.5 flex-wrap">
                <button onClick={() => navigate('/syllabus')} className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-colors">View Syllabus</button>
                <button onClick={() => navigate('/pyq')} className="px-4 py-2 rounded-xl bg-slate-100 text-slate-800 text-xs font-bold hover:bg-slate-200 transition-colors">Browse PYQs</button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
              {subjectFolders.map(f => (
                <button key={f.id} onClick={() => selectFolder(f)}
                  className={`flex flex-col items-start gap-3 md:gap-4 p-5 md:p-7 rounded-2xl md:rounded-[2rem] border-2 bg-white md:bg-black/25 hover:bg-slate-50 md:hover:bg-white/10 ${branchColor.border} md:border-white/15 md:hover:border-cyan-400/70 hover:scale-[1.01] active:scale-[0.99] md:active:bg-white/15 transition-all text-left shadow-sm hover:shadow-lg group text-slate-900 md:text-white cursor-pointer outline-none`}>
                  <div className={`w-11 h-11 md:w-14 md:h-14 rounded-xl md:rounded-2xl flex items-center justify-center ${branchColor.badge} md:bg-cyan-500/20 md:border md:border-cyan-400/30 md:text-cyan-300`}>
                    <FolderOpen size={20} className={`md:hidden ${branchColor.text.replace('text-', 'text-')}`} />
                    <FolderOpen size={26} className="hidden md:block text-cyan-300" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-base md:text-lg font-[900] text-slate-900 md:text-white uppercase tracking-tight leading-tight drop-shadow-sm md:drop-shadow-[0_1px_4px_rgba(0,0,0,0.95)]">{f.title}</h3>
                    <p className="text-[9px] md:text-[10px] font-bold text-slate-400 md:text-cyan-300 mt-1">{f.fileCount !== undefined ? f.fileCount : docs.filter(x => x.parentId === f.id).length} files inside</p>
                  </div>
                  <div className={`flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest ${branchColor.text} md:text-cyan-400 md:group-hover:text-cyan-300 group-hover:gap-2.5 transition-all`}>
                    Open Notes <ArrowRight size={10} />
                  </div>
                </button>
              ))}
              {/* Orphan files not inside any folder */}
              {looseFiles.map(d => (
                  <FileCard 
                    key={d.id} 
                    d={d} 
                    onAction={handleAction} 
                    accentColor={branch?.color}
                    user={user}
                    onEdit={handleEditNote}
                    onDelete={handleDeleteNote}
                  />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Step: Files inside Subject */}
      {!search.trim() && step === 'files' && (
        <div>
          <div className="flex items-center gap-3 mb-4">
            <button onClick={goBack} className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 transition-all"><ArrowLeft size={16} className="text-slate-600" /></button>
            <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">{folder.title} · Notes Files</p>
          </div>
          {loading ? (
            <div className="py-16 text-center"><p className="text-slate-400 font-black uppercase tracking-widest animate-pulse text-sm">Loading files...</p></div>
          ) : folderFiles.length === 0 ? (
            <div className="py-12 px-6 text-center bg-white rounded-[2rem] border border-slate-200">
              <div className="w-12 h-12 mx-auto mb-3 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-500"><FileDigit size={24} /></div>
              <p className="text-slate-800 font-black text-base uppercase tracking-tight">No Files in This Folder Yet</p>
              <p className="text-slate-500 text-xs font-medium mt-1 max-w-md mx-auto">Use the search bar above or check the official BEU syllabus and previous year papers for this subject.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-5">
              {folderFiles.map((d) => (
                <React.Fragment key={d.id}>
                  {d.type === 'folder' ? (
                    <button onClick={() => selectFolder(d)}
                      className="flex flex-col items-start gap-3 md:gap-4 p-5 md:p-7 rounded-2xl md:rounded-[2rem] border-2 bg-white md:bg-black/25 hover:bg-indigo-50 md:hover:bg-white/10 border-indigo-100 md:border-white/15 hover:border-indigo-300 md:hover:border-cyan-400/70 transition-all text-left shadow-sm hover:shadow-md group cursor-pointer text-slate-900 md:text-white outline-none">
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl flex items-center justify-center bg-indigo-100 md:bg-cyan-500/20 md:border md:border-cyan-400/30"><FolderOpen size={20} className="text-indigo-600 md:text-cyan-300" /></div>
                      <div>
                        <h3 className="text-base font-[900] text-slate-900 md:text-white uppercase tracking-tight drop-shadow-sm md:drop-shadow-[0_1px_4px_rgba(0,0,0,0.95)]">{d.title}</h3>
                        <p className="text-[10px] font-bold text-slate-400 md:text-cyan-300 mt-1">{docs.filter(x => x.parentId === d.id).length} files</p>
                      </div>
                      <div className="flex items-center gap-1.5 text-[9px] font-black uppercase tracking-widest text-indigo-600 md:text-cyan-400 md:group-hover:text-cyan-300 group-hover:gap-2.5 transition-all">Open <ArrowRight size={10} /></div>
                    </button>
                  ) : (
                    <FileCard d={d} onAction={handleAction} accentColor="indigo" user={user} onEdit={handleEditNote} onDelete={handleDeleteNote} />
                  )}
                </React.Fragment>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Educational Study Guide for BEU Students */}
      <section className="bg-white rounded-2xl md:rounded-[2rem] border border-slate-200/80 p-5 md:p-7 space-y-3 shadow-2xs">
        <h2 className="text-sm md:text-base font-black text-slate-900 uppercase tracking-tight">How to Use BEU Unit-Wise Notes Effectively</h2>
        <p className="text-xs md:text-sm text-slate-600 leading-relaxed">
          Bihar Engineering University (BEU) semester examinations follow a 70-mark End Semester Examination (ESE) and 30-mark Internal Assessment (IA) pattern. Each subject is structured into 5 to 6 core modules covering theoretical derivations, numerical problem-solving, and practical engineering applications.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
            <h3 className="text-xs font-black text-slate-900 uppercase">1. Match With Syllabus</h3>
            <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">Verify unit topics against the latest BEU Session 2024 onwards syllabus before starting exam revision.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
            <h3 className="text-xs font-black text-slate-900 uppercase">2. Solve 5-Year PYQs</h3>
            <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">Pair each unit PDF with previous year university question papers to identify recurring numerical and long-answer questions.</p>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
            <h3 className="text-xs font-black text-slate-900 uppercase">3. Maintain 75% Attendance</h3>
            <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">Track daily theory and lab classes to stay eligible for end-semester examinations across all 38 Bihar government engineering colleges.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <div className="bg-slate-50 p-4 md:p-6 rounded-2xl md:rounded-[2.5rem] border border-slate-200/50 flex items-center gap-3">
        <div className="w-9 h-9 md:w-10 md:h-10 bg-indigo-100 rounded-lg md:rounded-xl flex items-center justify-center flex-shrink-0"><ShieldCheck size={18} className="text-indigo-600"/></div>
        <div>
          <p className="text-slate-900 font-black uppercase text-[10px] md:text-xs">Verified Academic Content</p>
          <p className="text-[8px] md:text-[9px] text-slate-400 font-bold uppercase mt-0.5">Files verified by ACB Admin Team</p>
        </div>
      </div>

      <DonateModal 
        isOpen={donateModal.isOpen}
        mode={donateModal.mode}
        onClose={() => setDonateModal({ ...donateModal, isOpen: false })}
        onContinueWithoutDonating={donateModal.onProceed}
      />
    </div>
  );
}

function FileCard({ d, onAction, accentColor = 'indigo', user, onEdit, onDelete }) {
  const colors = {
    indigo: { icon: 'bg-indigo-100 text-indigo-600', badge: 'bg-indigo-50 text-indigo-500 border-indigo-200', dl: 'bg-indigo-100 hover:bg-indigo-600 text-indigo-600 hover:text-white border-indigo-200' },
    amber:  { icon: 'bg-amber-100 text-amber-600',  badge: 'bg-amber-50 text-amber-500 border-amber-200',  dl: 'bg-amber-100 hover:bg-amber-600 text-amber-600 hover:text-white border-amber-200' },
  };
  const c = colors[accentColor] || colors.indigo;
  return (
    <div className="relative bg-white md:bg-slate-900/60 md:backdrop-blur-md rounded-2xl md:rounded-[2rem] border border-slate-200/80 md:border-white/15 p-4 md:p-6 hover:border-indigo-300/50 md:hover:border-cyan-400/50 transition-all group flex flex-col shadow-sm hover:shadow-md md:text-white">
      
      {/* Admin Actions */}
      {(user?.role === 'SUPER_ADMIN' || user?.role === 'ADMIN') && (
        <div className="absolute top-4 right-4 flex gap-2 z-10">
           <button onClick={(e) => { e.stopPropagation(); onEdit && onEdit(d); }} className="p-1.5 bg-blue-50 text-blue-500 rounded-lg hover:bg-blue-500 hover:text-white transition-all"><Pencil size={14} /></button>
           <button onClick={(e) => { e.stopPropagation(); onDelete && onDelete(d); }} className="p-1.5 bg-red-50 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-all"><Trash2 size={14} /></button>
        </div>
      )}

      <div className={`w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl flex items-center justify-center mb-3 md:mb-4 ${c.icon} md:bg-cyan-500/20 md:text-cyan-300 group-hover:scale-110 transition-transform`}>
        <FileDigit size={18} className="md:hidden" />
        <FileDigit size={22} className="hidden md:block" />
      </div>
      <div className="flex-1 space-y-1 md:space-y-1.5 mb-3 md:mb-4">
        <div className="flex items-center gap-1.5 md:gap-2 flex-wrap">
          <span className={`text-[7px] md:text-[8px] font-black px-1.5 md:px-2 py-0.5 rounded-full uppercase tracking-widest border ${c.badge} md:bg-cyan-500/20 md:border-cyan-400/30 md:text-cyan-300`}>NOTES</span>
          {d.semester && <span className="text-[7px] md:text-[8px] font-black bg-slate-100 md:bg-white/10 text-slate-500 md:text-slate-300 px-1.5 md:px-2 py-0.5 rounded-full uppercase tracking-widest border border-slate-200 md:border-white/15">Sem {d.semester}</span>}
        </div>
        <h3 className="text-xs md:text-sm font-[900] text-slate-900 md:text-white uppercase tracking-tight leading-tight">{d.title}</h3>
        {d.subject && <p className="text-[9px] md:text-[10px] font-bold text-slate-500 md:text-slate-300 flex items-center gap-1"><Bookmark size={9} className="text-indigo-400 md:text-cyan-400" />{d.subject}</p>}
      </div>
      <div className="flex items-center gap-1.5 md:gap-2 pt-3 md:pt-4 border-t border-slate-100 md:border-white/10">
        <button onClick={() => onAction(d.fileUrl, () => window.open(d.fileUrl, '_blank'))}
          className="flex-1 flex items-center justify-center gap-1.5 py-2.5 md:py-3 bg-slate-50 md:bg-white/10 hover:bg-slate-100 md:hover:bg-white/20 text-slate-700 md:text-white rounded-lg md:rounded-xl text-[8px] md:text-[9px] font-black uppercase tracking-widest transition-all cursor-pointer">
          <Eye size={11} /> View
        </button>
        {!Capacitor.isNativePlatform() && (
          <button onClick={() => onAction(d.fileUrl, () => { 
            window.open(d.fileUrl, '_system'); 
          })}
            className={`p-2.5 md:p-3 rounded-lg md:rounded-xl transition-all border ${c.dl}`}><Download size={12} /></button>
        )}
        <button onClick={() => onAction(d.fileUrl, () => window.open(`https://wa.me/?text=${encodeURIComponent(`Check out: ${d.title} - ${d.fileUrl}`)}`, '_blank'))}
          className="p-2.5 md:p-3 bg-emerald-50 hover:bg-emerald-600 text-emerald-600 hover:text-white rounded-lg md:rounded-xl transition-all border border-emerald-200">
          <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.653a11.734 11.734 0 005.682 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
        </button>
      </div>
    </div>
  );
}
