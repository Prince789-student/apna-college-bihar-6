import SEO from '../components/SEO';
import toast from 'react-hot-toast';
import React, { useState, useEffect } from 'react';
import { 
  Shield, Users, FileText, Bell, 
  Trash2, Ban, UserCheck, UploadCloud, 
  Search, RefreshCw, BarChart3, 
  ChevronRight, ChevronLeft, Phone, Smartphone, AlertCircle, Loader2,
  FileDigit, BookOpen, Download, UserMinus, UserPlus, Eye, Calendar, Heart,
  Sparkles, Edit2, CheckCircle2, Clock, Share2, MessageCircle
} from 'lucide-react';
import { db, getFirebaseStorage } from '../firebase';
import { 
  collection, getDocs, doc, updateDoc, deleteDoc, 
  addDoc, serverTimestamp, query, orderBy, onSnapshot, limit, setDoc
} from 'firebase/firestore';
import { useAuth } from '../context/AuthContext';
import { isValidPDF } from '../utils/validation';
import LoadingOverlay from '../components/LoadingOverlay';
import AdminMentorship from '../components/AdminMentorship';
import AdminBeuWhatsApp from '../components/AdminBeuWhatsApp';
import AdminSyllabusManager from '../components/AdminSyllabusManager';
import AdminGateManager from '../components/AdminGateManager';

export default function AdminPanel() {
  const { user, ROLES, loading: authLoading } = useAuth();
  const [tab, setTab] = useState('overview');
  const [users, setUsers] = useState([]);
  const [donors, setDonors] = useState([]);
  const [newDonor, setNewDonor] = useState({ name: '', college: '', amount: '99', isMonthly: true, monthlyPlan: '₹99/month' });
  const [donorFilter, setDonorFilter] = useState('all');
  const [monthlyTracker, setMonthlyTracker] = useState({ monthName: 'September 2026', totalCollection: 0, targetGoal: 10000 });
  const [userSearch, setUserSearch] = useState('');
  const [userSortOrder, setUserSortOrder] = useState('newest');
  const [userPage, setUserPage] = useState(1);
  const USERS_PER_PAGE = 20;
  const [groups, setGroups] = useState([]);
  const [docs, setDocs] = useState([]);
  const [anns, setAnns] = useState([]);
  const [ads, setAds] = useState([]);
  const [studyResources, setStudyResources] = useState([]);
  const [shortlinks, setShortlinks] = useState([]);
  const [shortlinkForm, setShortlinkForm] = useState({ id: '', longUrl: '' });
  const [resourceForm, setResourceForm] = useState({ title: '', url: '', description: '' });
  const [newAnn, setNewAnn] = useState({ title: '', content: '', type: 'INFO' });
  const [adForm, setAdForm] = useState({ title: '', link: '', file: null, type: 'BANNER', externalUrl: '', useAdSense: false, adSlot: '' });
  const [msg, setMsg] = useState(null);
  const [newAdminEmail, setNewAdminEmail] = useState('');
  const [newAdminRole, setNewAdminRole] = useState('ADMIN');
  // ── BEU NOTIFICATIONS STATE ──
  const [beuNotifications, setBeuNotifications] = useState([]);
  const [beuForm, setBeuForm] = useState({ board: '', noticedate: new Date().toISOString().split('T')[0], pdfUrl: '', isimportant: 0 });
  const [beuSearch, setBeuSearch] = useState('');
  const [lastAutoCheck, setLastAutoCheck] = useState(null);
  const [autoChecking, setAutoChecking] = useState(false);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [loadingOverlayVisible, setLoadingOverlayVisible] = useState(false);
  const [syncingUsers, setSyncingUsers] = useState(false);
  const [quotaExceededError, setQuotaExceededError] = useState(false);

  // ── UPLOAD STATE ──
  const [docForm, setDocForm] = useState({ title: '', subject: '', selectedSubjectId: 'new', category: 'NOTES', branch: 'CSE', semester: '1', file: null, externalUrl: '' });
  const [newGroup, setNewGroup] = useState({ name: '', description: '', code: '' });
  const [currentFolder, setCurrentFolder] = useState(null);
  const [navHistory, setNavHistory] = useState([]);

  // Get all subject folders (type: 'folder') for the currently selected branch, semester, and category in the form
  const availableSubjects = React.useMemo(() => {
    return docs.filter(d => 
      d.type === 'folder' && 
      d.branch === docForm.branch && 
      String(d.semester) === String(docForm.semester) &&
      d.category === docForm.category
    );
  }, [docs, docForm.branch, docForm.semester, docForm.category]);

  const [beuNoticeFilter, setBeuNoticeFilter] = React.useState('all'); // 'all', 'central', 'colleges'

  // Filtered BEU notices based on search & source filter
  const filteredBeuNotices = React.useMemo(() => {
    let list = beuNotifications;
    if (beuNoticeFilter === 'central') {
      list = list.filter(n => !n.isCollegeNotice);
    } else if (beuNoticeFilter === 'colleges') {
      list = list.filter(n => n.isCollegeNotice);
    }

    if (!beuSearch.trim()) return list;
    const q = beuSearch.toLowerCase();
    return list.filter(n => 
      (n.title || n.board || '').toLowerCase().includes(q) ||
      (n.date || n.noticedate || '').toLowerCase().includes(q) ||
      (n.shortName || '').toLowerCase().includes(q) ||
      (n.district || '').toLowerCase().includes(q) ||
      String(n.id).includes(q)
    );
  }, [beuNotifications, beuSearch, beuNoticeFilter]);

  // Access Control
  const userEmail = (user?.email || '').trim().toLowerCase();
  const userRole = (user?.role || '').trim().toUpperCase();
  const isSuper = 
    userEmail === 'prince86944@gmail.com' || 
    userEmail === 'prince8694@gmail.com' || 
    userRole === 'SUPER_ADMIN' || 
    user?.role === ROLES?.SUPER_ADMIN || 
    user?.role === 'super_admin';
  const isAdmin = 
    isSuper || 
    userRole === 'ADMIN' || 
    user?.role === ROLES?.ADMIN || 
    user?.role === 'admin'; 

  const flash = (text, type = 'ok') => {
    setMsg({ text, type });
    setTimeout(() => setMsg(null), 4000);
  };

  const getUserTimestamp = (u) => {
    const val = u?.createdAt || u?.lastLogin || u?.updatedAt || u?.metadata?.creationTime;
    if (!val) return 0;
    try {
      if (typeof val?.toDate === 'function') return val.toDate().getTime();
      if (val?.seconds) return val.seconds * 1000;
      const parsed = new Date(val).getTime();
      return isNaN(parsed) ? 0 : parsed;
    } catch (_) {
      return 0;
    }
  };

  const getJoinDate = (u) => {
    const val = u?.createdAt || u?.lastLogin || u?.updatedAt || u?.metadata?.creationTime;
    if (!val) return 'Recent Scholar';
    try {
      let dateObj;
      if (val?.toDate) {
        dateObj = val.toDate();
      } else if (val?.seconds) {
        dateObj = new Date(val.seconds * 1000);
      } else {
        dateObj = new Date(val);
      }
      if (isNaN(dateObj.getTime()) || dateObj.getTime() === 0) return 'Recent Scholar';
      return dateObj.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
    } catch(e) {
      return 'Recent Scholar';
    }
  };

  const getFormattedDate = (val) => {
    if (!val) return 'N/A';
    try {
      let dateObj;
      if (val.toDate) {
        dateObj = val.toDate();
      } else if (val.seconds) {
        dateObj = new Date(val.seconds * 1000);
      } else {
        dateObj = new Date(val);
      }
      return dateObj.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
    } catch(e) {
      return String(val);
    }
  };

  const filteredAndSortedUsers = React.useMemo(() => {
    const query = userSearch.toLowerCase().trim();
    return users.filter(u => {
      if (!query) return true;
      const phoneVal = String(u.phone || u.phoneNumber || u.mobile || u.whatsapp || u.contact || u.phone_number || '');
      return (
        (u.id || '').toLowerCase().includes(query) ||
        (u.uid || '').toLowerCase().includes(query) ||
        (u.name || '').toLowerCase().includes(query) ||
        (u.email || '').toLowerCase().includes(query) ||
        phoneVal.toLowerCase().includes(query) ||
        (u.role || '').toLowerCase().includes(query) ||
        (u.homeDistrict || '').toLowerCase().includes(query) ||
        (u.district || '').toLowerCase().includes(query) ||
        (u.home_district || '').toLowerCase().includes(query) ||
        (u.collegeName || '').toLowerCase().includes(query) ||
        (u.college || '').toLowerCase().includes(query) ||
        (u.college_name || '').toLowerCase().includes(query) ||
        (u.branch || '').toLowerCase().includes(query) ||
        (u.deviceId || '').toLowerCase().includes(query) ||
        (u.device_id || '').toLowerCase().includes(query)
      );
    }).sort((a, b) => {
      const dateA = getUserTimestamp(a);
      const dateB = getUserTimestamp(b);
      if (dateA === dateB) {
        return (b.id || '').localeCompare(a.id || '');
      }
      return userSortOrder === 'newest' ? dateB - dateA : dateA - dateB;
    });
  }, [users, userSearch, userSortOrder]);

  const totalUserPages = Math.max(1, Math.ceil(filteredAndSortedUsers.length / USERS_PER_PAGE));
  const paginatedUsers = React.useMemo(() => {
    const start = (userPage - 1) * USERS_PER_PAGE;
    return filteredAndSortedUsers.slice(start, start + USERS_PER_PAGE);
  }, [filteredAndSortedUsers, userPage]);

  useEffect(() => {
    setUserPage(1);
  }, [userSearch, userSortOrder]);

  const getAdminHeaders = async () => {
    const headers = { 'Content-Type': 'application/json' };
    if (user?.email) headers['x-user-email'] = user.email;
    try {
      if (auth.currentUser) {
        const idTok = await auth.currentUser.getIdToken();
        if (idTok) headers['Authorization'] = `Bearer ${idTok}`;
      }
    } catch (_) {}
    return headers;
  };

  const mapGroupDoc = (d) => {
    const data = typeof d.data === 'function' ? d.data() : d;
    return {
      id: d.id,
      ...data,
      name: data.name || data.groupName || 'Study Hub',
      code: data.code || data.groupCode || 'N/A',
      memberCount: data.memberCount || (Array.isArray(data.members) ? data.members.length : 1)
    };
  };

  useEffect(() => {
    if (!isAdmin || authLoading) return;
    setLoading(true);

    const apiBase = window.location.hostname === 'localhost' ? 'http://localhost:5000' : '';

    // Fast initial load of stats and data from backend Admin SDK
    const loadStatsFallback = async () => {
      try {
        const headers = await getAdminHeaders();
        const res = await fetch(`${apiBase}/api/admin/stats`, { headers });
        const json = await res.json();
        if (json.success) {
          if (Array.isArray(json.users) && json.users.length > 0) {
            setUsers(prev => {
              if (!prev || prev.length === 0) return json.users;
              const map = new Map();
              json.users.forEach(u => map.set(u.uid || u.id, u));
              prev.forEach(u => map.set(u.uid || u.id, { ...map.get(u.uid || u.id), ...u }));
              return Array.from(map.values());
            });
          }
          if (Array.isArray(json.groups) && json.groups.length > 0) {
            setGroups(prev => (prev && prev.length) ? prev : json.groups.map(mapGroupDoc));
          }
        }
      } catch (err) {
        console.warn('Admin stats fetch error:', err);
      }
    };
    loadStatsFallback();

    const unsubs = [];

    // On-Demand Listener: ONLY listen to users when on 'users' tab
    if (tab === 'users') {
      const unsubUsers = onSnapshot(query(collection(db, 'users'), limit(1000)), (snap) => {
        if (snap && snap.docs) {
          const firestoreUsers = snap.docs.map(d => ({ id: d.id, ...d.data() }));
          setUsers(prev => {
            if (!prev || prev.length === 0) return firestoreUsers;
            const map = new Map();
            prev.forEach(u => map.set(u.uid || u.id, u));
            firestoreUsers.forEach(u => map.set(u.uid || u.id, { ...map.get(u.uid || u.id), ...u }));
            return Array.from(map.values());
          });
          setQuotaExceededError(false);
        }
      }, async (err) => {
        console.warn("Firestore users listener quota or connection error:", err.message);
        setQuotaExceededError(true);
        try {
          const headers = await getAdminHeaders();
          const resp = await fetch(`${apiBase}/api/admin/users`, { headers });
          const json = await resp.json();
          if (json.success && Array.isArray(json.users)) {
            setUsers(json.users);
          }
        } catch (fetchErr) {
          console.error("Failed to fetch admin users from fallback API:", fetchErr);
        }
      });
      unsubs.push(unsubUsers);
    }

    // On-Demand Listener: ONLY listen to groups when on 'groups' tab
    if (tab === 'groups') {
      const groupsCache = new Map();
      const updateGroups = () => {
        if (groupsCache.size > 0) {
          setGroups(Array.from(groupsCache.values()));
        }
      };

      const unsubGroups1 = onSnapshot(query(collection(db, 'Groups'), limit(100)), (snap) => {
        snap.docs.forEach(d => groupsCache.set(d.id, mapGroupDoc(d)));
        updateGroups();
      }, (err) => { setQuotaExceededError(true); });

      const unsubGroups2 = onSnapshot(query(collection(db, 'groups'), limit(100)), (snap) => {
        snap.docs.forEach(d => groupsCache.set(d.id, mapGroupDoc(d)));
        updateGroups();
      }, (err) => { setQuotaExceededError(true); });

      unsubs.push(unsubGroups1, unsubGroups2);
    }

    // On-Demand Listener: ONLY listen to documents when on 'notes' tab
    if (tab === 'notes') {
      const unsubDocs = onSnapshot(query(collection(db, 'documents'), limit(200)), (snap) => {
        setDocs(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      }, (err) => { setQuotaExceededError(true); });
      unsubs.push(unsubDocs);
    }

    // On-Demand Listener: ONLY listen to announcements when on 'broadcasts' tab
    if (tab === 'broadcasts') {
      const unsubAnns = onSnapshot(query(collection(db, 'announcements'), orderBy('createdAt', 'desc'), limit(50)), (snap) => {
        setAnns(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      }, (err) => { setQuotaExceededError(true); });
      unsubs.push(unsubAnns);
    }

    // On-Demand Listener: ONLY listen to ads when on 'ads' tab
    if (tab === 'ads') {
      const unsubAds = onSnapshot(query(collection(db, 'ads'), limit(50)), (snap) => {
        setAds(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      }, (err) => { setQuotaExceededError(true); });
      unsubs.push(unsubAds);
    }

    // On-Demand Listener: ONLY listen to resources when on 'resources' tab
    if (tab === 'resources') {
      const unsubResources = onSnapshot(query(collection(db, 'studyResources'), limit(50)), (snap) => {
        setStudyResources(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      }, (err) => { setQuotaExceededError(true); });
      unsubs.push(unsubResources);
    }

    // On-Demand Listener: ONLY listen to shortlinks when on 'shortlinks' tab
    if (tab === 'shortlinks') {
      const unsubShortlinks = onSnapshot(query(collection(db, 'shortlinks'), limit(50)), (snap) => {
        setShortlinks(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      }, (err) => { setQuotaExceededError(true); });
      unsubs.push(unsubShortlinks);
    }

    // On-Demand Listener: ONLY listen to donors when on 'donors' tab
    if (tab === 'donors') {
      const unsubDonors = onSnapshot(query(collection(db, 'donors'), orderBy('amount', 'desc'), limit(50)), (snap) => {
        setDonors(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      }, (err) => { setQuotaExceededError(true); });
      unsubs.push(unsubDonors);
    }

    // On-Demand Listener: ONLY listen to BEU notifications when on 'beu' or 'beu_notices' tab
    if (tab === 'beu' || tab === 'beu_notices') {
      const unsubBeu = onSnapshot(query(collection(db, 'beu_notifications'), limit(100)), (snap) => {
        const data = snap.docs.map(d => ({ id: d.id, ...d.data() }));
        const parseDate = (d) => {
          if (!d) return 0;
          if (d.includes('-')) return new Date(d).getTime();
          const p = d.split('/');
          if (p.length === 3) return new Date(`${p[2]}-${p[1]}-${p[0]}`).getTime();
          return new Date(d).getTime();
        };
        data.sort((a, b) => {
          const tA = parseDate(a.date || a.noticedate);
          const tB = parseDate(b.date || b.noticedate);
          if (tA === tB) {
              const tsA = a.timestamp?.seconds || 0;
              const tsB = b.timestamp?.seconds || 0;
              return tsB - tsA;
          }
          return tB - tA;
        });
        setBeuNotifications(data);
      }, (err) => { setQuotaExceededError(true); });
      unsubs.push(unsubBeu);
    }

    setLoading(false);
    return () => { 
      unsubs.forEach(fn => {
        try { if (typeof fn === 'function') fn(); } catch (_) {}
      });
    };
  }, [tab, isAdmin, authLoading]);

  // ── SERVER BACKGROUND SYNC MONITOR FOR BEU NOTIFICATIONS ──
  useEffect(() => {
    if (!isAdmin || (tab !== 'beu_notices' && tab !== 'beu')) return;

    let isMounted = true;
    const checkServerCronStatus = async () => {
      try {
        setAutoChecking(true);
        const apiBase = window.location.hostname === 'localhost' ? 'http://localhost:5000' : '';
        const res = await fetch(`${apiBase}/api/beu/notices`);
        const json = await res.json();
        if (json.success && isMounted) {
          if (json.lastAutoCheck) {
            const d = new Date(json.lastAutoCheck);
            setLastAutoCheck(d.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }));
          } else {
            setLastAutoCheck(new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }));
          }
          if (Array.isArray(json.notices)) {
            setBeuNotifications(json.notices.filter(n => n.id !== '_meta'));
          }
        }
      } catch (e) {
        // silent status update
      } finally {
        if (isMounted) setAutoChecking(false);
      }
    };

    checkServerCronStatus();
    const interval = setInterval(checkServerCronStatus, 30 * 1000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, [tab, isAdmin]);

  // Compute and update global unique file stats whenever docs change
  useEffect(() => {
    if (docs.length === 0 || !isAdmin) return;
    const updateStats = async () => {
      try {
        const uniqueNotes = new Set();
        const uniquePYQs = new Set();
        docs.forEach(docItem => {
          if (docItem.type === 'file' && docItem.fileUrl) {
            if (docItem.category === 'NOTES') uniqueNotes.add(docItem.fileUrl);
            if (docItem.category === 'PYQ') uniquePYQs.add(docItem.fileUrl);
          }
        });
        
        await setDoc(doc(db, 'documents', 'unique_counts_metadata'), {
          uniqueNotesCount: uniqueNotes.size,
          uniquePyqsCount: uniquePYQs.size,
          lastUpdated: serverTimestamp()
        }, { merge: true });
      } catch (err) {
        console.error("Error updating stats", err);
      }
    };
    
    const timeout = setTimeout(updateStats, 2000);
    return () => clearTimeout(timeout);
  }, [docs, isAdmin]);

  const approveResource = async (id) => {
    await updateDoc(doc(db, 'studyResources', id), { verified: true });
    flash('Study Resource Approved! ✅');
  };

  const deleteResource = async (id) => {
    if (!window.confirm('Delete this resource permanently?')) return;
    await deleteDoc(doc(db, 'studyResources', id));
    flash('Study Resource Deleted.');
  };

  const addResource = async (e) => {
    e.preventDefault();
    if (!resourceForm.title || !resourceForm.url) { flash('Title & URL required!', 'err'); return; }
    setUploading(true);
    try {
      await addDoc(collection(db, 'studyResources'), {
        title: resourceForm.title.toUpperCase(),
        url: resourceForm.url.trim(),
        description: resourceForm.description.trim(),
        verified: true,
        uploadedBy: user?.email || 'ADMIN',
        createdAt: serverTimestamp()
      });
      setResourceForm({ title: '', url: '', description: '' });
      flash('Study Resource added & auto-approved! 🚀');
    } catch (err) {
      flash('Failed: ' + err.message, 'err');
    } finally {
      setUploading(false);
    }
  };

  const addShortlink = async (e) => {
    e.preventDefault();
    if (!shortlinkForm.id || !shortlinkForm.longUrl) { flash('ID and URL required', 'err'); return; }
    setUploading(true);
    try {
      await setDoc(doc(db, 'shortlinks', shortlinkForm.id.trim()), {
        longUrl: shortlinkForm.longUrl.trim(),
        createdAt: serverTimestamp()
      });
      setShortlinkForm({ id: '', longUrl: '' });
      flash('Shortlink Saved! 🔗');
    } catch (err) {
      flash('Failed: ' + err.message, 'err');
    } finally {
      setUploading(false);
    }
  };

  const deleteShortlink = async (id) => {
    if (!window.confirm('Delete this shortlink?')) return;
    await deleteDoc(doc(db, 'shortlinks', id));
    flash('Shortlink Deleted.');
  };

  // ── USER ACTIONS ──
  const toggleBan = async (uid, banned) => {
    await updateDoc(doc(db, 'users', uid), { banned: !banned });
    flash(banned ? 'User unbanned' : 'User banned');
  };

  const changeRole = async (uid, role) => {
    if (!isSuper) { flash('Only Super Admin can change roles', 'err'); return; }
    await updateDoc(doc(db, 'users', uid), { role });
    flash(`Role updated to ${role}`);
  };

  const deleteUser = async (uid) => {
    if (!isSuper) { flash('Only Super Admin can delete users', 'err'); return; }
    if (!window.confirm('Delete this user permanently?')) return;
    await deleteDoc(doc(db, 'users', uid));
    flash('User deleted');
  };

  const handleEditPhone = async (userObj) => {
    const currentPhone = userObj.phone || userObj.phoneNumber || userObj.mobile || userObj.whatsapp || userObj.contact || userObj.phone_number || '';
    const input = window.prompt(`Scholar "${userObj.name || 'Student'}" (${userObj.email || userObj.id}) ke liye 10-digit Phone Number daalein:`, currentPhone);
    if (input === null) return;
    const cleanPhone = input.replace(/\D/g, '').trim();
    if (input.trim() !== '' && cleanPhone.length < 10) {
      toast.error("Kripya valid 10-digit phone number daalein!");
      return;
    }
    const targetUid = userObj.id || userObj.uid;
    try {
      // 1. Client SDK direct update
      const userDocRef = doc(db, 'users', targetUid);
      await setDoc(userDocRef, { phone: cleanPhone }, { merge: true });
      
      // 2. Server API fallback using Admin SDK (bypasses rules/quotas)
      try {
        const apiBase = window.location.hostname === 'localhost' ? 'http://localhost:5000' : '';
        const headers = await getAdminHeaders();
        await fetch(`${apiBase}/api/admin/update-user-phone`, {
          method: 'POST',
          headers,
          body: JSON.stringify({ uid: targetUid, phone: cleanPhone })
        });
      } catch (_) {}

      setUsers(prev => prev.map(u => (u.id === targetUid || u.uid === targetUid) ? { ...u, phone: cleanPhone } : u));
      flash(`Phone number successfully update ho gaya! 📱✅`, 'ok');
    } catch (err) {
      toast.error("Phone update failed: " + err.message);
    }
  };

  const handleEditAcademics = async (userObj) => {
    const currentCollege = userObj.collegeName || userObj.college || '';
    const currentBranch = userObj.branch || '';
    const currentDistrict = userObj.district || userObj.homeDistrict || '';

    const newCollege = window.prompt(`Scholar "${userObj.name || 'Student'}" ke liye College Name daalein:`, currentCollege);
    if (newCollege === null) return;

    const newBranch = window.prompt(`Branch daalein (e.g. CSE, Civil, ECE, EE, ME):`, currentBranch);
    if (newBranch === null) return;

    const newDistrict = window.prompt(`Home District daalein (e.g. Patna, Gaya, Bhagalpur):`, currentDistrict);
    if (newDistrict === null) return;

    const targetUid = userObj.id || userObj.uid;
    const patchData = {
      collegeName: newCollege.trim(),
      branch: newBranch.trim().toUpperCase(),
      district: newDistrict.trim()
    };

    try {
      // 1. Client SDK direct update
      const userDocRef = doc(db, 'users', targetUid);
      await setDoc(userDocRef, patchData, { merge: true });

      // 2. Server API fallback using Admin SDK
      try {
        const apiBase = window.location.hostname === 'localhost' ? 'http://localhost:5000' : '';
        const headers = await getAdminHeaders();
        await fetch(`${apiBase}/api/admin/update-user-academics`, {
          method: 'POST',
          headers,
          body: JSON.stringify({ uid: targetUid, ...patchData })
        });
      } catch (_) {}

      setUsers(prev => prev.map(u => (u.id === targetUid || u.uid === targetUid) ? { ...u, ...patchData } : u));
      flash(`Academic details update ho gayi! 🎓✅`, 'ok');
    } catch (err) {
      toast.error("Academics update failed: " + err.message);
    }
  };

  const handleAddOrPromoteAdmin = async (e) => {
    e.preventDefault();
    if (!isSuper) {
      flash('Sirf Super Admin naye Admin add ya promote kar sakte hain!', 'err');
      return;
    }
    const emailToSet = newAdminEmail.trim().toLowerCase();
    if (!emailToSet || !emailToSet.includes('@')) {
      flash('Kripya valid email address daalein!', 'err');
      return;
    }

    try {
      const existingUser = users.find(u => (u.email || '').toLowerCase() === emailToSet);
      if (existingUser) {
        await updateDoc(doc(db, 'users', existingUser.id), { role: newAdminRole });
        flash(`✅ ${emailToSet} ko successfully "${newAdminRole}" bana diya gaya!`, 'ok');
      } else {
        await addDoc(collection(db, 'users'), {
          email: emailToSet,
          name: emailToSet.split('@')[0],
          role: newAdminRole,
          createdAt: serverTimestamp(),
          status: 'ACTIVE',
          isVerified: true
        });
        flash(`✅ ${emailToSet} ko new Admin user ke roop me add kar diya gaya!`, 'ok');
      }
      setNewAdminEmail('');
    } catch (err) {
      console.error('Error adding admin:', err);
      flash(`Admin add karne me error: ${err.message}`, 'err');
    }
  };

  const handleSyncUsers = async () => {
    try {
      setSyncingUsers(true);
      flash('Syncing all Firebase Auth users to database... ⏳');
      const headers = await getAdminHeaders();
      const apiBase = window.location.hostname === 'localhost' ? 'http://localhost:5000' : '';
      const res = await fetch(`${apiBase}/api/admin/sync-users`, { method: 'POST', headers });
      const json = await res.json();
      if (json.success) {
        flash(`✅ ${json.message || `Synced ${json.count} users successfully!`}`, 'ok');
        // Refresh users list from API
        const usersRes = await fetch(`${apiBase}/api/admin/users`, { headers });
        const usersJson = await usersRes.json();
        if (usersJson.success && Array.isArray(usersJson.users)) {
          setUsers(usersJson.users);
        }
      } else {
        flash(json.error || json.message || 'User sync failed', 'err');
      }
    } catch (e) {
      flash('Sync error: ' + e.message, 'err');
    } finally {
      setSyncingUsers(false);
    }
  };

  // ── GROUP ACTIONS ──
  const deleteGroup = async (gid) => {
    if (!window.confirm('Delete this group?')) return;
    await deleteDoc(doc(db, 'groups', gid));
    flash('Group removed');
  };

  const approveDoc = async (id) => {
    await updateDoc(doc(db, 'documents', id), { verified: true });
    flash('Document Approved');
  };

  const deleteDocItem = async (id) => {
    const docToDelete = docs.find(d => d.id === id);
    if (docToDelete?.type === 'folder') {
      const children = docs.filter(d => d.parentId === id);
      if (children.length > 0) {
        toast.error(`Cannot delete folder! It contains ${children.length} file(s). Delete or move the files inside first.`);
        return;
      }
      if(!window.confirm(`Delete empty folder '${docToDelete.title}' permanently?`)) return;
    } else {
      if(!window.confirm('Permanent delete this file?')) return;
    }
    
    await deleteDoc(doc(db, 'documents', id));
    flash('Document Deleted');
  };

  const handleCreateGroup = async (e) => {
    e.preventDefault();
    if (!newGroup.name || !newGroup.code) { flash('Name and Code are required', 'err'); return; }
    
    try {
      await addDoc(collection(db, 'groups'), {
        ...newGroup,
        memberCount: 0,
        members: [],
        createdAt: serverTimestamp(),
        createdBy: user.uid
      });
      flash('Official Study Hub Created! 🚀');
      setNewGroup({ name: '', description: '', code: '' });
    } catch (err) {
      flash('Creation failed: ' + err.message, 'err');
    }
  };

  const handleAddDonor = async (e) => {
    e.preventDefault();
    if (!newDonor.name || !newDonor.college || !newDonor.amount) {
      flash('All donor fields are required', 'err');
      return;
    }
    setUploading(true);
    try {
      await addDoc(collection(db, 'donors'), {
        ...newDonor,
        amount: Number(newDonor.amount),
        isMonthly: !!newDonor.isMonthly,
        monthlyPlan: newDonor.isMonthly ? (newDonor.monthlyPlan || 'Monthly Supporter') : 'One-Time',
        createdAt: serverTimestamp()
      });
      flash('Donor added successfully! 💖');
      setNewDonor({ name: '', college: '', amount: '99', isMonthly: true, monthlyPlan: '₹99/month' });
    } catch (err) {
      flash('Error: ' + err.message, 'err');
    } finally {
      setUploading(false);
    }
  };

  const deleteDonor = async (id) => {
    if (!window.confirm('Remove this donor?')) return;
    await deleteDoc(doc(db, 'donors', id));
    flash('Donor removed');
  };

  const handleSaveMonthlyCollection = async (e) => {
    e.preventDefault();
    try {
      const apiBase = window.location.hostname === 'localhost' ? 'http://localhost:5000' : '';
      const res = await fetch(`${apiBase}/api/beu/update-monthly-collection`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          monthName: monthlyTracker.monthName || 'Current Month',
          totalCollection: Number(monthlyTracker.totalCollection) || 0
        })
      });
      const json = await res.json();
      if (!json.success) {
        throw new Error(json.message || 'Server update failed');
      }

      setMonthlyTracker(prev => ({
        ...prev,
        monthName: monthlyTracker.monthName || 'Current Month',
        totalCollection: Number(monthlyTracker.totalCollection) || 0
      }));

      // Try client setDoc if permissions allow, else backend admin SDK already saved it
      try {
        await setDoc(doc(db, 'settings', 'monthlyCollection'), {
          monthName: monthlyTracker.monthName || 'Current Month',
          totalCollection: Number(monthlyTracker.totalCollection) || 0,
          updatedAt: serverTimestamp()
        }, { merge: true });
      } catch (fErr) {
        // Backend SDK saved it, so ignore client rule warning
      }

      flash('Monthly Collection Tracker updated successfully! 💖');
    } catch (err) {
      flash('Error saving monthly collection: ' + err.message, 'err');
    }
  };

  const navigateTo = (folder) => {
    if (!folder) {
      setCurrentFolder(null);
      setNavHistory([]);
      setDocForm(prev => ({ 
        ...prev, 
        selectedSubjectId: 'new',
        subject: ''
      }));
    } else {
      setNavHistory(prev => [...prev, currentFolder].filter(Boolean));
      setCurrentFolder(folder);
      setDocForm(prev => ({ 
        ...prev, 
        selectedSubjectId: folder.id,
        branch: folder.branch || prev.branch,
        semester: String(folder.semester) || prev.semester,
        category: folder.category || prev.category,
        subject: folder.title || ''
      }));
    }
  };

  const goBack = () => {
    const prev = navHistory.pop();
    setCurrentFolder(prev || null);
    setNavHistory([...navHistory]);
    setDocForm(prevForm => ({ 
      ...prevForm, 
      selectedSubjectId: prev ? prev.id : 'new',
      category: prev ? (prev.category || prevForm.category) : prevForm.category,
      subject: prev ? (prev.title || '') : ''
    }));
  };

  const postAnn = async (e) => {
    e.preventDefault();
    if(!newAnn.content) return;
    await addDoc(collection(db, 'announcements'), {
      ...newAnn,
      createdAt: serverTimestamp(),
      createdBy: user.name
    });
    setNewAnn({ title: '', content: '', type: 'INFO' });
    flash('Broadcast Live!');
  };

  const deleteAnn = async (id) => {
    await deleteDoc(doc(db, 'announcements', id));
    flash('Broadcast Removed');
  };
  
  const handleUpload = async (e) => {
    e.preventDefault();
    const { title, subject, category, branch, semester, selectedSubjectId, file, externalUrl } = docForm;

    if (!title) { flash('Title required', 'err'); return; }
    if (selectedSubjectId === 'new' && !subject) { flash('Subject Name required', 'err'); return; }

    if (file) {
      if (!isValidPDF(file)) {
        flash('Invalid PDF file. Ensure it is a .pdf and under 10 MB.', 'err');
        return;
      }
    }

    setLoadingOverlayVisible(true);
    setUploading(true);
    try {
      let finalUrl = externalUrl;
      if (file) {
        const storage = await getFirebaseStorage();
        const { ref, uploadBytes, getDownloadURL } = await import('firebase/storage');
        const fileName = `${Date.now()}_${file.name.replace(/\s+/g, '_')}`;
        const storageRef = ref(storage, `notes/${fileName}`);
        const snapshot = await uploadBytes(storageRef, file);
        finalUrl = await getDownloadURL(snapshot.ref);
      }
      if (!finalUrl) { flash('File or Direct Link required', 'err'); return; }

      let parentFolderId = selectedSubjectId;
      if (selectedSubjectId === 'new') {
        const cleanSubject = subject.trim().toUpperCase();
        const existingFld = docs.find(d =>
          d.type === 'folder' &&
          d.branch === branch &&
          String(d.semester) === String(semester) &&
          d.category === category &&
          d.title?.trim().toUpperCase() === cleanSubject
        );
        if (existingFld) {
          parentFolderId = existingFld.id;
        } else {
          const newFolderRef = await addDoc(collection(db, 'documents'), {
            title: cleanSubject,
            subject: cleanSubject,
            category,
            branch,
            semester,
            fileUrl: '',
            type: 'folder',
            parentId: 'root',
            verified: true,
            createdAt: serverTimestamp()
          });
          parentFolderId = newFolderRef.id;
        }
      }

      const folderDoc = docs.find(d => d.id === parentFolderId) || { title: subject };
      const finalSubject = folderDoc.title || subject;
      await addDoc(collection(db, 'documents'), {
        title,
        subject: finalSubject.toUpperCase(),
        category,
        branch,
        semester,
        fileUrl: finalUrl,
        type: 'file',
        parentId: parentFolderId,
        verified: true,
        createdAt: serverTimestamp()
      });
      flash('Success! Document ready in Library! ✅');
      setDocForm(prev => ({
        ...prev,
        title: '',
        file: null,
        externalUrl: ''
      }));
    } catch (err) {
      console.error('DEPLOY ERROR:', err);
      flash('Deployment failed: ' + err.message, 'err');
    } finally {
      setUploading(false);
      setLoadingOverlayVisible(false);
    }
  };

  const handleAdUpload = async (e) => {
    e.preventDefault();
    if (!adForm.title || !adForm.link) { flash('Campaign Name & Target Link are required!', 'err'); return; }
    
    setUploading(true);
    let timeoutId;

    try {
      let imageUrl = adForm.externalUrl;
      
      if (adForm.file) {
        timeoutId = setTimeout(() => {
          setUploading(false);
          flash('Storage Upload taking too long! ⏳ Try using "Direct Image Link" instead.', 'err');
        }, 30000);

        const storage = await getFirebaseStorage();
        const { ref, uploadBytes, getDownloadURL } = await import('firebase/storage');
        const storageRef = ref(storage, `ads/${Date.now()}_${adForm.file.name.replace(/\s+/g, '_')}`);
        const snapshot = await uploadBytes(storageRef, adForm.file);
        
        if (timeoutId) clearTimeout(timeoutId);
        imageUrl = await getDownloadURL(snapshot.ref);
      }

      if (!imageUrl && !adForm.file) { flash('Bhai, ya toh Image daalo ya Link!', 'err'); setUploading(false); return; }

      await addDoc(collection(db, 'ads'), {
        title: adForm.title.toUpperCase(),
        link: adForm.link,
        imageUrl: imageUrl || "",
        type: adForm.type,
        useAdSense: adForm.useAdSense,
        adSlot: adForm.adSlot || "",
        active: true,
        createdAt: serverTimestamp()
      });
      
      flash('Campaign Deployment Victory! 🚀✨');
      setAdForm({ title: '', link: '', file: null, type: 'BANNER', externalUrl: '', useAdSense: false, adSlot: '' });
    } catch (err) {
      if (timeoutId) clearTimeout(timeoutId);
      console.error("AD DEPLOY ERROR:", err);
      flash('Deployment Failure: ' + (err.code || err.message), 'err');
    } finally {
      if (timeoutId) clearTimeout(timeoutId);
      setUploading(false);
    }
  };

  const deleteAd = async (id) => {
    if(!window.confirm('Remove this Ad?')) return;
    await deleteDoc(doc(db, 'ads', id));
    flash('Ad Removed');
  };

  const toggleAd = async (id, active) => {
    await updateDoc(doc(db, 'ads', id), { active: !active });
    flash(active ? 'Ad Disabled' : 'Ad Activated');
  };

  // ── BEU NOTIFICATION HANDLERS ──
  const addBeuNotification = async (e) => {
    e.preventDefault();
    if (!beuForm.board.trim() || !beuForm.noticedate || !beuForm.pdfUrl.trim()) {
      flash('Title, Date aur PDF URL zaroori hai!', 'err'); return;
    }
    setUploading(true);
    try {
      const maxId = beuNotifications.reduce((m, n) => Math.max(m, Number(n.id) || 0), 0);
      const newId = maxId + 1;
      const filename = beuForm.pdfUrl.split('/').pop().replace(/%20/g, ' ');
      await setDoc(doc(db, 'beu_notifications', String(newId)), {
        id: newId,
        board: beuForm.board.trim(),
        noticedate: beuForm.noticedate,
        pdfUrl: beuForm.pdfUrl.trim(),
        link: filename,
        isimportant: Number(beuForm.isimportant),
        createdAt: serverTimestamp()
      });
      setBeuForm({ board: '', noticedate: new Date().toISOString().split('T')[0], pdfUrl: '', isimportant: 0 });
      flash(`BEU Notification #${newId} add ho gaya! 🔔`);
    } catch (err) {
      flash('Error: ' + err.message, 'err');
    } finally {
      setUploading(false);
    }
  };

  const deleteBeuNotification = async (id) => {
    if (!window.confirm(`BEU Notification #${id} delete karna chahte hain?`)) return;
    await deleteDoc(doc(db, 'beu_notifications', id));
    flash('BEU Notification deleted.');
  };

  const handleSyncBEU = async () => {
    if (!window.confirm("Are you sure you want to trigger a manual sync for BEU notifications? This may take up to 60 seconds.")) return;
    setUploading(true);
    try {
        const url = window.location.hostname === 'localhost' ? 'http://localhost:5000/api/admin/sync-beu' : 'https://apna-college-bihar-6-i1fb.onrender.com/api/admin/sync-beu';
        const response = await fetch(url, { method: 'POST' });
        const data = await response.json();
        if (data.success) {
            flash(data.message);
        } else {
            flash(data.message, 'err');
        }
    } catch (err) {
        flash("Sync failed: " + err.message, 'err');
    } finally {
        setUploading(false);
    }
  };

  if (authLoading) return (
    <div className="flex flex-col items-center justify-center py-40 gap-4">
      <SEO title="Admin Panel | Apna College Bihar" />
      <Loader2 className="w-12 h-12 text-indigo-500 animate-spin" />
      <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Checking Authority...</p>
    </div>
  );

  
  if (!user) {
    return (
      <div className="max-w-md mx-auto my-16 p-6 sm:p-8 bg-white border border-slate-200 rounded-[2rem] text-center shadow-2xl space-y-4">
        <SEO title="Admin Login | Apna College Bihar" />
        <div className="w-14 h-14 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mx-auto shadow-inner">
          <Shield size={28} />
        </div>
        <h2 className="text-xl font-[1000] text-slate-900 uppercase tracking-tight">Admin Authentication Required</h2>
        <p className="text-xs text-slate-500 font-semibold leading-relaxed">Please login with your authorized administrator credentials to manage the portal.</p>
        <a 
          href="/login" 
          className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-[1000] uppercase tracking-wider shadow-lg shadow-indigo-600/30 transition-all active:scale-95"
        >
          Login as Administrator
        </a>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto my-16 p-6 sm:p-8 bg-white border border-red-200 rounded-[2rem] text-center shadow-2xl space-y-4">
        <SEO title="Unauthorized Access | Apna College Bihar" />
        <div className="w-14 h-14 rounded-2xl bg-red-50 text-red-600 flex items-center justify-center mx-auto shadow-inner">
          <Ban size={28} />
        </div>
        <h2 className="text-xl font-[1000] text-slate-900 uppercase tracking-tight">Unauthorized Access</h2>
        <p className="text-xs text-slate-500 font-semibold leading-relaxed">
          Logged in as <strong className="text-slate-800">{user.email || 'User'}</strong>.<br />This account does not have administrator privileges.
        </p>
        <a 
          href="/" 
          className="inline-flex items-center gap-2 px-6 py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-[1000] uppercase tracking-wider transition-all active:scale-95"
        >
          Return to Homepage
        </a>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-2 sm:px-4 md:px-0 pb-12 space-y-5 sm:space-y-6 animate-in fade-in duration-700">
      <LoadingOverlay visible={loadingOverlayVisible} />
      
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-6 bg-[#f8fafc] p-4 sm:p-5 md:p-6 border border-slate-200/80 rounded-2xl sm:rounded-[2rem] shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-red-600/5 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="flex items-center gap-3 sm:gap-4 relative z-10">
          <div className="p-2.5 sm:p-3 bg-indigo-600/20 text-indigo-400 rounded-2xl group hover:scale-110 transition-transform cursor-pointer shrink-0">
             <Shield size={22} className="sm:w-6 sm:h-6" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-[1000] text-slate-900 tracking-tighter uppercase leading-[0.8]">{isSuper?'SUPER OPS':'ADMIN OPS'}</h1>
            <p className="text-[9px] text-slate-500 font-black uppercase tracking-[0.3em] mt-1.5 sm:mt-2">Governance Hub</p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1 px-1 bg-slate-100/70 rounded-2xl border border-slate-200/70 whitespace-nowrap scroll-smooth max-w-full">
           {['overview', 'mentorship', 'syllabus', 'gate_2027', 'users', 'groups', 'notes', 'broadcasts', 'ads', 'resources', 'beu_notices', 'beu_whatsapp', 'donors', 'shortlinks', 'beu_app'].map(t => {
             const isActive = tab === t || (t === 'beu_notices' && tab === 'beu');
             return (
               <button key={t} onClick={()=>setTab(t)}
                 className={`px-4 sm:px-5 py-2 shrink-0 rounded-xl text-[9px] sm:text-[10px] font-[1000] uppercase tracking-wider transition-all cursor-pointer ${isActive ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-900/25 scale-[1.02]' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-200/60'}`}>
                 {t === 'mentorship' ? '🎓 Mentorship' : t === 'syllabus' ? '📚 Syllabus' : t === 'beu_notices' ? '🔔 BEU Notices' : t === 'beu_whatsapp' ? '📢 BEU WhatsApp' : t === 'beu_app' ? '📱 BEU Vision APK' : t}
               </button>
             );
           })}
        </div>
      </div>

      {msg && (
        <div className={`p-4 rounded-2xl border flex items-center gap-3 animate-in zoom-in duration-300 ${msg.type==='ok'?'bg-emerald-600/20 text-emerald-400 border-emerald-50-30':'bg-red-600/20 text-red-400 border-red-500/30'}`}>
          <AlertCircle size={18}/> <span className="text-[13px] font-bold uppercase tracking-tight">{msg.text}</span>
        </div>
      )}

      {/* ── MENTORSHIP TAB ── */}
      {tab === 'mentorship' && (
        <AdminMentorship flash={flash} />
      )}

      {/* ── SYLLABUS MANAGER TAB ── */}
      {tab === 'syllabus' && (
        <AdminSyllabusManager flash={flash} />
      )}



      {/* ── SHORTLINKS TAB ── */}
      {tab === 'shortlinks' && (
        <div className="bg-white rounded-[2rem] border border-slate-200/80 overflow-hidden shadow-2xl p-6 md:p-8 animate-in fade-in duration-500">
          <div className="flex items-center gap-4 mb-8 border-b border-slate-100 pb-6">
            <div className="p-3 bg-indigo-50 text-indigo-500 rounded-2xl">
              <span className="text-2xl">🔗</span>
            </div>
            <div>
              <h2 className="text-lg font-black uppercase text-slate-800 tracking-tight">Short Links Manager</h2>
              <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Manage dynamic redirects instantly</p>
            </div>
          </div>
          
          <form onSubmit={addShortlink} className="flex flex-col md:flex-row gap-4 mb-8 bg-slate-50 p-4 rounded-2xl border border-slate-100">
            <input 
              value={shortlinkForm.id} 
              onChange={e => setShortlinkForm({...shortlinkForm, id: e.target.value.replace(/[^a-zA-Z0-9-]/g, '').toLowerCase()})} 
              placeholder="Short ID (e.g. chem-unit1)" 
              className="flex-1 bg-white border border-slate-200 p-4 rounded-xl font-bold text-xs focus:border-indigo-500 outline-none transition-colors" 
              required 
            />
            <input 
              value={shortlinkForm.longUrl} 
              onChange={e => setShortlinkForm({...shortlinkForm, longUrl: e.target.value})} 
              placeholder="Long URL (e.g. https://youtube.com/...)" 
              className="flex-[2] bg-white border border-slate-200 p-4 rounded-xl font-bold text-xs focus:border-indigo-500 outline-none transition-colors" 
              required 
            />
            <button type="submit" disabled={uploading} className="bg-indigo-600 hover:bg-indigo-500 text-white font-black px-8 py-4 rounded-xl uppercase tracking-widest text-[10px] transition-all disabled:opacity-50">
              {uploading ? 'Saving...' : 'Add Link'}
            </button>
          </form>

          <div className="grid gap-4">
            {shortlinks.map(link => (
              <div key={link.id} className="flex flex-col md:flex-row justify-between md:items-center bg-white border border-slate-200 p-5 rounded-2xl gap-4 hover:border-indigo-200 transition-colors group">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="px-2 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-widest rounded-md">ID: {link.id}</span>
                  </div>
                  <p className="text-[11px] text-slate-500 font-mono truncate w-full" title={link.longUrl}>{link.longUrl}</p>
                  <a href={`https://apnacollegebihar.online/p/${link.id}`} target="_blank" rel="noreferrer" className="inline-block text-[10px] text-blue-500 hover:text-blue-600 font-bold mt-2">
                    🔗 apnacollegebihar.online/p/{link.id}
                  </a>
                </div>
                <button onClick={() => deleteShortlink(link.id)} className="p-3 bg-rose-50 text-rose-500 rounded-xl hover:bg-rose-500 hover:text-white transition-colors self-start md:self-auto opacity-100 md:opacity-0 group-hover:opacity-100">
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
            {shortlinks.length === 0 && (
              <div className="text-center py-12 text-slate-400 font-black text-xs uppercase tracking-widest border-2 border-dashed border-slate-100 rounded-2xl">
                No shortlinks found
              </div>
            )}
          </div>
        </div>
      )}

      {/* ── OVERVIEW TAB ── */}
      {tab==='overview' && (
        <div className="space-y-6">
          {/* Apna College Bihar Official Mobile APK Direct Download Card */}
          <div className="bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 rounded-[2rem] md:rounded-[2.5rem] p-6 sm:p-8 border border-emerald-500/30 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-emerald-500 text-slate-950 text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-bl-2xl shadow-sm flex items-center gap-1.5">
              <CheckCircle2 size={12} className="text-slate-950" />
              Latest Build 5 (v1.1) • Ready to Install
            </div>

            <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="space-y-3 flex-1">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-600 text-white flex items-center justify-center shadow-lg shadow-emerald-600/30 shrink-0">
                    <Smartphone size={28} />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-[1000] text-white tracking-tight flex items-center gap-2">
                      Apna College Bihar Mobile APK
                    </h2>
                    <p className="text-xs text-emerald-300 font-bold uppercase tracking-wider mt-0.5">
                      Signed Release • v1.1 (Build 5) · File: apna-college-bihar-v5.apk
                    </p>
                  </div>
                </div>

                <p className="text-xs text-slate-300 font-medium leading-relaxed max-w-2xl">
                  Latest signed Apna College Bihar Android APK (com.apnacollegebihar.online). Isme updated 1-8th Semester Syllabus (unit names aur practicals ke saath), BEU Notes/PYQs, App Hub, Focus Blocker aur offline cache optimization shaamil hai.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="/admin-assets/apna-college-bihar-v5.apk"
                    download="apna-college-bihar-v5.apk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-[1000] rounded-2xl text-xs uppercase tracking-wider shadow-xl shadow-emerald-950/40 transition-all transform active:scale-95 cursor-pointer"
                  >
                    <Download size={16} />
                    Download ACB APK (v1.1)
                  </a>

                  <button
                    onClick={() => {
                      const url = window.location.origin + '/admin-assets/apna-college-bihar-v5.apk';
                      navigator.clipboard.writeText(url);
                      flash('Apna College Bihar APK Link Copied!');
                    }}
                    className="px-5 py-3.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl text-xs font-bold text-white transition-all flex items-center gap-2 active:scale-95 cursor-pointer"
                  >
                    <FileText size={14} />
                    Copy Link
                  </button>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 p-4 rounded-2xl shrink-0 flex items-center gap-4 w-full sm:w-auto">
                <div className="text-left space-y-1">
                  <p className="text-[10px] font-black uppercase tracking-widest text-emerald-300">File Details</p>
                  <p className="text-xs font-mono text-white">Size: 18.9 MB</p>
                  <p className="text-xs font-mono text-emerald-400">Version: 1.1 (Build 5)</p>
                  <p className="text-[10px] text-slate-400">Signed Release APK</p>
                </div>
              </div>
            </div>
          </div>

          {/* BEU Vision Mobile APK Direct Download Card for Admin & Mobile Testing */}
          <div className="bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 rounded-[2rem] md:rounded-[2.5rem] p-6 sm:p-8 border border-blue-500/30 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 bg-emerald-500 text-slate-950 text-[10px] font-black uppercase tracking-widest px-4 py-1.5 rounded-bl-2xl shadow-sm flex items-center gap-1.5">
              <CheckCircle2 size={12} className="text-slate-950" />
              Official Build • Ready to Test
            </div>

            <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
              <div className="space-y-3 flex-1">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-blue-600/30 shrink-0">
                    <Smartphone size={28} />
                  </div>
                  <div>
                    <h2 className="text-xl sm:text-2xl font-[1000] text-white tracking-tight flex items-center gap-2">
                      BEU Vision Mobile APK
                    </h2>
                    <p className="text-xs text-blue-300 font-bold uppercase tracking-wider mt-0.5">
                      Production Release · B.Tech 1st - 8th Sem · File: beuvision.apk
                    </p>
                  </div>
                </div>

                <p className="text-xs text-slate-300 font-medium leading-relaxed max-w-2xl">
                  Official BEU Vision Android APK (Latest Production Release). Isme naya Course section (Booster Batches with folder/unit materials), Notes Bundle Packs (₹25, ₹50, ₹70, ₹99), Razorpay live checkout gateway, in-app secure PDF viewer aur 1-8th Semester syllabus active hain.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href="/admin-assets/beuvision.apk"
                    download="beuvision.apk"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-slate-950 font-[1000] rounded-2xl text-xs uppercase tracking-wider shadow-xl shadow-emerald-950/40 transition-all transform active:scale-95 cursor-pointer"
                  >
                    <Download size={16} />
                    Download Latest APK
                  </a>

                  <a
                    href={`https://api.whatsapp.com/send?text=${encodeURIComponent('🚀 *BEU Vision - Official Android App*\n\nBihar Engineering University (BEU) ke students ke liye complete study companion:\n✅ B.Tech 1st - 8th Semester Syllabus\n✅ High-scoring Handwritten Notes (₹25 - ₹99 Combo Packs)\n✅ Booster Batches & In-App Notes Viewer\n✅ 5+ Years Verified PYQ Solutions\n✅ Attendance Tracker & SGPA Calculator\n\n📥 *Download Direct APK:*\n' + window.location.origin + '/admin-assets/beuvision.apk')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3.5 bg-emerald-600 hover:bg-emerald-500 border border-emerald-400/30 rounded-2xl text-xs font-bold text-white transition-all flex items-center gap-2 active:scale-95 cursor-pointer shadow-lg shadow-emerald-950/30"
                  >
                    <MessageCircle size={15} />
                    WhatsApp Share
                  </a>

                  <button
                    onClick={async () => {
                      const url = window.location.origin + '/admin-assets/beuvision.apk';
                      const shareData = {
                        title: 'BEU Vision Android App',
                        text: '🚀 Download BEU Vision Android App for B.Tech Semester Notes, Booster Courses & PYQs:\n' + url,
                        url: url
                      };
                      if (navigator.share) {
                        try {
                          await navigator.share(shareData);
                        } catch (e) {}
                      } else {
                        const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareData.text)}`;
                        window.open(waUrl, '_blank');
                      }
                    }}
                    className="px-5 py-3.5 bg-indigo-600 hover:bg-indigo-500 border border-indigo-400/30 rounded-2xl text-xs font-bold text-white transition-all flex items-center gap-2 active:scale-95 cursor-pointer shadow-lg shadow-indigo-950/30"
                  >
                    <Share2 size={15} />
                    Share APK
                  </button>

                  <button
                    onClick={() => {
                      const url = window.location.origin + '/admin-assets/beuvision.apk';
                      navigator.clipboard.writeText(url);
                      flash('APK Download Link Copied to Clipboard! 📋');
                    }}
                    className="px-5 py-3.5 bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl text-xs font-bold text-white transition-all flex items-center gap-2 active:scale-95 cursor-pointer"
                  >
                    <FileText size={14} />
                    Copy Link
                  </button>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 p-4 rounded-2xl shrink-0 flex items-center gap-4 w-full sm:w-auto">
                <div className="text-left space-y-1">
                  <p className="text-[10px] font-black uppercase tracking-widest text-blue-300">File Details</p>
                  <p className="text-xs font-mono text-white">Size: ~80.4 MB</p>
                  <p className="text-xs font-mono text-emerald-400">Courses: Active (₹49/₹99)</p>
                  <p className="text-[10px] text-slate-400">Android 8.0 - 15+ compatible</p>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: 'Scholars', val: users.filter(x => x.role !== 'ADMIN' && x.role !== 'SUPER_ADMIN').length || users.length, icon: Users },
              { label: 'Study Hubs', val: groups.length, icon: BookOpen },
              { label: 'Knowledge Base', val: docs.length, icon: FileText },
              { label: 'Admins', val: Math.max(1, users.filter(x => x.role === 'ADMIN' || x.role === 'SUPER_ADMIN').length), icon: Shield },
            ].map(s => (
              <div key={s.label} className="bg-white p-6 rounded-[2.5rem] border border-slate-200/80">
                 <div className="flex justify-between items-start mb-4">
                   <div className="p-2.5 bg-slate-100 text-slate-500 rounded-xl"><s.icon size={18}/></div>
                   <BarChart3 size={12} className="text-slate-800" />
                 </div>
                 <p className="text-[9px] font-black uppercase tracking-widest text-slate-500 mb-1">{s.label}</p>
                 <p className="text-2xl font-black text-slate-900">{s.val}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ── USERS TAB ── */}
      {tab==='users' && (
        <div className="space-y-6">
          {/* Admin Management Card */}
          {isSuper && (
            <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 p-6 md:p-8 rounded-[2rem] md:rounded-[3rem] border border-indigo-500/30 text-white shadow-xl">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
                <div>
                  <h3 className="text-base font-black uppercase tracking-tight flex items-center gap-2 text-white">
                    <Shield size={20} className="text-indigo-400" /> Admin & Super Admin Management
                  </h3>
                  <p className="text-xs text-indigo-200/80 font-medium mt-1">
                    Kisi bhi user ka email daal kar use turant <strong>ADMIN</strong> ya <strong>SUPER_ADMIN</strong> banayein.
                  </p>
                </div>
                <span className="px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-400/30 text-[10px] font-black uppercase tracking-wider self-start md:self-auto">
                  👑 Super Admin Access
                </span>
              </div>

              <form onSubmit={handleAddOrPromoteAdmin} className="flex flex-col sm:flex-row items-center gap-3">
                <input 
                  type="email" 
                  value={newAdminEmail}
                  onChange={(e) => setNewAdminEmail(e.target.value)}
                  placeholder="admin-email@gmail.com"
                  className="w-full sm:flex-1 bg-white/10 border border-white/20 rounded-2xl px-4 py-3 text-xs font-bold text-white placeholder-slate-400 outline-none focus:border-indigo-400"
                  required
                />
                <select 
                  value={newAdminRole}
                  onChange={(e) => setNewAdminRole(e.target.value)}
                  className="w-full sm:w-auto bg-slate-800 border border-white/20 rounded-2xl px-4 py-3 text-xs font-bold text-white outline-none cursor-pointer"
                >
                  <option value="ADMIN">ADMIN Role</option>
                  <option value="SUPER_ADMIN">SUPER_ADMIN Role</option>
                  <option value="STUDENT">STUDENT (Demote)</option>
                </select>
                <button 
                  type="submit"
                  className="w-full sm:w-auto px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl text-xs font-black uppercase tracking-wider transition-all shadow-lg shadow-indigo-600/30 active:scale-95 whitespace-nowrap"
                >
                  + Add / Assign Admin
                </button>
              </form>
            </div>
          )}

          {quotaExceededError && (
            <div className="bg-amber-50 border border-amber-200/80 p-5 rounded-[2rem] flex flex-col sm:flex-row items-center justify-between gap-4 text-amber-900 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-amber-100 rounded-xl text-amber-700">
                  <AlertCircle size={18} />
                </div>
                <div>
                  <p className="text-xs font-black uppercase tracking-tight">Firebase Firestore Read Quota Exceeded (50k Free Limit)</p>
                  <p className="text-[11px] text-amber-700/80 font-medium">Real-time listener paused temporarily. User list is loaded from server backend. Quota resets daily at midnight PST.</p>
                </div>
              </div>
              <button 
                onClick={handleSyncUsers} 
                disabled={syncingUsers}
                className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-[10px] font-black uppercase tracking-wider whitespace-nowrap shadow transition-all active:scale-95 disabled:opacity-50"
              >
                {syncingUsers ? "Syncing..." : "Sync All 160+ Users"}
              </button>
            </div>
          )}

          <div className="bg-white rounded-2xl md:rounded-3xl border border-slate-200/90 shadow-xl overflow-hidden animate-in fade-in duration-500">
            <div className="p-4 md:p-6 border-b border-slate-200/70 flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-50/50">
              <div className="flex items-center gap-3">
                <h2 className="text-sm font-black uppercase text-slate-700 tracking-wider flex items-center gap-2">
                  <span>Scholar Directory</span>
                </h2>
                <span className="px-2.5 py-0.5 rounded-full bg-blue-100 text-blue-700 text-[10px] font-black">
                  {users.length} Total
                </span>
                {filteredAndSortedUsers.length !== users.length && (
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-bold">
                    {filteredAndSortedUsers.length} Found
                  </span>
                )}
              </div>
              <div className="flex flex-col sm:flex-row items-center gap-3 w-full md:w-auto">
                <button
                   onClick={handleSyncUsers}
                   disabled={syncingUsers}
                   className="w-full sm:w-auto flex items-center justify-center gap-2 px-3.5 py-2 bg-blue-50 text-blue-600 hover:bg-blue-100 active:scale-95 rounded-xl text-[11px] font-black uppercase tracking-wider transition-all disabled:opacity-50 border border-blue-200/60 shadow-xs cursor-pointer"
                   title="Sync all registered Firebase Auth users into the database"
                >
                   <RefreshCw size={13} className={syncingUsers ? "animate-spin" : ""} />
                   <span>{syncingUsers ? "Syncing..." : "Sync Auth Users"}</span>
                </button>
                <div className="relative group w-full sm:w-64">
                   <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500" size={14} />
                   <input 
                     value={userSearch}
                     onChange={(e) => setUserSearch(e.target.value)}
                     placeholder="Search Name/Phone/College/UID..." 
                     className="w-full bg-white border border-slate-200 focus:border-blue-500 rounded-xl py-2 pl-9 pr-3 text-slate-900 text-xs font-semibold outline-none transition-colors" 
                   />
                </div>
                <select 
                   value={userSortOrder} 
                   onChange={e => setUserSortOrder(e.target.value)}
                   className="w-full sm:w-auto bg-white border border-slate-200 focus:border-blue-500 rounded-xl py-2 px-3 text-slate-700 text-xs font-bold outline-none cursor-pointer"
                >
                   <option value="newest">Newest Joined</option>
                   <option value="oldest">Oldest Joined</option>
                </select>
              </div>
           </div>

           {/* MOBILE CARDS VIEW (md:hidden) */}
           <div className="block md:hidden divide-y divide-slate-100 p-3 space-y-3">
             {paginatedUsers.map(u => {
               const phone = u.phone || u.phoneNumber || u.mobile || u.whatsapp || u.contact || u.phone_number || '';
               return (
                 <div key={u.id} className="bg-slate-50/70 border border-slate-200/90 rounded-2xl p-4 space-y-3 shadow-xs">
                   <div className="flex items-start justify-between gap-3">
                     <div className="flex items-center gap-3 min-w-0">
                       <div className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center font-black text-white text-xs shrink-0 shadow-xs">
                         {u.name?.charAt(0).toUpperCase() || 'S'}
                       </div>
                       <div className="min-w-0">
                         <p className="text-xs font-black text-slate-900 uppercase truncate">{u.name || 'Scholar'}</p>
                         <p className="text-[11px] font-semibold text-slate-600 truncate">{u.email || 'No email'}</p>
                         <p className="text-[9px] font-mono text-slate-400 truncate mt-0.5 select-all">UID: {u.id || u.uid}</p>
                       </div>
                     </div>
                     <span className={`text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider shrink-0 ${
                       u.role === ROLES.SUPER_ADMIN ? 'bg-amber-100 text-amber-700 border border-amber-200' :
                       u.role === ROLES.ADMIN ? 'bg-indigo-100 text-indigo-700 border border-indigo-200' :
                       'bg-slate-100 text-slate-600 border border-slate-200'
                     }`}>
                       {u.role || 'STUDENT'}
                     </span>
                   </div>

                   <div className="grid grid-cols-2 gap-2 text-[10px] bg-white p-2.5 rounded-xl border border-slate-100 font-medium">
                     <div>
                       <span className="text-slate-400 block text-[9px] font-bold uppercase">Phone:</span>
                       {phone ? (
                         <div className="flex items-center gap-1.5 flex-wrap">
                           <a href={`tel:${phone}`} className="font-mono font-bold text-emerald-700 flex items-center gap-1 hover:underline">
                             <Phone size={10} className="text-emerald-600" />
                             {phone}
                           </a>
                           <button type="button" onClick={() => handleEditPhone(u)} className="p-0.5 text-slate-400 hover:text-blue-600 rounded" title="Edit phone">
                             <Edit2 size={10} />
                           </button>
                         </div>
                       ) : (
                         <div className="flex items-center gap-1.5">
                           <span className="text-slate-400 italic text-[10px]">Not linked</span>
                           <button type="button" onClick={() => handleEditPhone(u)} className="text-[9px] text-blue-600 font-bold underline hover:text-blue-800">
                             + Add
                           </button>
                         </div>
                       )}
                     </div>
                     <div>
                       <div className="flex items-center justify-between">
                         <span className="text-slate-400 block text-[9px] font-bold uppercase">College:</span>
                         <button type="button" onClick={() => handleEditAcademics(u)} className="text-[9px] text-blue-600 font-bold hover:underline flex items-center gap-0.5">
                           <Edit2 size={10} /> Edit
                         </button>
                       </div>
                       <span className="font-bold text-slate-700 truncate block" title={u.collegeName || u.college}>{u.collegeName || u.college || 'N/A'}</span>
                     </div>
                     <div>
                       <span className="text-slate-400 block text-[9px] font-bold uppercase">District / Branch:</span>
                       <span className="font-bold text-slate-700">{u.district || u.homeDistrict || 'N/A'} {u.branch ? `• ${u.branch}` : ''}</span>
                     </div>
                     <div>
                       <span className="text-slate-400 block text-[9px] font-bold uppercase">Joined Date:</span>
                       <span className="font-bold text-slate-700">{getJoinDate(u)}</span>
                     </div>
                   </div>

                   {/* Operations Row */}
                   <div className="flex items-center justify-between pt-1 border-t border-slate-200/60">
                     <span className={`text-[9px] font-black px-2 py-0.5 rounded-full uppercase tracking-tight ${u.banned ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-700'}`}>
                       {u.banned ? 'BANNED' : u.status || 'ACTIVE'}
                     </span>

                     <div className="flex items-center gap-1.5">
                       {u.role !== ROLES.SUPER_ADMIN && (
                         <button 
                           onClick={() => toggleBan(u.id, u.banned)} 
                           className={`px-2.5 py-1.5 rounded-xl text-[10px] font-bold transition-all flex items-center gap-1 ${u.banned ? 'bg-emerald-600 text-white' : 'bg-red-50 text-red-600 border border-red-200'}`}
                         >
                           {u.banned ? <UserCheck size={12}/> : <Ban size={12}/>}
                           <span>{u.banned ? 'Unban' : 'Ban'}</span>
                         </button>
                       )}
                       {isSuper && u.role !== ROLES.SUPER_ADMIN && (
                         <button 
                           onClick={() => changeRole(u.id, u.role === 'STUDENT' ? 'ADMIN' : 'STUDENT')} 
                           className="px-2.5 py-1.5 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 rounded-xl text-[10px] font-bold flex items-center gap-1"
                         >
                           {u.role === 'STUDENT' ? <UserPlus size={12}/> : <UserMinus size={12}/>}
                           <span>{u.role === 'STUDENT' ? 'Make Admin' : 'Demote'}</span>
                         </button>
                       )}
                       {u.role !== ROLES.SUPER_ADMIN && (
                         <button 
                           onClick={() => deleteUser(u.id)} 
                           className="p-1.5 bg-slate-100 hover:bg-red-50 text-slate-400 hover:text-red-600 rounded-xl transition-colors"
                           title="Delete User"
                         >
                           <Trash2 size={13}/>
                         </button>
                       )}
                     </div>
                   </div>
                 </div>
               );
             })}
             {paginatedUsers.length === 0 && (
               <div className="text-center py-10 text-slate-400 text-xs font-bold uppercase tracking-wider">
                 No scholars found matching your search.
               </div>
             )}
           </div>

           {/* DESKTOP TABLE VIEW (hidden md:block) */}
           <div className="hidden md:block overflow-x-auto">
             <table className="w-full text-left">
               <thead>
                 <tr className="bg-slate-100/70 text-[10px] font-black uppercase tracking-wider text-slate-500 border-b border-slate-200/80">
                   <th className="py-3 px-5">Identity & UID</th>
                   <th className="py-3 px-5">Contact</th>
                   <th className="py-3 px-5">Academics</th>
                   <th className="py-3 px-5">Rank & Status</th>
                   <th className="py-3 px-5">Timeline</th>
                   <th className="py-3 px-5 text-right">Operations</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-slate-100">
                 {paginatedUsers.map(u => {
                   const phone = u.phone || u.phoneNumber || u.mobile || u.whatsapp || u.contact || u.phone_number || '';
                   return (
                     <tr key={u.id} className="hover:bg-slate-50/80 transition-colors group">
                       {/* Identity & UID */}
                       <td className="py-3 px-5">
                          <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center font-black text-white text-[11px] group-hover:scale-105 transition-transform shrink-0">
                                {u.name?.charAt(0).toUpperCase() || 'S'}
                              </div>
                             <div className="min-w-0">
                                <p className="text-xs font-black text-slate-900 uppercase tracking-tight truncate max-w-[170px]">{u.name || 'Scholar'}</p>
                                <p className="text-[11px] font-medium text-slate-500 truncate max-w-[170px]">{u.email || 'No email'}</p>
                                <p className="text-[9px] font-mono text-slate-400 truncate max-w-[170px] select-all" title={u.id || u.uid}>ID: {u.id || u.uid}</p>
                             </div>
                          </div>
                       </td>

                       {/* Contact */}
                       <td className="py-3 px-5">
                          <div className="space-y-1">
                            {phone ? (
                              <div className="flex items-center gap-1.5 flex-wrap">
                                <a 
                                  href={`tel:${phone}`} 
                                  className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200/80 rounded-lg text-[11px] font-mono font-bold transition-colors"
                                  title="Click to call"
                                >
                                  <Phone size={11} className="text-emerald-600 shrink-0" />
                                  <span>{phone}</span>
                                </a>
                                <button
                                  type="button"
                                  onClick={() => handleEditPhone(u)}
                                  className="p-1 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                  title="Edit phone number"
                                >
                                  <Edit2 size={11} />
                                </button>
                              </div>
                            ) : (
                              <div className="flex items-center gap-1.5">
                                <span className="text-[11px] text-slate-400 font-medium italic">No phone linked</span>
                                <button
                                  type="button"
                                  onClick={() => handleEditPhone(u)}
                                  className="px-2 py-0.5 text-[10px] font-bold text-blue-600 hover:text-white hover:bg-blue-600 bg-blue-50 border border-blue-200 rounded-md transition-all shadow-xs"
                                  title="Link Phone Number"
                                >
                                  + Add Phone
                                </button>
                              </div>
                            )}
                            <div className="flex items-center gap-1.5">
                              {u.wantsCall !== undefined && (
                                <span title={u.wantsCall ? "User wants calls from ACB team" : "User does not want calls"} className={`text-[8px] font-black px-1.5 py-0.5 rounded-full uppercase tracking-tight ${u.wantsCall ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                                  {u.wantsCall ? 'Call OK' : 'No Call'}
                                </span>
                              )}
                              <span className={`text-[8px] font-black px-1.5 py-0.5 rounded-full uppercase tracking-tight ${u.banned ? 'bg-red-100 text-red-600' : 'bg-emerald-100 text-emerald-700'}`}>
                                {u.banned ? 'BANNED' : u.status || 'ACTIVE'}
                              </span>
                            </div>
                          </div>
                       </td>

                       {/* Academics */}
                       <td className="py-3 px-5">
                          <div className="max-w-[210px] space-y-1">
                             <div className="flex items-center justify-between gap-1.5">
                               <p className="text-xs font-bold text-slate-800 uppercase tracking-tight truncate" title={u.collegeName || u.college || u.college_name}>
                                 {u.collegeName || u.college || u.college_name || <span className="text-slate-400 italic font-normal">N/A</span>}
                               </p>
                               <button
                                 type="button"
                                 onClick={() => handleEditAcademics(u)}
                                 className="p-1 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors shrink-0"
                                 title="Edit College / Branch / District"
                               >
                                 <Edit2 size={11} />
                               </button>
                             </div>
                             <p className="text-[10px] font-semibold text-slate-500 uppercase truncate">
                               Dist: <span className="text-indigo-600 font-bold">{u.homeDistrict || u.district || u.home_district || 'N/A'}</span>
                               {u.branch ? ` • ${u.branch}` : ''}
                             </p>
                             {u.dob && (
                               <p className="text-[9px] text-slate-400 truncate">
                                 DOB: {new Date(u.dob).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                               </p>
                             )}
                          </div>
                       </td>

                       {/* Rank & Status */}
                       <td className="py-3 px-5">
                          <div className="space-y-1">
                             <div className="flex items-center gap-1.5">
                                <Shield size={12} className={u.role===ROLES.SUPER_ADMIN?'text-amber-500':u.role===ROLES.ADMIN?'text-blue-500':'text-slate-500'} />
                                <span className="text-[10px] font-black text-slate-700 uppercase tracking-wider">{u.role || 'STUDENT'}</span>
                             </div>
                             <div>
                                <span className={`text-[8px] font-black px-1.5 py-0.5 rounded-full uppercase tracking-tight ${u.is_verified || u.isVerified || u.emailVerified ? 'bg-blue-50 text-blue-600 border border-blue-100' : 'bg-slate-100 text-slate-400'}`}>
                                  {u.is_verified || u.isVerified || u.emailVerified ? 'Verified' : 'Unverified'}
                                </span>
                             </div>
                          </div>
                       </td>

                       {/* Activity Timeline */}
                       <td className="py-3 px-5">
                          <div className="space-y-0.5 text-[10px]">
                             <p className="text-slate-600 font-medium">
                               Joined: <strong className="text-slate-900">{getJoinDate(u)}</strong>
                             </p>
                             <p className="text-slate-400 text-[9px]">
                               Active: {getFormattedDate(u.lastLogin || u.last_login)}
                             </p>
                          </div>
                       </td>

                       {/* Operations */}
                       <td className="py-3 px-5 text-right space-x-1.5 whitespace-nowrap">
                          {u.role !== ROLES.SUPER_ADMIN && (
                            <button onClick={()=>toggleBan(u.id, u.banned)} className={`p-1.5 rounded-xl transition-all ${u.banned?'bg-emerald-50 text-emerald-600 hover:bg-emerald-100 border border-emerald-200':'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200'}`} title={u.banned ? 'Unban User' : 'Ban User'}>
                               {u.banned ? <UserCheck size={14}/> : <Ban size={14}/>}
                            </button>
                          )}
                          {isSuper && u.role !== ROLES.SUPER_ADMIN && (
                            <button onClick={()=>changeRole(u.id, u.role==='STUDENT'?'ADMIN':'STUDENT')} className="p-1.5 bg-indigo-50 text-indigo-600 hover:bg-indigo-100 border border-indigo-200 rounded-xl" title={u.role === 'STUDENT' ? 'Promote to Admin' : 'Demote to Student'}>
                              {u.role==='STUDENT'?<UserPlus size={14}/>:<UserMinus size={14}/>}
                            </button>
                          )}
                          {u.role!==ROLES.SUPER_ADMIN && (
                            <button onClick={()=>deleteUser(u.id)} className="p-1.5 bg-slate-100 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-colors" title="Delete User"><Trash2 size={14}/></button>
                          )}
                       </td>
                     </tr>
                   );
                 })}
                 {paginatedUsers.length === 0 && (
                   <tr>
                     <td colSpan={6} className="py-12 text-center text-slate-400 text-xs font-bold uppercase tracking-wider">
                       No scholars found matching your search.
                     </td>
                   </tr>
                 )}
               </tbody>
             </table>
           </div>

           {/* PAGINATION FOOTER */}
           <div className="p-3.5 sm:p-4 bg-slate-50 border-t border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
             <span className="text-slate-500 font-medium">
               Showing <strong className="text-slate-800">{filteredAndSortedUsers.length === 0 ? 0 : (userPage - 1) * USERS_PER_PAGE + 1}</strong> to <strong className="text-slate-800">{Math.min(userPage * USERS_PER_PAGE, filteredAndSortedUsers.length)}</strong> of <strong className="text-slate-800">{filteredAndSortedUsers.length}</strong> scholars
             </span>
             <div className="flex items-center gap-2">
               <button
                 onClick={() => setUserPage(p => Math.max(p - 1, 1))}
                 disabled={userPage <= 1}
                 className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center gap-1 shadow-xs cursor-pointer"
               >
                 <ChevronLeft size={14} />
                 <span>Prev</span>
               </button>
               <span className="px-3 py-1 text-slate-600 font-bold text-xs bg-white border border-slate-200 rounded-xl">
                 Page {userPage} of {totalUserPages}
               </span>
               <button
                 onClick={() => setUserPage(p => Math.min(p + 1, totalUserPages))}
                 disabled={userPage >= totalUserPages}
                 className="px-3 py-1.5 bg-white border border-slate-200 rounded-xl font-bold text-slate-700 hover:bg-slate-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all flex items-center gap-1 shadow-xs cursor-pointer"
               >
                 <span>Next</span>
                 <ChevronRight size={14} />
               </button>
             </div>
           </div>
        </div>
      </div>
      )}

      {/* ── NOTES UPLOAD ── */}
      {tab==='notes' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 px-0">
           <div className="lg:col-span-4 space-y-8">
              <div className="bg-white p-6 md:p-8 rounded-[2rem] md:rounded-[3.5rem] border border-slate-200/80">
                <h2 className="text-sm font-black uppercase text-slate-500 tracking-widest mb-8 text-center font-['Inter']">Global Deployment 🛰️</h2>
                <form onSubmit={handleUpload} className="space-y-4">
                  {/* Branch & Semester Selection at top */}
                  <div className="grid grid-cols-2 gap-3">
                     <div className="space-y-1">
                        <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-2">Branch</p>
                        <select 
                          value={docForm.branch} 
                          onChange={e => {
                            setDocForm(prev => ({ 
                              ...prev, 
                              branch: e.target.value, 
                              selectedSubjectId: 'new',
                              subject: ''
                            }));
                          }} 
                          className="w-full bg-slate-100 p-4 rounded-2xl text-[12px] font-bold text-slate-900 outline-none"
                        >
                          <optgroup label="Core Branches">
                            <option value="CSE">💻 CSE</option>
                            <option value="ECE">📡 ECE</option>
                            <option value="ME">⚙️ ME</option>
                            <option value="CIVIL">🏗️ CIVIL</option>
                            <option value="EE">⚡ EE</option>
                            <option value="EEE">🔌 EEE</option>
                            <option value="IT">ℹ️ IT</option>
                            <option value="MINING">⛏️ MINING</option>
                            <option value="CHEMICAL">🧪 CHEMICAL</option>
                            <option value="BIOMEDICAL">🧬 BIOMEDICAL</option>
                            <option value="FOOD">🍎 FOOD</option>
                            <option value="AERONAUTICAL">🚀 AERONAUTICAL</option>
                            <option value="ROBOTICS">🤖 ROBOTICS</option>
                            <option value="FIRE">🔥 FIRE</option>
                            <option value="MECHATRONICS">⚙️🤖 MECHATRONICS</option>
                          </optgroup>
                          <optgroup label="Specialization Branches">
                            <option value="CSE_DS">📊 CSE DS</option>
                            <option value="CSE_AIML">🤖 CSE AI/ML</option>
                            <option value="CSE_AI">🧠 CSE AI</option>
                            <option value="CSE_CYBER">🔒 CSE Cyber</option>
                            <option value="CSE_IOT">🌐 CSE IoT</option>
                            <option value="CSE_NETWORKS">🕸️ CSE Networks</option>
                            <option value="ECE_VLSI">🎛️ ECE VLSI</option>
                            <option value="CSE_IOT_CS_BC">⛓️ CSE IoT/CS/BC</option>
                            <option value="CIVIL_CA">🏗️💻 Civil CA</option>
                          </optgroup>
                        </select>
                     </div>
                     <div className="space-y-1">
                        <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-2">Semester</p>
                        <select 
                          value={docForm.semester} 
                          onChange={e => {
                            setDocForm(prev => ({ 
                              ...prev, 
                              semester: e.target.value, 
                              selectedSubjectId: 'new',
                              subject: ''
                            }));
                          }} 
                          className="w-full bg-slate-100 p-4 rounded-2xl text-[12px] font-bold text-slate-900 outline-none"
                        >
                          {[1,2,3,4,5,6,7,8].map(s => <option key={s} value={String(s)}>Sem {s}</option>)}
                        </select>
                     </div>
                  </div>

                  {/* Category Selection */}
                  <div className="space-y-1">
                     <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-2">Category</p>
                     <select 
                       value={docForm.category} 
                       onChange={e => {
                         setDocForm(prev => ({ 
                           ...prev, 
                           category: e.target.value, 
                           selectedSubjectId: 'new',
                           subject: ''
                         }));
                       }} 
                       className="w-full bg-slate-100 p-4 rounded-2xl text-[12px] font-bold text-slate-900 outline-none"
                     >
                       <option value="NOTES">📚 Notes Library</option>
                       <option value="PYQ">📋 PYQ Library</option>
                     </select>
                  </div>

                  {/* Subject Selector */}
                  <div className="space-y-1">
                     <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-2">Subject Folder</p>
                     <select 
                       value={docForm.selectedSubjectId} 
                       onChange={e => {
                         const val = e.target.value;
                         setDocForm(prev => ({ 
                           ...prev, 
                           selectedSubjectId: val,
                           subject: val === 'new' ? '' : (docs.find(d => d.id === val)?.title || '')
                         }));
                       }} 
                       className="w-full bg-slate-100 p-4 rounded-2xl text-[12px] font-bold text-slate-900 outline-none border-2 border-slate-200"
                     >
                       <option value="new">➕ Add New Subject Folder</option>
                       {availableSubjects.map(f => (
                         <option key={f.id} value={f.id}>
                           📁 {f.title.toUpperCase()}
                         </option>
                       ))}
                     </select>
                  </div>

                  {/* Subject Text Input (only if adding a new subject) */}
                  {docForm.selectedSubjectId === 'new' && (
                     <div className="space-y-1">
                        <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-2">New Subject Name</p>
                        <input 
                          value={docForm.subject} 
                          onChange={e => setDocForm({ ...docForm, subject: e.target.value })} 
                          placeholder="e.g. Python, Mathematics, DBMS" 
                          className="w-full bg-slate-100 p-4 rounded-2xl text-[12px] font-bold text-slate-900 outline-none border-2 border-transparent focus:border-indigo-500" 
                        />
                     </div>
                  )}

                  {/* Document Title */}
                  <div className="space-y-1">
                     <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest ml-2">File Title</p>
                     <input 
                       value={docForm.title} 
                       onChange={e => setDocForm({ ...docForm, title: e.target.value })} 
                       placeholder="e.g. Unit 1 Introduction, 2024 Question Paper" 
                       className="w-full bg-slate-100 p-4 rounded-2xl text-[12px] font-bold text-slate-900 outline-none border-2 border-transparent focus:border-indigo-500" 
                     />
                  </div>

                  {/* File Upload options */}
                  <div className="p-4 bg-slate-100/50 rounded-2xl border border-slate-300/20">
                     <p className="text-[9px] font-black text-slate-500 uppercase mb-3">Option 1: Direct Link (No Billing Needed)</p>
                     <input value={docForm.externalUrl || ''} onChange={e=>setDocForm({...docForm, externalUrl:e.target.value, file:null})} placeholder="Paste Drive/URL Link here..." className="w-full bg-[#f8fafc] p-3 rounded-xl text-[11px] font-bold text-blue-400 outline-none border border-slate-200" />
                  </div>

                  <div className="text-center font-black text-slate-700 text-[10px]">- OR -</div>

                  <div className="p-4 bg-slate-100/50 rounded-2xl border border-slate-300/20">
                    <p className="text-[9px] font-black text-slate-500 uppercase mb-3">Option 2: Internal Cloud Sync (Needs Billing)</p>
                    <input type="file" accept=".pdf" onChange={e=>setDocForm({...docForm, file:e.target.files[0], externalUrl:''})} className="hidden" id="admin-up" />
                    <label htmlFor="admin-up" className="flex items-center justify-center p-6 bg-[#f8fafc] border-2 border-dashed border-slate-200 hover:border-indigo-500 rounded-[2rem] cursor-pointer transition-all">
                       <div className="text-center">
                          <UploadCloud size={24} className="mx-auto text-slate-600 mb-2" />
                          <p className="text-[10px] font-black text-slate-500 truncate">{docForm.file?.name || 'SYNC FILE'}</p>
                       </div>
                    </label>
                  </div>

                  <button disabled={uploading} className="w-full py-5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-3xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl shadow-indigo-950/20 group">
                     {uploading ? <Loader2 size={18} className="animate-spin" /> : <><RefreshCw size={18} className="group-hover:rotate-180 transition-transform duration-700"/> Push to Library</>}
                  </button>
                </form>
              </div>
           </div>

           <div className="lg:col-span-8 space-y-8">
              {/* Repo Explorer */}
              <div className="bg-white p-8 rounded-[3.5rem] border border-slate-200/80 shadow-2xl">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                  <div>
                    <h2 className="text-sm font-black uppercase text-slate-500 tracking-widest">Repository Explorer</h2>
                    {/* Breadcrumbs */}
                    <div className="flex items-center gap-2 mt-4 overflow-x-auto no-scrollbar">
                      <button onClick={() => navigateTo(null)} className={`text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-lg transition-all ${!currentFolder ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:bg-slate-100'}`}>Root</button>
                      {navHistory.map((h, i) => (
                        <React.Fragment key={h.id}>
                          <span className="text-slate-300">/</span>
                          <button onClick={() => {
                            const newHist = navHistory.slice(0, i);
                            setNavHistory(newHist);
                            setCurrentFolder(h);
                          }} className="text-[9px] font-black uppercase tracking-widest text-slate-400 hover:text-indigo-600 whitespace-nowrap">{h.title}</button>
                        </React.Fragment>
                      ))}
                      {currentFolder && (
                        <>
                          <span className="text-slate-300">/</span>
                          <span className="text-[9px] font-black uppercase tracking-widest text-indigo-600 whitespace-nowrap">{currentFolder.title}</span>
                        </>
                      )}
                    </div>
                  </div>
                  {currentFolder && (
                    <button onClick={goBack} className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-900 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all">
                      Back
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {docs.filter(d => (currentFolder ? d.parentId === currentFolder.id : (!d.parentId || d.parentId === 'root'))).map(d => (
                    <div key={d.id} className={`p-5 rounded-3xl border border-slate-200/50 hover:border-indigo-500/20 transition-all flex justify-between items-center group ${d.type==='folder'?'bg-amber-50/50':'bg-slate-100/40'}`}>
                        <div className="flex items-center gap-4 min-w-0 pr-2 cursor-pointer flex-1" onClick={() => d.type === 'folder' && navigateTo(d)}>
                           <div className={`p-2 rounded-xl ${d.type==='folder'?'bg-amber-600/10 text-amber-600':'bg-indigo-600/10 text-indigo-600'}`}>
                              {d.type==='folder' ? <BookOpen size={16}/> : <FileText size={16}/>}
                           </div>
                           <div className="min-w-0">
                              <p className="text-[12px] font-black text-slate-900 uppercase truncate">{d.title}</p>
                              <p className="text-[8px] font-bold text-slate-600 uppercase tracking-widest mt-1">{d.subject} · {d.category} {!d.verified && <span className="ml-1 text-amber-500">⏳ UNVERIFIED</span>}</p>
                           </div>
                        </div>
                        <div className="flex items-center gap-2">
                           {d.type !== 'folder' && (
                             <button onClick={() => window.open(d.fileUrl, '_blank')} className="p-2 bg-indigo-600/10 text-indigo-500 rounded-xl opacity-0 group-hover:opacity-100 transition-all"><Eye size={14}/></button>
                           )}
                           <button onClick={()=>deleteDocItem(d.id)} className="p-2 bg-red-600/10 text-red-500 rounded-xl opacity-0 group-hover:opacity-100 transition-all"><Trash2 size={14}/></button>
                        </div>
                    </div>
                  ))}
                  {docs.filter(d => (currentFolder ? d.parentId === currentFolder.id : (!d.parentId || d.parentId === 'root'))).length === 0 && (
                    <div className="col-span-full py-10 text-center">
                       <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Empty Directory</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Approval Queue */}
              <div className="bg-slate-50/80 p-8 rounded-[3.5rem] border border-slate-300/30">
                <div className="flex items-center gap-3 mb-8">
                  <AlertCircle size={20} className="text-amber-500" />
                  <h2 className="text-sm font-black uppercase text-slate-900 tracking-widest">Pending Approvals ({docs.filter(d=>!d.verified).length})</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {docs.filter(d => !d.verified).map(d => (
                      <div key={d.id} className="bg-white p-5 rounded-[2.2rem] border border-slate-200/50 group shadow-sm">
                          <p className="text-[11px] font-black text-slate-900 uppercase truncate mb-1">{d.title}</p>
                          <p className="text-[8px] text-slate-500 font-bold uppercase mb-4">{d.subject} · {d.category}</p>
                          <div className="flex gap-2">
                            <a href={d.fileUrl} target="_blank" rel="noreferrer" className="flex-1 py-2.5 bg-slate-800 hover:bg-slate-900 text-white rounded-xl text-[8px] font-black uppercase text-center">Preview</a>
                            <button onClick={()=>approveDoc(d.id)} className="px-3 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl"><UserCheck size={12}/></button>
                            <button onClick={()=>deleteDocItem(d.id)} className="px-3 py-2.5 bg-red-600/10 text-red-400 hover:bg-red-600 rounded-xl"><Trash2 size={12}/></button>
                          </div>
                      </div>
                    ))}
                </div>
              </div>
           </div>
        </div>
      )}

      {/* ── BROADCASTS TAB ── */}
      {tab==='broadcasts' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
           <div className="lg:col-span-4 bg-white p-10 rounded-[3.5rem] border border-slate-200/80">
              <div className="flex items-center gap-3 mb-8">
                <Bell size={24} className="text-orange-500" />
                <h2 className="text-xl font-[1000] text-slate-900 uppercase tracking-tighter">New Broadcast</h2>
              </div>
              <form onSubmit={postAnn} className="space-y-4">
                <input value={newAnn.title} onChange={e=>setNewAnn({...newAnn, title: e.target.value})} placeholder="Announcement Title" className="w-full bg-slate-100 p-4 rounded-2xl text-[12px] font-bold text-slate-900 outline-none border-2 border-transparent focus:border-orange-500" />
                <textarea value={newAnn.content} onChange={e=>setNewAnn({...newAnn, content: e.target.value})} placeholder="Broadcast Content..." className="w-full h-40 bg-slate-100 p-4 rounded-2xl text-[12px] font-bold text-slate-900 outline-none border-2 border-transparent focus:border-orange-500 resize-none" />
                <select value={newAnn.type} onChange={e=>setNewAnn({...newAnn, type: e.target.value})} className="w-full bg-slate-100 p-4 rounded-2xl text-[12px] font-bold text-slate-900 outline-none">
                   <option value="INFO">GENERAL INFO</option>
                   <option value="ALERT">URGENT ALERT</option>
                   <option value="UPDATE">SCHEDULE UPDATE</option>
                </select>
                <button type="submit" className="w-full py-5 bg-orange-600 hover:bg-orange-500 text-white rounded-3xl font-black text-xs uppercase tracking-widest shadow-xl shadow-orange-950/20">Go Live!</button>
              </form>
           </div>
           <div className="lg:col-span-8 bg-white p-10 rounded-[4rem] border border-slate-200/80">
              <h2 className="text-sm font-black uppercase text-slate-500 tracking-widest mb-8">Live History</h2>
              <div className="space-y-4">
                {anns.map(a => (
                  <div key={a.id} className="p-6 bg-slate-100/40 rounded-[2rem] border border-slate-200/50 flex justify-between items-center group">
                     <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                           <span className={`text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest ${a.type==='ALERT'?'bg-red-600/10 text-red-500':'bg-blue-600/10 text-blue-500'}`}>{a.type}</span>
                           <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">{a.title}</h3>
                        </div>
                        <p className="text-[10px] text-slate-500 leading-relaxed font-bold truncate max-w-[400px]">{a.content}</p>
                     </div>
                     <button onClick={()=>deleteAnn(a.id)} className="p-3 bg-red-600/10 text-red-500 rounded-xl opacity-0 group-hover:opacity-100 transition-all"><Trash2 size={16}/></button>
                  </div>
                ))}
              </div>
           </div>
        </div>
      )}

      {/* ── GROUPS TAB ── */}
      {tab==='groups' && (
        <div className="space-y-8 animate-in fade-in duration-500">
           {/* Create Group Form */}
           <div className="bg-white rounded-[3.5rem] border border-slate-200/80 p-10 shadow-xl overflow-hidden relative">
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/5 rounded-full blur-3xl pointer-events-none"></div>
              <h2 className="text-xl font-[1000] text-slate-900 uppercase tracking-tighter mb-8 flex items-center gap-3">
                 <div className="p-2 bg-indigo-600/10 text-indigo-600 rounded-xl"><UserPlus size={20}/></div>
                 Initialize Official Study Hub
              </h2>
              <form onSubmit={handleCreateGroup} className="grid grid-cols-1 lg:grid-cols-4 gap-6">
                 <div className="space-y-2">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Hub Name</p>
                    <input value={newGroup.name} onChange={e=>setNewGroup({...newGroup, name: e.target.value})} placeholder="e.g. CSE - SEM 1" className="w-full bg-slate-100 p-4 rounded-2xl text-[12px] font-bold text-slate-900 outline-none border-2 border-transparent focus:border-indigo-500" />
                 </div>
                 <div className="space-y-2">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Join Code</p>
                    <input value={newGroup.code} onChange={e=>setNewGroup({...newGroup, code: e.target.value})} placeholder="e.g. BIHAR25" className="w-full bg-slate-100 p-4 rounded-2xl text-[12px] font-bold text-indigo-600 outline-none border-2 border-transparent focus:border-indigo-500" />
                 </div>
                 <div className="space-y-2 lg:col-span-1">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Description</p>
                    <input value={newGroup.description} onChange={e=>setNewGroup({...newGroup, description: e.target.value})} placeholder="Group purpose..." className="w-full bg-slate-100 p-4 rounded-2xl text-[12px] font-bold text-slate-900 outline-none border-2 border-transparent focus:border-indigo-500" />
                 </div>
                 <div className="flex items-end">
                    <button type="submit" className="w-full py-4 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-950/20 transition-all active:scale-95">
                       Create Hub
                    </button>
                 </div>
              </form>
           </div>

           <div className="bg-white rounded-[3.5rem] border border-slate-200/80 p-8 shadow-2xl">
              <h2 className="text-sm font-black uppercase text-slate-500 tracking-widest mb-8">Network Hub Monitoring ({groups.length})</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {groups.map(g => (
                <div key={g.id} className="p-6 bg-slate-50 rounded-[2.5rem] border border-slate-300/30">
                   <div className="flex justify-between items-start mb-6">
                      <div className="w-12 h-12 bg-white/5 rounded-2xl flex items-center justify-center text-xl font-black text-slate-900">{(g.name || g.groupName || 'G')[0]?.toUpperCase() || 'G'}</div>
                      <button onClick={()=>deleteGroup(g.id)} className="p-2 text-slate-600 hover:text-red-500"><Trash2 size={20}/></button>
                   </div>
                   <p className="text-lg font-[1000] text-slate-900 uppercase tracking-tighter truncate">{g.name || g.groupName || 'Study Hub'}</p>
                   <div className="mt-6 p-4 bg-slate-100/50 rounded-2xl border border-slate-200/50 flex justify-between items-center">
                      <div>
                         <p className="text-[9px] font-black text-slate-500 uppercase">Load Density</p>
                         <p className="text-sm font-black text-slate-900">{g.memberCount || (Array.isArray(g.members) ? g.members.length : 1)}/70</p>
                      </div>
                      <div className="text-right">
                         <p className="text-[9px] font-black text-slate-500 uppercase">Code</p>
                         <p className="text-sm font-black text-slate-900">{g.code || g.groupCode || 'N/A'}</p>
                      </div>
                   </div>
                </div>
              ))}
              </div>
           </div>
        </div>
      )}

      {/* ── ADS MANAGEMENT TAB ── */}
      {tab==='ads' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
           <div className="lg:col-span-4 bg-white p-10 rounded-[3.5rem] border border-slate-200/80">
              <div className="flex items-center gap-3 mb-8">
                <BarChart3 size={24} className="text-emerald-500" />
                <h2 className="text-xl font-[1000] text-slate-900 uppercase tracking-tighter">New Campaign</h2>
              </div>
              <form onSubmit={handleAdUpload} className="space-y-4">
                <input value={adForm.title} onChange={e=>setAdForm({...adForm, title: e.target.value})} placeholder="Campaign Name (e.g. JOIN COMMUNITY)" className="w-full bg-slate-100 p-4 rounded-2xl text-[12px] font-bold text-slate-900 outline-none border-2 border-transparent focus:border-emerald-500" />
                <input value={adForm.link} onChange={e=>setAdForm({...adForm, link: e.target.value})} placeholder="Target Action URL" className="w-full bg-slate-100 p-4 rounded-2xl text-[12px] font-bold text-blue-400 outline-none border-2 border-transparent focus:border-emerald-500" />
                
                <div className="p-4 bg-slate-100/50 rounded-2xl border border-slate-300/20 text-center">
                  <input type="file" accept="image/*" onChange={e=>setAdForm({...adForm, file:e.target.files[0]})} className="hidden" id="ad-img-up" />
                  <label htmlFor="ad-img-up" className="cursor-pointer">
                    <div className="py-8 bg-[#f8fafc] border-2 border-dashed border-slate-200 rounded-3xl hover:border-emerald-500 transition-all">
                       <UploadCloud size={30} className="mx-auto text-slate-500 mb-2" />
                       <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{adForm.file?.name || 'Upload Banner (Option 1)'}</p>
                    </div>
                  </label>
                </div>

                <div className="relative py-2 flex items-center justify-center">
                   <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-200"></div></div>
                   <span className="relative bg-white px-4 text-[8px] font-black text-slate-700 uppercase">OR</span>
                </div>

                <input value={adForm.externalUrl} onChange={e=>setAdForm({...adForm, externalUrl: e.target.value})} placeholder="Direct Image URL (Option 2)" className="w-full bg-slate-100 p-4 rounded-2xl text-[11px] font-bold text-emerald-500 outline-none border-2 border-transparent focus:border-emerald-500 placeholder:text-slate-700 shadow-inner" />

                <div className="flex items-center gap-4 bg-slate-100/40 p-5 rounded-3xl border border-slate-200/50">
                   <div className="flex-1">
                      <p className="text-[10px] font-[1000] text-amber-500 uppercase tracking-widest">Google AdSense</p>
                      <p className="text-[8px] font-bold text-slate-500 uppercase">Override with Google Ads</p>
                   </div>
                   <input type="checkbox" checked={adForm.useAdSense} onChange={e=>setAdForm({...adForm, useAdSense: e.target.checked})} className="w-6 h-6 rounded-lg bg-slate-800 accent-amber-500 border-none outline-none" />
                </div>

                {adForm.useAdSense && (
                  <div className="space-y-2 animate-in slide-in-from-top-2 duration-300">
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-2">Google AdSense Slot ID</p>
                    <input value={adForm.adSlot || ''} onChange={e=>setAdForm({...adForm, adSlot: e.target.value})} placeholder="e.g. 5492477382" className="w-full bg-slate-100 p-4 rounded-2xl text-[12px] font-bold text-slate-900 outline-none border-2 border-transparent focus:border-emerald-500" />
                  </div>
                )}

                <select value={adForm.type} onChange={e=>setAdForm({...adForm, type: e.target.value})} className="w-full bg-slate-100 p-4 rounded-2xl text-[12px] font-bold text-slate-900 outline-none">
                   <option value="BANNER">DASHBOARD BANNER (TOP)</option>
                   <option value="SIDEBAR">SIDEBAR AD (SQUARE)</option>
                   <option value="INLINE">NOTES INLINE AD</option>
                </select>

                <button type="submit" disabled={uploading} className="w-full py-5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-3xl font-black text-xs uppercase tracking-widest shadow-xl shadow-emerald-950/20 flex items-center justify-center gap-3">
                  {uploading ? <Loader2 className="animate-spin" size={18}/> : 'Launch Campaign'}
                </button>
              </form>
           </div>

           <div className="lg:col-span-8 bg-white p-10 rounded-[4rem] border border-slate-200/80">
              <h2 className="text-sm font-black uppercase text-slate-500 tracking-widest mb-8">Live Campaigns ({ads.length})</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {ads.map(ad => (
                  <div key={ad.id} className="p-6 bg-slate-100/40 rounded-[2.5rem] border border-slate-200/50 flex flex-col group relative overflow-hidden">
                     {ad.imageUrl && (
                       <img src={ad.imageUrl} alt="Ad" className="w-full h-32 object-cover rounded-2xl mb-4 border border-slate-200" />
                     )}
                     <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="text-[9px] font-black text-emerald-500 uppercase tracking-widest mb-1">{ad.type}</p>
                          <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight truncate max-w-[200px]">{ad.title}</h3>
                        </div>
                        <div className="flex gap-2">
                           {ad.useAdSense && <span className="bg-amber-600/10 text-amber-500 text-[8px] font-black px-2 py-1 rounded-full border border-amber-500/20 uppercase">Google Mode</span>}
                           <button onClick={()=>toggleAd(ad.id, ad.active)} className={`p-2 rounded-xl transition-all ${ad.active?'bg-emerald-500/10 text-emerald-500':'bg-red-500/10 text-red-500'}`}>
                             {ad.active ? <Eye size={16}/> : <Ban size={16}/>}
                           </button>
                           <button onClick={()=>deleteAd(ad.id)} className="p-2 bg-slate-800 text-slate-500 hover:text-red-500 rounded-xl"><Trash2 size={16}/></button>
                        </div>
                     </div>
                     <p className="text-[10px] text-slate-600 truncate font-bold">{ad.link}</p>
                  </div>
                ))}
              </div>
           </div>
        </div>
      )}

      {/* ── GATE 2027 MANAGER TAB ── */}
      {tab==='gate_2027' && (
        <AdminGateManager />
      )}

      {/* ── STUDY RESOURCES TAB ── */}
      {tab==='resources' && (
        <div className="space-y-8 animate-in fade-in duration-500">

          {/* Admin Add Resource Form */}
          <div className="bg-white rounded-[2rem] md:rounded-[3.5rem] border border-slate-200/80 shadow-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 bg-cyan-600/10 text-cyan-600 rounded-xl"><BookOpen size={18}/></div>
              <h2 className="text-sm font-black uppercase text-slate-500 tracking-widest">Add Resource (Admin Direct)</h2>
            </div>
            <form onSubmit={addResource} className="grid grid-cols-1 lg:grid-cols-4 gap-4">
              <input value={resourceForm.title} onChange={e=>setResourceForm({...resourceForm, title: e.target.value})} placeholder="Resource Title" className="w-full bg-slate-100 p-4 rounded-2xl text-[12px] font-bold text-slate-900 outline-none border-2 border-transparent focus:border-cyan-500" />
              <input value={resourceForm.url} onChange={e=>setResourceForm({...resourceForm, url: e.target.value})} placeholder="https://..." className="w-full bg-slate-100 p-4 rounded-2xl text-[12px] font-bold text-blue-400 outline-none border-2 border-transparent focus:border-cyan-500" />
              <input value={resourceForm.description} onChange={e=>setResourceForm({...resourceForm, description: e.target.value})} placeholder="Short description..." className="w-full bg-slate-100 p-4 rounded-2xl text-[12px] font-bold text-slate-900 outline-none border-2 border-transparent focus:border-cyan-500" />
              <button type="submit" disabled={uploading} className="w-full py-4 bg-cyan-600 hover:bg-cyan-500 text-white rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-cyan-950/20 transition-all active:scale-95 flex items-center justify-center gap-2">
                {uploading ? <Loader2 className="animate-spin" size={16}/> : '+ Add Resource'}
              </button>
            </form>
          </div>

          {/* Resource List */}
          <div className="bg-white rounded-[2rem] md:rounded-[3.5rem] border border-slate-200/80 overflow-hidden shadow-2xl p-8">
           <div className="flex items-center justify-between mb-8">
              <h2 className="text-sm font-black uppercase text-slate-500 tracking-widest">All Study Resources ({studyResources.length})</h2>
              <span className="text-[10px] font-black bg-slate-100 text-slate-500 px-4 py-1.5 rounded-full uppercase">
                Pending: {studyResources.filter(r => !r.verified).length}
              </span>
           </div>
           
           {studyResources.length === 0 ? (
             <div className="py-20 text-center text-slate-400 font-bold uppercase tracking-widest text-xs">
               No Shared Study Resources Yet
             </div>
           ) : (
             <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-slate-100/40 text-[9px] font-black uppercase tracking-[0.2em] text-slate-500 border-b border-slate-200/50">
                      <th className="py-5 px-8">Resource Details</th>
                      <th className="py-5 px-8">About / Description</th>
                      <th className="py-5 px-8">Target Link</th>
                      <th className="py-5 px-8">Shared By</th>
                      <th className="py-5 px-8">Status</th>
                      <th className="py-5 px-8 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/30">
                    {studyResources.map(r => (
                      <tr key={r.id} className="text-xs font-bold text-slate-700 hover:bg-slate-50/50 transition-colors">
                        <td className="py-5 px-8">
                          <span className="text-[13px] font-[900] text-slate-900 uppercase tracking-tight block">{r.title || 'Untitled'}</span>
                          <span className="text-[8px] text-slate-400 font-black uppercase tracking-widest mt-1 block">ID: {r.id}</span>
                        </td>
                        <td className="py-5 px-8 max-w-xs whitespace-pre-wrap leading-relaxed text-slate-500 font-medium">
                          {r.description || 'No description provided.'}
                        </td>
                        <td className="py-5 px-8">
                          <a href={r.url} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline truncate block max-w-[200px]">
                            {r.url}
                          </a>
                        </td>
                        <td className="py-5 px-8 font-mono text-[10px] text-slate-600">
                          {r.uploadedBy || 'Anonymous'}
                        </td>
                        <td className="py-5 px-8">
                          <span className={`text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-wider ${r.verified ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-amber-50 text-amber-600 border border-amber-100'}`}>
                            {r.verified ? 'APPROVED' : 'PENDING'}
                          </span>
                        </td>
                        <td className="py-5 px-8 text-right space-x-2 whitespace-nowrap">
                          {!r.verified && (
                            <button onClick={()=>approveResource(r.id)} className="px-3.5 py-1.5 bg-emerald-600 text-white rounded-lg text-[9px] font-black uppercase tracking-widest hover:bg-emerald-500 transition-all active:scale-95">
                              Approve
                            </button>
                          )}
                          <button onClick={()=>deleteResource(r.id)} className="p-2 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-lg transition-all active:scale-95 inline-flex items-center justify-center">
                            <Trash2 size={13}/>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
             </div>
           )}
        </div>
        </div>
      )}

      {/* ── BEU NOTIFICATIONS (OFFICIAL SYNC & NOTICE MANAGEMENT) ── */}
      {(tab === 'beu_notices' || tab === 'beu') && (
        <div className="space-y-6 animate-in fade-in duration-500">
          {/* Top Sync Banner */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 bg-gradient-to-r from-emerald-50/80 via-indigo-50/50 to-blue-50/80 p-6 md:p-8 rounded-[2.5rem] border border-emerald-200/60 shadow-md">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <span className="flex items-center gap-1.5 px-3 py-1 bg-emerald-600 text-white text-[10px] font-black uppercase tracking-wider rounded-full shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-emerald-200 animate-ping"></span>
                  🟢 24/7 Server Background Cron Active
                </span>
                <span className="text-[10px] text-slate-600 font-bold bg-white/80 border border-slate-200 px-3 py-1 rounded-full">
                  Total in Database: <b>{beuNotifications.length} Notices</b>
                </span>
                {lastAutoCheck && (
                  <span className="text-[10px] text-emerald-800 font-bold bg-emerald-100/80 border border-emerald-200 px-3 py-0.5 rounded-full flex items-center gap-1">
                    ✓ Server Last Check: {lastAutoCheck} {autoChecking && '🔄'}
                  </span>
                )}
              </div>
              <h2 className="text-xl md:text-2xl font-[1000] text-slate-900 uppercase tracking-tight">BEU Notification Sync & Management</h2>
              <p className="text-xs text-slate-700 font-medium max-w-2xl leading-relaxed">
                ⚡ <b className="text-emerald-700 font-bold">Aapke soye rehne par bhi humara server background me 24/7 har 2 minute me BEU website check karta hai!</b> Aapko manually Sync karne ki zaroorat nahi hai. Jaise hi naya notice aayega, ye yahan, website, Android app aur WhatsApp Channel par <b>apne aap live publish</b> ho jayega.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button 
                onClick={handleSyncBEU} 
                disabled={uploading}
                className="px-5 py-3.5 bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 font-black text-xs uppercase tracking-wider rounded-2xl transition-all shadow-sm active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 cursor-pointer"
                title="Optional: Force check immediately without waiting for the 2-minute auto check"
              >
                {uploading ? <Loader2 className="animate-spin w-4 h-4 text-indigo-600" /> : <RefreshCw className="w-4 h-4 text-slate-500" />} 
                {uploading ? 'Checking BEU...' : 'Force Sync Now (Optional)'}
              </button>
              <button
                onClick={() => setTab('beu_whatsapp')}
                className="px-6 py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-xs uppercase tracking-widest rounded-2xl transition-all shadow-lg shadow-emerald-700/20 active:scale-95 flex items-center gap-2 cursor-pointer"
                title="Open WhatsApp Auto-Broadcaster"
              >
                <Sparkles size={15} /> WhatsApp Broadcaster ➔
              </button>
            </div>
          </div>

          {/* Add Notice Form */}
          <div className="bg-white border border-slate-200/80 rounded-[2.5rem] p-6 md:p-8 shadow-xl">
            <h2 className="text-sm font-[1000] text-slate-900 uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
              <Bell size={18} className="text-amber-500" /> Manual BEU Notice Add Karo
            </h2>
            <form onSubmit={addBeuNotification} className="space-y-5">
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Notice Title *</label>
                <input
                  value={beuForm.board}
                  onChange={e => setBeuForm(f => ({ ...f, board: e.target.value }))}
                  placeholder="e.g. Notice for B.Tech 5th Semester Examination 2025"
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-indigo-500 transition-colors"
                  required
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Notice Date *</label>
                  <input
                    type="date"
                    value={beuForm.noticedate}
                    onChange={e => setBeuForm(f => ({ ...f, noticedate: e.target.value }))}
                    className="w-full px-4 py-3.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-indigo-500 transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">Priority / Important?</label>
                  <select
                    value={beuForm.isimportant}
                    onChange={e => setBeuForm(f => ({ ...f, isimportant: Number(e.target.value) }))}
                    className="w-full px-4 py-3.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-indigo-500 transition-colors"
                  >
                    <option value={0}>Normal Notice</option>
                    <option value={1}>⚡ Important Notice</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1.5">PDF URL * (Official BEU link ya direct PDF link)</label>
                <input
                  value={beuForm.pdfUrl}
                  onChange={e => setBeuForm(f => ({ ...f, pdfUrl: e.target.value }))}
                  placeholder="https://beu-bih.ac.in/backend/1234567890-NOTICE.pdf"
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-800 focus:outline-none focus:border-indigo-500 transition-colors font-mono"
                  required
                />
              </div>
              <button
                type="submit"
                disabled={uploading}
                className="w-full py-4 bg-amber-500 hover:bg-amber-400 text-white font-black text-xs uppercase tracking-widest rounded-xl transition-all shadow-lg active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
              >
                {uploading ? <Loader2 className="animate-spin w-4 h-4" /> : <Bell size={16} />}
                {uploading ? 'Adding...' : 'Add BEU Notification to Database'}
              </button>
            </form>
          </div>

          {/* Existing Notifications */}
          <div className="bg-white border border-slate-200/80 rounded-[2.5rem] shadow-xl overflow-hidden">
            <div className="px-6 md:px-8 py-6 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="text-sm font-[1000] text-slate-900 uppercase tracking-[0.2em]">
                  Existing Database Notifications ({filteredBeuNotices.length})
                </h3>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">
                  Ye sabhi notices website aur Android app par live visible hain
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <div className="flex items-center bg-slate-100 p-1 rounded-xl">
                  <button
                    onClick={() => setBeuNoticeFilter('all')}
                    className={`px-3 py-1.5 text-[10px] font-black uppercase tracking-wider rounded-lg transition-all ${beuNoticeFilter === 'all' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                  >
                    All ({beuNotifications.length})
                  </button>
                  <button
                    onClick={() => setBeuNoticeFilter('central')}
                    className={`px-3 py-1.5 text-[10px] font-black uppercase tracking-wider rounded-lg transition-all ${beuNoticeFilter === 'central' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                  >
                    BEU Central ({beuNotifications.filter(n => !n.isCollegeNotice).length})
                  </button>
                  <button
                    onClick={() => setBeuNoticeFilter('colleges')}
                    className={`px-3 py-1.5 text-[10px] font-black uppercase tracking-wider rounded-lg transition-all ${beuNoticeFilter === 'colleges' ? 'bg-white text-purple-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                  >
                    🏛️ 38 Colleges ({beuNotifications.filter(n => n.isCollegeNotice).length})
                  </button>
                </div>
                <div className="relative w-full md:w-72">
                  <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    value={beuSearch}
                    onChange={e => setBeuSearch(e.target.value)}
                    placeholder="Search title, college, district..."
                    className="w-full bg-slate-50 border border-slate-200 pl-10 pr-4 py-2 rounded-xl text-xs font-bold text-slate-800 outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>
              </div>
            </div>

            <div className="divide-y divide-slate-100 max-h-[700px] overflow-y-auto">
              {filteredBeuNotices.map(n => (
                <div key={n.id} className="flex flex-col sm:flex-row sm:items-center justify-between px-6 md:px-8 py-4 hover:bg-slate-50/70 transition-colors gap-3 group">
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className={`text-[8px] font-black px-2 py-0.5 rounded-full uppercase border ${n.isCollegeNotice ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 'bg-blue-50 text-blue-700 border-blue-200'}`}>
                        🏛️ {n.shortName || (n.isCollegeNotice ? 'COLLEGE' : 'BEU PATNA')}
                      </span>
                      {n.district && (
                        <span className="text-[8px] font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded uppercase">
                          📍 {n.district}
                        </span>
                      )}
                      <span className="text-[9px] font-mono font-bold bg-slate-100 text-slate-600 px-2 py-0.5 rounded">
                        #{n.id}
                      </span>
                      {n.isimportant === 1 && (
                        <span className="text-[8px] font-black bg-amber-100 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full uppercase">
                          ⚡ Important
                        </span>
                      )}
                      <span className="text-[10px] text-slate-400 font-mono">
                        🗓️ {n.date || n.noticedate || 'N/A'}
                      </span>
                    </div>
                    <p className="text-[13px] font-bold text-slate-800 leading-snug line-clamp-2 group-hover:text-indigo-600 transition-colors">
                      {n.title || n.board}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
                    {(n.pdfUrl || n.link) && (
                      <a 
                        href={n.pdfUrl || n.link} 
                        target="_blank" 
                        rel="noreferrer" 
                        className="px-3 py-2 bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white rounded-xl text-[10px] font-black uppercase tracking-wider transition-all flex items-center gap-1.5"
                        title="View Notice PDF"
                      >
                        <Eye size={13}/> PDF
                      </a>
                    )}
                    <button 
                      onClick={() => deleteBeuNotification(n.id)} 
                      className="p-2 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-xl transition-all cursor-pointer"
                      title="Delete Notice"
                    >
                      <Trash2 size={14}/>
                    </button>
                  </div>
                </div>
              ))}
              {filteredBeuNotices.length === 0 && (
                <div className="text-center py-16 text-slate-400">
                  <Bell className="w-10 h-10 mx-auto text-slate-300 mb-2" />
                  <p className="text-xs font-black uppercase tracking-widest">Koi notification nahi mili</p>
                  <p className="text-[10px] text-slate-400 mt-1">Upar diye gaye "Sync BEU Now" button se sync karein ya manual add karein.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── BEU WHATSAPP AI BROADCASTER ── */}
      {tab === 'beu_whatsapp' && (
        <AdminBeuWhatsApp flash={flash} onSwitchToNotices={() => setTab('beu_notices')} />
      )}

      {/* ── DONORS TAB ── */}
      {tab === 'donors' && (
        <div className="space-y-6 animate-in fade-in zoom-in duration-500">
          
          {/* Monthly Donation Summary Header Banner */}
          <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-indigo-900 p-6 md:p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/10 blur-[80px] rounded-full pointer-events-none"></div>
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <span className="px-3 py-1 bg-rose-500/20 text-rose-300 border border-rose-500/30 text-[10px] font-black uppercase tracking-widest rounded-full mb-3 inline-block">
                  💖 Monthly Donation Hub
                </span>
                <h2 className="text-xl md:text-3xl font-[1000] uppercase tracking-tight">
                  Apna College Bihar Supporters
                </h2>
                <p className="text-xs text-indigo-200 font-medium max-w-xl mt-1">
                  Manage Monthly Recurring Supporters & One-Time Donors. Monthly subscriptions keep 24/7 college notice scrapers and WhatsApp bots running free for all BEU students!
                </p>
              </div>
              <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 shrink-0">
                <div className="text-right">
                  <p className="text-[10px] font-black uppercase tracking-widest text-indigo-200">This Month Total Collection</p>
                  <p className="text-2xl font-[1000] text-emerald-400">
                    ₹{monthlyTracker.totalCollection || 0} <span className="text-xs text-slate-300 font-bold">({monthlyTracker.monthName || 'Current Month'})</span>
                  </p>
                </div>
                <div className="w-12 h-12 bg-rose-500/20 rounded-2xl flex items-center justify-center text-rose-400 text-xl font-bold">
                  💖
                </div>
              </div>
            </div>
          </div>

          {/* ── THIS MONTH TOTAL COLLECTION MANAGER ── */}
          <div className="bg-white p-6 md:p-8 border border-slate-200/80 rounded-[2rem] shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
              <div>
                <h3 className="text-sm font-[1000] uppercase text-slate-800 tracking-widest flex items-center gap-2">
                  <Sparkles size={18} className="text-amber-500" />
                  Total Monthly Collection Manager ({monthlyTracker.monthName || 'Current Month'})
                </h3>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mt-0.5">
                  Is month me jitna total collection aayega, yhan update karein. Ye website & app par live show hoga.
                </p>
              </div>
            </div>

            <form onSubmit={handleSaveMonthlyCollection} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Month Name</label>
                  <input required value={monthlyTracker.monthName || ''} onChange={e => setMonthlyTracker({...monthlyTracker, monthName: e.target.value})} placeholder="e.g. September 2026" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-bold text-slate-900 outline-none focus:border-indigo-500 transition-colors" />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Total Monthly Collection (₹)</label>
                  <input required type="number" value={monthlyTracker.totalCollection || ''} onChange={e => setMonthlyTracker({...monthlyTracker, totalCollection: e.target.value})} placeholder="e.g. 15400" className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-bold text-slate-900 outline-none focus:border-indigo-500 transition-colors" />
                </div>
              </div>

              <button type="submit" className="px-6 py-3.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-[1000] tracking-widest uppercase transition-all shadow-md shadow-emerald-600/20 active:scale-95 cursor-pointer">
                💾 Save & Update Monthly Collection
              </button>
            </form>
          </div>

          {/* Form to Add Supporter */}
          <div className="bg-white p-6 md:p-8 border border-slate-200/80 rounded-[2rem] shadow-xl">
            <h3 className="text-sm font-[1000] uppercase text-slate-800 tracking-widest mb-6 flex items-center gap-2">
              <Heart size={18} className="text-rose-500 fill-rose-500" />
              Add New Top Supporter / Monthly Member
            </h3>
            <form onSubmit={handleAddDonor} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Donor Name</label>
                  <input required placeholder="Full Name" value={newDonor.name} onChange={e => setNewDonor({...newDonor, name: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-bold text-slate-900 outline-none focus:border-indigo-500 transition-colors" />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">College</label>
                  <input required placeholder="College (e.g. MIT Muzaffarpur)" value={newDonor.college} onChange={e => setNewDonor({...newDonor, college: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-bold text-slate-900 outline-none focus:border-indigo-500 transition-colors" />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1.5">Amount (₹)</label>
                  <input required type="number" placeholder="Amount in ₹" value={newDonor.amount} onChange={e => setNewDonor({...newDonor, amount: e.target.value})} className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-xs font-bold text-slate-900 outline-none focus:border-indigo-500 transition-colors" />
                </div>
              </div>

              {/* Monthly Supporter Selection */}
              <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <input
                    type="checkbox"
                    id="isMonthlyCheck"
                    checked={newDonor.isMonthly}
                    onChange={e => setNewDonor({...newDonor, isMonthly: e.target.checked})}
                    className="w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500 cursor-pointer"
                  />
                  <label htmlFor="isMonthlyCheck" className="cursor-pointer">
                    <span className="text-xs font-black text-slate-900 uppercase tracking-wider block">💖 Mark as Monthly Recurring Supporter</span>
                    <span className="text-[10px] font-bold text-slate-500 block">Featured on Wall of Fame with Monthly Badge</span>
                  </label>
                </div>

                {newDonor.isMonthly && (
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Monthly Plan:</span>
                    <select
                      value={newDonor.monthlyPlan}
                      onChange={e => {
                        const val = e.target.value;
                        let amt = newDonor.amount;
                        if (val.includes('49')) amt = '49';
                        else if (val.includes('99')) amt = '99';
                        else if (val.includes('199')) amt = '199';
                        else if (val.includes('499')) amt = '499';
                        setNewDonor({...newDonor, monthlyPlan: val, amount: amt});
                      }}
                      className="bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold text-slate-800 outline-none focus:border-indigo-500"
                    >
                      <option value="₹49/month">₹49/month (Bronze Supporter)</option>
                      <option value="₹99/month">₹99/month (Silver Supporter)</option>
                      <option value="₹199/month">₹199/month (Gold Supporter)</option>
                      <option value="₹499/month">₹499/month (Platinum Patron)</option>
                      <option value="Custom Monthly">Custom Monthly Plan</option>
                    </select>
                  </div>
                )}
              </div>

              <button disabled={uploading} type="submit" className="px-8 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-[1000] tracking-widest uppercase disabled:opacity-50 transition-all shadow-lg shadow-indigo-500/20 active:scale-95 cursor-pointer">
                {uploading ? 'Adding Supporter...' : 'Add Supporter to Wall of Fame'}
              </button>
            </form>
          </div>

          {/* Supporter List */}
          <div className="bg-white border border-slate-200/80 rounded-[2rem] shadow-xl overflow-hidden">
            <div className="px-6 py-5 border-b border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <h3 className="text-xs font-[1000] text-slate-900 uppercase tracking-[0.2em]">
                Wall of Fame Supporters ({donors.length})
              </h3>
              <div className="flex items-center bg-slate-100 p-1 rounded-xl">
                <button
                  onClick={() => setDonorFilter('all')}
                  className={`px-3 py-1.5 text-[10px] font-black uppercase tracking-wider rounded-lg transition-all ${donorFilter === 'all' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  All ({donors.length})
                </button>
                <button
                  onClick={() => setDonorFilter('monthly')}
                  className={`px-3 py-1.5 text-[10px] font-black uppercase tracking-wider rounded-lg transition-all ${donorFilter === 'monthly' ? 'bg-white text-rose-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  💖 Monthly ({donors.filter(d => d.isMonthly).length})
                </button>
                <button
                  onClick={() => setDonorFilter('onetime')}
                  className={`px-3 py-1.5 text-[10px] font-black uppercase tracking-wider rounded-lg transition-all ${donorFilter === 'onetime' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  ⭐ One-Time ({donors.filter(d => !d.isMonthly).length})
                </button>
              </div>
            </div>
            
            <div className="divide-y divide-slate-100">
              {donors
                .filter(d => {
                  if (donorFilter === 'monthly') return d.isMonthly;
                  if (donorFilter === 'onetime') return !d.isMonthly;
                  return true;
                })
                .map(d => (
                <div key={d.id} className="flex items-center justify-between px-6 py-4 hover:bg-slate-50/50 transition-colors">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <p className="text-sm font-bold text-slate-800">{d.name}</p>
                      {d.isMonthly ? (
                        <span className="px-2 py-0.5 bg-rose-50 text-rose-600 border border-rose-200 text-[9px] font-black uppercase tracking-widest rounded-full">
                          💖 Monthly Member ({d.monthlyPlan || 'Monthly'})
                        </span>
                      ) : (
                        <span className="px-2 py-0.5 bg-blue-50 text-blue-600 border border-blue-200 text-[9px] font-black uppercase tracking-widest rounded-full">
                          ⭐ One-Time Supporter
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 font-medium">🏛️ {d.college}</p>
                  </div>
                  <div className="flex items-center gap-4 ml-4">
                    <span className="px-3 py-1.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-xl text-xs font-[1000]">
                      ₹{d.amount} {d.isMonthly ? '/mo' : ''}
                    </span>
                    <button onClick={() => deleteDonor(d.id)} className="p-2 bg-red-50 text-red-500 hover:bg-red-500 hover:text-white rounded-xl transition-all cursor-pointer">
                      <Trash2 size={14}/>
                    </button>
                  </div>
                </div>
              ))}
              {donors.length === 0 && (
                <div className="text-center py-12 text-slate-400 text-xs font-bold uppercase tracking-widest">Koi donor add nahi kiya gaya hai</div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ── BEU VISION APP APK MANAGEMENT (ADMIN ONLY - NOT SHOWN TO STUDENTS) ── */}
      {tab === 'beu_app' && (
        <div className="space-y-6 animate-in fade-in duration-500">
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-blue-900 via-indigo-950 to-slate-900 p-6 md:p-8 rounded-[2.5rem] text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 blur-[90px] rounded-full pointer-events-none"></div>
            <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-black uppercase tracking-widest mb-3">
                  <Shield size={12} className="text-emerald-400" />
                  Admin Only • Private Release Archive
                </div>
                <h2 className="text-2xl md:text-3xl font-[1000] tracking-tight flex items-center gap-3">
                  <Smartphone className="w-8 h-8 text-blue-400" />
                  BEU Vision Official App APK
                </h2>
                <p className="text-xs text-blue-200/80 font-medium max-w-xl mt-1">
                  Ye APK file sirf yahan Admin Panel ke andar authorized administrators ke liye available hai. Regular students ke kisi bhi portal/tab me ye APK link bilkul visible nahi hai.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a 
                  href="/admin-assets/beuvision.apk" 
                  download="beuvision.apk"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white rounded-2xl text-xs font-[1000] uppercase tracking-wider shadow-xl shadow-blue-900/40 transition-all transform active:scale-95 cursor-pointer"
                >
                  <Download size={16} />
                  Download Official BEU Vision APK (80.4 MB)
                </a>
              </div>
            </div>
          </div>

          {/* Details & Specs Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="bg-white p-6 rounded-[2rem] border border-slate-200/80 shadow-sm space-y-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Build Information</span>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center font-black">
                  v1.0
                </div>
                <div>
                  <h4 className="text-sm font-[1000] text-slate-800">BEU Vision Mobile</h4>
                  <p className="text-[11px] font-semibold text-emerald-600 flex items-center gap-1">
                    <CheckCircle2 size={12} /> Production Signed Build
                  </p>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 font-medium pt-2 border-t border-slate-100">
                Package: <code className="bg-slate-100 px-1.5 py-0.5 rounded text-indigo-600 font-mono text-[10px]">com.beuvision.app</code>
              </p>
            </div>

            <div className="bg-white p-6 rounded-[2rem] border border-slate-200/80 shadow-sm space-y-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Compatibility</span>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-50 text-blue-600 flex items-center justify-center font-black">
                  <Smartphone size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-[1000] text-slate-800">Android 8.0 to 15+</h4>
                  <p className="text-[11px] font-semibold text-slate-500">
                    ARM64, x86_64, Universal
                  </p>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 font-medium pt-2 border-t border-slate-100">
                Optimized for all Android devices with In-App PDF rendering &amp; Razorpay SDK.
              </p>
            </div>

            <div className="bg-white p-6 rounded-[2rem] border border-slate-200/80 shadow-sm space-y-2">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Security &amp; Isolation</span>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-black">
                  <Shield size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-[1000] text-slate-800">Admin-Only Scope</h4>
                  <p className="text-[11px] font-semibold text-emerald-600">
                    Hidden from Student View
                  </p>
                </div>
              </div>
              <p className="text-[11px] text-slate-500 font-medium pt-2 border-t border-slate-100">
                Ye asset <code className="bg-slate-100 px-1.5 py-0.5 rounded text-slate-700 font-mono text-[10px]">/admin-assets/</code> me protected hai.
              </p>
            </div>
          </div>

          {/* Quick Copy Link & Instructions Card */}
          <div className="bg-slate-50 p-6 md:p-8 rounded-[2rem] border border-slate-200/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h4 className="text-sm font-black uppercase tracking-wide text-slate-800 flex items-center gap-2">
                <span>Direct Admin Download Link:</span>
              </h4>
              <p className="text-xs font-mono text-slate-600 mt-1 select-all bg-white px-3 py-1.5 rounded-xl border border-slate-200 inline-block">
                /admin-assets/beuvision.apk
              </p>
            </div>
            <button
              onClick={() => {
                const url = window.location.origin + '/admin-assets/beuvision.apk';
                navigator.clipboard.writeText(url);
                flash('Direct APK Link Copied to Clipboard! 📋');
              }}
              className="px-5 py-2.5 bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 rounded-xl text-xs font-bold transition-all shadow-sm flex items-center gap-2 self-start md:self-auto cursor-pointer"
            >
              <FileText size={14} />
              Copy APK Link
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
