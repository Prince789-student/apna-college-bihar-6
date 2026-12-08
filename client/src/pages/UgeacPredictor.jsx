import React, { useState, useMemo, useEffect } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import '../UgeacPredictor.css';
import { colleges } from '../UgeacData';
import { getLogoBase64, applyPremiumBranding, brandFullDocument } from '../utils/pdfHelper';
import { Capacitor } from '@capacitor/core';
import { Directory, Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { Send, MapPin, ExternalLink, ShieldCheck, AlertTriangle, GraduationCap, Info, ChevronDown, ChevronUp, CheckCircle2, Building2, Wifi, BookOpen, Trash2, Plus, Minus, Layers, Search, Zap, Filter, LayoutGrid, Download, X, Calculator } from 'lucide-react';
import SEO from '../components/SEO';
import Footer from '../components/Footer';
import useScrollToTop from '../hooks/useScrollToTop';

function UgeacPredictor() {
  const { collegeSlug } = useParams();
  const location = useLocation();
  
  const [ugeacInput, setUgeacInput] = useState('');
  const [category, setCategory] = useState('UR');
  const [gender, setGender] = useState('Male');
  const [catInput, setCatInput] = useState('');
  const [rcgInput, setRcgInput] = useState('');
  const [catFemaleInput, setCatFemaleInput] = useState('');
  
  const [mode, setMode] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get('tab');
    if (tab === 'predictor' || tab === 'guide' || tab === 'finder') return tab;
    return 'finder';
  });
  const [targetColleges, setTargetColleges] = useState([]);
  const [targetBranches, setTargetBranches] = useState([]);
  const [choices, setChoices] = useState([]); 
  const [visibleCount, setVisibleCount] = useState(1000);
  const [finderPriority, setFinderPriority] = useState('college'); // college or branch
  
  const [ugeacData, setUgeacData] = useState({ data2024: [], data2025: [], branches: [] });
  const [seatMatrix, setSeatMatrix] = useState([]);
  const [loadingData, setLoadingData] = useState(true);

  const [isFinderCollegeOpen, setIsFinderCollegeOpen] = useState(false);
  const [finderCollegeSearch, setFinderCollegeSearch] = useState("");
  const [isFinderBranchOpen, setIsFinderBranchOpen] = useState(false);
  const [hasPredicted, setHasPredicted] = useState(false);
  const [results, setResults] = useState({ all: [], calculatedRank: 0, mockAllotment: null, mockDiscussions: [] });
  const [selectedCollege, setSelectedCollege] = useState(null);

  useScrollToTop([mode, hasPredicted]);

  const branchMapping = {
    "Computer Science": "Computer Science (CSE)",
    "Electronics & Communication": "Electronics (ECE)",
    "Electrical & Electronics": "Electrical & Electronics (EEE)",
    "Electrical": "Electrical (EE)",
    "Mechanical": "Mechanical (ME)",
    "Civil": "Civil (CE)",
    "IT": "Information Technology (IT)",
    "CSE (AI & ML)": "CSE (AI & ML)",
    "CSE (AI)": "CSE (AI)",
    "CSE (Data Science)": "CSE (Data Science)",
    "CSE (IoT)": "CSE (IoT)",
    "CSE (Cyber Security)": "CSE (Cyber Security)",
    "VLSI Design": "VLSI Design",
    "Robotics and Automation": "Robotics & Automation",
    "Aeronautical Engineering": "Aeronautical Engineering",
    "Mining Engineering": "Mining Engineering"
  };

  useEffect(() => {
    if (category === 'UR') setCatInput('');
  }, [category]);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const tab = params.get('tab');
    if (tab === 'predictor' || tab === 'guide' || tab === 'finder') {
      setMode(tab);
    }
  }, [location.search]);

  const normalizedMap = useMemo(() => ({
    "B.C.E. BHAGALPUR": "BCE Bhagalpur",
    "M.I.T. MUZAFFARPUR": "MIT Muzaffarpur",
    "B.C.E. BAKHTIYARPUR": "BCE Bakhtiyarpur",
    "G.C.E. GAYA": "GCE Gaya",
    "D.C.E. DARBHANGA": "DCE Darbhanga",
    "NALANDA COLLEGE. OF ENGG,CHANDI": "Nalanda College of Engineering, Chandi",
    "NCE CHANDI": "Nalanda College of Engineering, Chandi",
    "M..C.E. MOTIHARI": "MCE Motihari",
    "MCE MOTIHARI": "MCE Motihari",
    "P.C.E. PURNEA": "Purnea College of Engineering",
    "PURNEA COLLEGE OF ENGINEERING": "Purnea College of Engineering",
    "S.C.E. SAHARSA": "Saharsa College of Engineering",
    "SAHARSA COLLEGE OF ENGINEERING": "Saharsa College of Engineering",
    "S.C.E. SUPAUL": "Supaul College of Engineering",
    "SUPAUL COLLEGE OF ENGINEERING": "Supaul College of Engineering",
    "S.C.E. SASARAM": "SCE Sasaram",
    "B.P.M.C.E. MADHEPURA": "B.P.M.C.E. Madhepura",
    "S.I.T. SITAMARHI": "SIT Sitamarhi",
    "R.R.S.D.C.E. BEGUSARAI": "RRSDCE Begusarai",
    "LNJPIT CHAPRA": "LNJPIT Chapra",
    "KCE KATIHAR": "K.C.E. Katihar",
    "G.E.C. BANKA": "Government Engineering College, Banka",
    "G.E.C. VAISHALI": "Government Engineering College, Vaishali",
    "G.E.C. JAMUI": "Government Engineering College, Jamui",
    "G.E.C. NAWADA": "Government Engineering College, Nawada",
    "G.E.C. KISHANGANJ": "Government Engineering College, Kishanganj",
    "G.E.C. ARARIA": "Shri Phanishwar Nath Renu Engineering College, Araria",
    "G.E.C. MUNGER": "Government Engineering College, Munger",
    "G.E.C. SHEOHAR": "Government Engineering College, Sheohar",
    "G.E.C. BETTIAH": "Government Engineering College, West Champaran",
    "G.E.C. WEST CHAMPARAN": "Government Engineering College, West Champaran",
    "G.E.C. AURANGABAD": "Government Engineering College, Aurangabad",
    "G.E.C. KAIMUR": "Government Engineering College, Kaimur",
    "G.E.C. GOPALGANJ": "Government Engineering College, Gopalganj",
    "G.E.C. MADHUBANI": "Government Engineering College, Madhubani",
    "G.E.C. SIWAN": "Government Engineering College, Siwan",
    "G.E.C. JEHANABAD": "Government Engineering College, Jehanabad",
    "G.E.C. ARWAL": "Government Engineering College, Arwal",
    "G.E.C. KHAGARIA": "Government Engineering College, Khagaria",
    "G.E.C. BUXAR": "Government Engineering College, Buxar",
    "G.E.C. BHOJPUR": "Government Engineering College, Bhojpur",
    "G.E.C. SHEIKHPURA": "Government Engineering College, Sheikhpura",
    "G.E.C. LAKHISARAI": "Government Engineering College, Lakhisarai",
    "G.E.C. SAMASTIPUR": "Government Engineering College, Samastipur",
    "CP THAKUR INST.": "DR. C.P. Thakur Institute",
    "CIPET BIHTA": "CIPET:IPT, Bihta, Patna",
    "SGIDT PATNA": "S.G.I.D.T. Patna",
    "WIT DARBHANGA": "Women's Institute of Tech, Darbhanga"
  }), []);

  useEffect(() => {
    const baseUrl = Capacitor.isNativePlatform() ? 'https://apnacollegebihar.online' : '';
    Promise.all([
      fetch(`${baseUrl}/data/cutoffs.json?v=${Date.now()}`).then(res => res.json()).catch(() => ({})),
      fetch(`${baseUrl}/data/seat_matrix.json?v=${Date.now()}`).then(res => res.json()).catch(() => [])
    ]).then(([json, seats]) => {
        const process = (raw) => (raw || []).map(c => {
          const key = c.collegeShort?.toUpperCase().trim();
          const formalName = normalizedMap[key] || c.collegeShort;
          const col = colleges.find(co => co.name === formalName || co.short === c.collegeShort);
          return { ...c, collegeId: col ? col.id : null, collegeName: col ? col.name : formalName };
        }).filter(c => c.collegeId !== null);

        const raw2024 = json.cutoffs2024 || [];
        const raw2025 = json.cutoffs2025 || [];
        setUgeacData({ 
          data2024: process(raw2024), 
          data2025: process(raw2025), 
          branches: Array.from(new Set([...raw2024.map(c => c.branch?.trim()), ...raw2025.map(c => c.branch?.trim())])).filter(Boolean).sort() 
        });
        setSeatMatrix(seats || []);
        setLoadingData(false);
      })
      .catch(err => { console.error("Fetch Error:", err); setLoadingData(false); });
  }, []);

  const collegeToBranchesMap = useMemo(() => {
    const map = {};
    if (ugeacData) {
       [...(ugeacData.data2024 || []), ...(ugeacData.data2025 || [])].forEach(d => {
           if (!map[d.collegeId]) map[d.collegeId] = new Set();
           map[d.collegeId].add(d.branch);
       });
    }
    return map;
  }, [ugeacData]);

  const UGEAC_RANK_MAP = [{"ur":4,"air":28003},{"ur":13,"air":50299},{"ur":70,"air":81272},{"ur":109,"air":92809},{"ur":156,"air":100028},{"ur":215,"air":109032},{"ur":333,"air":127662},{"ur":436,"air":140082},{"ur":525,"air":150732},{"ur":617,"air":162821},{"ur":716,"air":171028},{"ur":816,"air":181269},{"ur":914,"air":188077},{"ur":1012,"air":197425},{"ur":1115,"air":209122},{"ur":1209,"air":219690},{"ur":1307,"air":229952},{"ur":1404,"air":238780},{"ur":1507,"air":247321},{"ur":1601,"air":257341},{"ur":1714,"air":268036},{"ur":1821,"air":278080},{"ur":1930,"air":288768},{"ur":2041,"air":297962},{"ur":2137,"air":306613},{"ur":2243,"air":315619},{"ur":2333,"air":323379},{"ur":2425,"air":330324},{"ur":2522,"air":339013},{"ur":2615,"air":347652},{"ur":2711,"air":355967},{"ur":2808,"air":364892},{"ur":2901,"air":373625},{"ur":3003,"air":383352},{"ur":3101,"air":392168},{"ur":3207,"air":402310},{"ur":3308,"air":413189},{"ur":3400,"air":421323},{"ur":3501,"air":430878},{"ur":3596,"air":440370},{"ur":3693,"air":449449},{"ur":3795,"air":458443},{"ur":3894,"air":467591},{"ur":3992,"air":476591},{"ur":4089,"air":484050},{"ur":4184,"air":492240},{"ur":4288,"air":501868},{"ur":4377,"air":508894},{"ur":4474,"air":518100},{"ur":4581,"air":529594},{"ur":4680,"air":542092},{"ur":4776,"air":550964},{"ur":4876,"air":559448},{"ur":4966,"air":568797},{"ur":5056,"air":577816},{"ur":5153,"air":587447},{"ur":5257,"air":597045},{"ur":5353,"air":606934},{"ur":5441,"air":620541},{"ur":5542,"air":630524},{"ur":5641,"air":641360},{"ur":5737,"air":651370},{"ur":5843,"air":661098},{"ur":5946,"air":673598},{"ur":6056,"air":686974},{"ur":6159,"air":697844},{"ur":6256,"air":707967},{"ur":6366,"air":720052},{"ur":6468,"air":732511},{"ur":6582,"air":743681},{"ur":6692,"air":757517},{"ur":6800,"air":768611},{"ur":6919,"air":781525},{"ur":7036,"air":795064},{"ur":7141,"air":806823},{"ur":7245,"air":819493},{"ur":7360,"air":833200},{"ur":7466,"air":848290},{"ur":7570,"air":859488},{"ur":7686,"air":874752},{"ur":7797,"air":888309},{"ur":7912,"air":903348},{"ur":8026,"air":920910},{"ur":8130,"air":933806},{"ur":8229,"air":948876},{"ur":8334,"air":965845},{"ur":8428,"air":978036},{"ur":8531,"air":993492},{"ur":8643,"air":1010934},{"ur":8749,"air":1024049},{"ur":8852,"air":1040387},{"ur":8951,"air":1055816},{"ur":9057,"air":1070983},{"ur":9161,"air":1091239},{"ur":9269,"air":1108363},{"ur":9364,"air":1126814},{"ur":9469,"air":1145041},{"ur":9577,"air":1167857},{"ur":9674,"air":1183901},{"ur":9771,"air":1197906},{"ur":9873,"air":1219504},{"ur":9967,"air":1242227}];

  const estimateUgeacRank = (r) => {
    if (!r) return 0;
    if (r <= UGEAC_RANK_MAP[0].air) return Math.max(1, Math.floor((r / UGEAC_RANK_MAP[0].air) * UGEAC_RANK_MAP[0].ur));
    for (let i = 0; i < UGEAC_RANK_MAP.length - 1; i++) {
      const p1 = UGEAC_RANK_MAP[i], p2 = UGEAC_RANK_MAP[i+1];
      if (r >= p1.air && r <= p2.air) return Math.floor(p1.ur + ((r - p1.air) / (p2.air - p1.air)) * (p2.ur - p1.ur));
    }
    const last = UGEAC_RANK_MAP[UGEAC_RANK_MAP.length - 1];
    return Math.floor(last.ur + (r - last.air) * 0.008);
  };

  const getEstimatedCategoryRank = (urRank, cat) => {
    if (!urRank || cat === 'UR') return null;
    const multipliers = {
      'BC': 0.388,
      'EBC': 0.239,
      'SC': 0.065,
      'ST': 0.003,
      'EWS': 0.227,
      'RCG': 0.18,
      'DQ': 0.015,
      'SMQ': 0.008
    };
    const mult = multipliers[cat] || 0.15;
    return Math.max(1, Math.floor(urRank * mult));
  };

  const getEstimatedGenderRank = (urRank, gender) => {
    if (!urRank || gender !== 'Female') return null;
    return Math.max(1, Math.floor(urRank * 0.18));
  };

  const getEstimatedCategoryFemaleRank = (urRank, cat, gender) => {
    if (!urRank || cat === 'UR' || gender !== 'Female') return null;
    const catRank = getEstimatedCategoryRank(urRank, cat);
    return Math.max(1, Math.floor(catRank * 0.18));
  };

  const downloadRankPredictionPDF = async () => {
    const doc = new jsPDF();
    const logoBase = await getLogoBase64();
    const jeeCrl = ugeacInput ? parseInt(ugeacInput) : 0;
    const urRank = estimateUgeacRank(jeeCrl);
    const catEst = getEstimatedCategoryRank(urRank, category);
    const genderEst = getEstimatedGenderRank(urRank, gender);
    const catFemaleEst = getEstimatedCategoryFemaleRank(urRank, category, gender);

    // Main Card Box (y starts at 38, header ends at 26)
    doc.setFillColor(248, 250, 252);
    doc.rect(15, 38, 180, 88, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.rect(15, 38, 180, 88, 'S');

    doc.setTextColor(15, 23, 42);
    doc.setFontSize(13); doc.setFont("helvetica", "bold");
    doc.text("ESTIMATED RANK PREDICTION REPORT", 20, 50);

    doc.setFontSize(9); doc.setFont("helvetica", "normal");
    doc.text(`JEE Main CRL Rank: ${jeeCrl || 'N/A'}`, 20, 62);
    doc.text(`Selected Category: ${category}`, 20, 69);
    doc.text(`Selected Gender: ${gender}`, 20, 76);

    doc.setFontSize(11); doc.setFont("helvetica", "bold");
    doc.setTextColor(79, 70, 229);
    doc.text(`Estimated General (UR) Rank: #${urRank}`, 20, 88);

    if (category !== 'UR') {
      doc.text(`Estimated Category (${category}) Rank: #${catEst}`, 20, 96);
    }
    if (gender === 'Female') {
      doc.text(`Estimated Female (RCG) Rank: #${genderEst}`, 20, 104);
      if (category !== 'UR') {
        doc.text(`Estimated Category Female (${category}-F) Rank: #${catFemaleEst}`, 20, 112);
      }
    }

    doc.setTextColor(100, 116, 139);
    doc.setFontSize(7.5);
    const disclaimer = "Disclaimer: These ranks are mathematical predictions based on historical registration curves and BCECEB quotas. Actual allotment ranks will vary based on the official merit list published by BCECEB.";
    const splitText = doc.splitTextToSize(disclaimer, 170);
    doc.text(splitText, 20, 135);

    // Apply standard watermark, header, footer on page 1
    applyPremiumBranding(doc, "Rank Prediction", 1, 1, logoBase);

    const fileName = `UGEAC_Rank_Prediction.pdf`;
    if (Capacitor.isNativePlatform()) {
      try {
        const pdfOutput = doc.output('datauristring');
        const base64Data = pdfOutput.split(',')[1];
        const savedFile = await Filesystem.writeFile({
          path: fileName,
          data: base64Data,
          directory: Directory.Documents
        });
        await Share.share({ title: fileName, url: savedFile.uri });
      } catch(e) {
        console.error("Native save error:", e);
        import('react-hot-toast').then(m => m.toast.error("Failed to save PDF on device."));
      }
    } else {
      doc.save(fileName);
    }
  };

  const calculateResults = () => {
    if (!ugeacInput) {
      toast.error("Please enter your UGEAC State Rank");
      return;
    }
    if (category !== 'UR' && !catInput) {
      toast.error(`Please enter your ${category} Category Rank`);
      return;
    }
    if (gender === 'Female' && !rcgInput) {
      toast.error("Please enter your RCG Rank");
      return;
    }
    if (gender === 'Female' && category !== 'UR' && !catFemaleInput) {
      toast.error(`Please enter your ${category} Female Rank`);
      return;
    }

    const ugeacRank = parseInt(ugeacInput);
    const eligibleCategories = ['UR'];
    if (category !== 'UR') eligibleCategories.push(category);
    if (gender === 'Female' && !eligibleCategories.includes('RCG')) eligibleCategories.push('RCG');

    const seen = new Map();
    const map2024 = new Map();
    ugeacData.data2024.forEach(d => map2024.set(`${d.collegeId}-${d.branch}-${d.category}-${d.seatType}`, d));
    const map2025 = new Map();
    ugeacData.data2025.forEach(d => map2025.set(`${d.collegeId}-${d.branch}-${d.category}-${d.seatType}`, d));

    const processSet = (data) => {
      data.forEach(d => {
        if (!eligibleCategories.includes(d.category)) return;
        if (gender === 'Male' && d.seatType === 'Female') return;

        const key = `${d.collegeId}-${d.branch}-${d.category}-${d.seatType}`;
        const collegeInfo = colleges.find(c => c.id === d.collegeId);
        if (!collegeInfo) return;

        // Determine compRank
        let compRank = ugeacRank;
        if (d.category === 'RCG') {
          compRank = rcgInput ? parseInt(rcgInput) : Math.floor(ugeacRank * 0.18);
        } else if (d.category === 'UR') {
          if (d.seatType === 'Female' && gender === 'Female') {
            compRank = rcgInput ? parseInt(rcgInput) : Math.floor(ugeacRank * 0.18);
          } else {
            compRank = ugeacRank;
          }
        } else if (d.category === category) {
          if (d.seatType === 'Female' && gender === 'Female') {
            compRank = catFemaleInput ? parseInt(catFemaleInput) : Math.floor(parseInt(catInput) * 0.18);
          } else {
            compRank = parseInt(catInput);
          }
        } else {
          const ratio = { 'EBC': 0.239, 'BC': 0.388, 'SC': 0.065, 'ST': 0.003, 'EWS': 0.227 }[d.category] || 1;
          compRank = Math.floor(ugeacRank * ratio);
        }
        
        const cut24 = map2024.get(key), cut25 = map2025.get(key);
        const closing24 = cut24 ? cut24.closing : 0;
        const closing25 = cut25 ? cut25.closing : 0;
        const maxClosing = Math.max(closing24, closing25) || 99999;
        
        let chance = 'No';
        if (compRank <= maxClosing) chance = 'High';
        else if (compRank <= maxClosing * 1.1) chance = 'Medium';
        else if (compRank <= maxClosing * 1.25) chance = 'Low';

        if (!seen.has(key) || (cut25 && cut25 === d)) {
          const seatInfo = seatMatrix.find(s => s.college === collegeInfo.name && s.branch === d.branch);
          const availableSeats = seatInfo ? seatInfo.seats[category === 'UR' ? (gender === 'Female' ? 'F_UR' : 'UR') : category] : 'N/A';

          seen.set(key, { 
            college: collegeInfo, 
            branch: d.branch, 
            chance, 
            cutoff25: cut25 ? cut25.closing : 'N/A', 
            opening25: cut25 ? cut25.opening : 'N/A', 
            cutoff24: cut24 ? cut24.closing : 'N/A', 
            opening24: cut24 ? cut24.opening : 'N/A', 
            cat: d.category, 
            seatType: d.seatType, 
            myCompRank: compRank,
            seats: availableSeats,
            collegeId: collegeInfo.id
          });
        }
      });
    };

    processSet(ugeacData.data2024); processSet(ugeacData.data2025);

    const fullRes = Array.from(seen.values());
    
    // Visual Filter
    const filteredRes = fullRes.filter(d => {
      if (targetColleges.length > 0 && !targetColleges.includes(d.collegeId)) return false;
      if (targetBranches.length > 0 && !targetBranches.includes(d.branch)) return false;
      return true;
    }).sort((a,b) => {
      const score = (c) => c === 'High' ? 1 : c === 'Medium' ? 2 : c === 'Low' ? 3 : 4;
      
      if (finderPriority === 'college') {
        const cIdxA = targetColleges.indexOf(a.collegeId);
        const cIdxB = targetColleges.indexOf(b.collegeId);
        if (cIdxA !== -1 && cIdxB !== -1 && cIdxA !== cIdxB) return cIdxA - cIdxB;
        if (cIdxA !== -1 && cIdxB === -1) return -1;
        if (cIdxA === -1 && cIdxB !== -1) return 1;

        const bIdxA = targetBranches.indexOf(a.branch);
        const bIdxB = targetBranches.indexOf(b.branch);
        if (bIdxA !== -1 && bIdxB !== -1 && bIdxA !== bIdxB) return bIdxA - bIdxB;
      } else {
        const bIdxA = targetBranches.indexOf(a.branch);
        const bIdxB = targetBranches.indexOf(b.branch);
        if (bIdxA !== -1 && bIdxB !== -1 && bIdxA !== bIdxB) return bIdxA - bIdxB;
        if (bIdxA !== -1 && bIdxB === -1) return -1;
        if (bIdxA === -1 && bIdxB !== -1) return 1;

        const cIdxA = targetColleges.indexOf(a.collegeId);
        const cIdxB = targetColleges.indexOf(b.collegeId);
        if (cIdxA !== -1 && cIdxB !== -1 && cIdxA !== cIdxB) return cIdxA - cIdxB;
      }
      
      return score(a.chance) - score(b.chance) || a.college.tier - b.college.tier;
    });

    // Mock Allotment logic always uses FULL results so choices remain stable
    let mockAllotment = null, mockDiscussions = [];
    choices.forEach((ch, i) => {
      const entry = fullRes.find(r => r.collegeId === ch.collegeId && r.branch === ch.branch);
      if (entry && (entry.chance === 'High' || entry.chance === 'Medium')) {
        if (!mockAllotment) mockAllotment = { choice: ch, choiceNumber: i + 1, entry };
        mockDiscussions.push({ choiceNumber: i + 1, status: entry.chance, entry, choice: ch });
      } else {
        mockDiscussions.push({ choiceNumber: i + 1, status: 'No Chance', entry: null, choice: ch });
      }
    });

    setResults({ all: filteredRes, full: fullRes, calculatedRank: ugeacRank, mockAllotment, mockDiscussions });
    setHasPredicted(true);
  };


  // Sync mock allotment whenever choices or results change
  useEffect(() => {
    if (hasPredicted && results.full && results.full.length > 0) {
      let mockAllotment = null, mockDiscussions = [];
      choices.forEach((ch, i) => {
        const entry = results.full.find(r => r.collegeId === ch.collegeId && r.branch === ch.branch);
        if (entry && (entry.chance === 'High' || entry.chance === 'Medium')) {
          if (!mockAllotment) mockAllotment = { choice: ch, choiceNumber: i + 1, entry };
          mockDiscussions.push({ choiceNumber: i + 1, status: entry.chance, entry, choice: ch });
        } else {
          mockDiscussions.push({ choiceNumber: i + 1, status: 'No Chance', entry: null, choice: ch });
        }
      });
      setResults(prev => ({ ...prev, mockAllotment, mockDiscussions }));
    }
  }, [choices, hasPredicted, results.full]);

  const addChoice = (collegeId, branch, collegeName) => {
    if (choices.find(c => c.collegeId === collegeId && c.branch === branch)) return;
    setChoices([...choices, { 
      id: `choice-${crypto.randomUUID()}`,
      collegeId, 
      branch, 
      collegeName: collegeName 
    }]);
  };

  const moveTargetCollege = (idx, direction) => {
    if (idx + direction < 0 || idx + direction >= targetColleges.length) return;
    const newTargets = [...targetColleges];
    const item = newTargets.splice(idx, 1)[0];
    newTargets.splice(idx + direction, 0, item);
    setTargetColleges(newTargets);
  };

  const moveTargetBranch = (idx, direction) => {
    if (idx + direction < 0 || idx + direction >= targetBranches.length) return;
    const newTargets = [...targetBranches];
    const item = newTargets.splice(idx, 1)[0];
    newTargets.splice(idx + direction, 0, item);
    setTargetBranches(newTargets);
  };

  const removeChoice = (idx) => {
    setChoices(choices.filter((_, i) => i !== idx));
  };

  const moveChoice = (idx, direction) => {
    if (idx + direction < 0 || idx + direction >= choices.length) return;
    const newChoices = [...choices];
    const item = newChoices.splice(idx, 1)[0];
    newChoices.splice(idx + direction, 0, item);
    setChoices(newChoices);
  };

  const downloadResultsPDF = async () => {
    const doc = new jsPDF();
    const logoData = await getLogoBase64();

    // --- PAGE 1 ---
    // Candidate Info Box
    doc.setFillColor(248, 250, 252);
    doc.rect(15, 38, 180, 22, 'F');
    doc.setDrawColor(226, 232, 240);
    doc.rect(15, 38, 180, 22, 'S');

    doc.setTextColor(30, 41, 59);
    doc.setFontSize(8.5); doc.setFont("helvetica", "bold");
    doc.text(`UR State Rank: ${ugeacInput || 'N/A'}`, 20, 47);
    doc.text(`Category Rank: ${catInput || 'N/A'}`, 70, 47);
    doc.text(`Category: ${category}`, 120, 47);
    doc.text(`Gender: ${gender}`, 160, 47);

    // Platform Intro
    doc.setTextColor(15, 23, 42);
    doc.setFontSize(12); doc.setFont("helvetica", "bold");
    doc.text("About Apna College Bihar", 15, 70);
    
    doc.setFontSize(9.5); doc.setFont("helvetica", "normal");
    doc.setTextColor(50, 50, 50);
    const aboutText = "Welcome to Apna College Bihar, the state's most trusted and data-driven admission counseling platform. " +
    "Our mission is to help Bihar's engineering aspirants make informed decisions by providing high-precision UGEAC " +
    "counseling tools, verified historical cutoff data, and real-time admission guidance. \n\n" +
    "Through our platform, students can:\n" +
    "- Predict college allotments with our proprietary algorithms based on multi-year cutoff trends.\n" +
    "- Access Official Notes, PYQs, and Semester guidance for BEU.\n" +
    "- Network with other scholars via the Study Network and track focus hours in the Study Protocol.\n" +
    "- Receive 24/7 expert support during the complex UGEAC choice-filling process.\n\n" +
    "Disclaimer: This report provides probability-based predictions using past data. Final allotments depend on the official BCECEB counseling process.";
    
    const splitText = doc.splitTextToSize(aboutText, 180);
    doc.text(splitText, 15, 78);

    let currentY = 78 + (splitText.length * 4.5) + 8;

    // Mock Allotment
    if (results.mockAllotment) {
      doc.setFillColor(238, 242, 255); doc.rect(15, currentY, 180, 18, 'F');
      doc.setDrawColor(226, 232, 240); doc.rect(15, currentY, 180, 18, 'S');
      doc.setTextColor(79, 70, 229);
      doc.setFontSize(8.5); doc.setFont("helvetica", "bold");
      doc.text("PREDICTED ALLOTMENT:", 20, currentY + 6);
      doc.setTextColor(15, 23, 42);
      doc.setFontSize(10.5);
      doc.text(`${results.mockAllotment.choice.collegeName} - ${results.mockAllotment.choice.branch}`, 20, currentY + 13);
    }

    // --- PAGE 2+ (Results Table) ---
    doc.addPage();
    
    autoTable(doc, {
      startY: 32,
      head: [['#', 'Institute Name', 'Branch', 'Category', 'Your Rank', '2024 OR', '2024 CR', '2025 OR', '2025 CR', 'Status']],
      body: results.all.map((r, i) => [i+1, r.college.name, r.branch, `${r.cat}${r.seatType === 'Female' ? ' (F)' : ''}`, `#${r.myCompRank}`, r.opening24, r.cutoff24, r.opening25, r.cutoff25, r.chance]),
      theme: 'striped',
      headStyles: { fillColor: [79, 70, 229], fontSize: 8 },
      styles: { fontSize: 7 },
      margin: { left: 15, right: 15, top: 32, bottom: 25 },
    });

    // Brand all pages in the PDF document
    brandFullDocument(doc, "Counselling Report", logoData);
    
    const fileName = `UGEAC_Analysis_2026.pdf`;
    if (Capacitor.isNativePlatform()) {
      try {
        const pdfOutput = doc.output('datauristring');
        const base64Data = pdfOutput.split(',')[1];
        const savedFile = await Filesystem.writeFile({
          path: fileName,
          data: base64Data,
          directory: Directory.Documents
        });
        await Share.share({ title: fileName, url: savedFile.uri });
      } catch(e) {
        console.error("Native save error:", e);
        import('react-hot-toast').then(m => m.toast.error("Failed to save PDF on device."));
      }
    } else {
      doc.save(fileName);
    }
  };

  const sortedColleges = useMemo(() => [...colleges].sort((a,b) => a.name.localeCompare(b.name)), []);
  const initialCollege = collegeSlug ? colleges.find(c => c.short.toLowerCase().replace(/[\s\.]+/g, '-') === collegeSlug.toLowerCase()) : null;

  const seoDetails = useMemo(() => {
    if (collegeSlug && initialCollege) {
      return {
        title: `${initialCollege.name} | UGEAC Cutoff Rank 2026`,
        description: `Check ${initialCollege.name} B.Tech admission cutoff ranks, fee structure, and seat matrix for UGEAC 2025.`,
        keywords: `${initialCollege.short} Cutoff, ${initialCollege.name} admission, UGEAC Cutoff 2026, Bihar Engineering Cutoff`,
        url: `https://www.apnacollegebihar.online/college/${collegeSlug}`
      };
    }

    if (mode === 'predictor') {
      return {
        title: "UGEAC 2026 Rank Predictor & Category Ranks | Apna College Bihar",
        description: "Estimate your UGEAC State Merit Rank, Category Rank, and Female Rank based on your JEE Main AIR.",
        keywords: "UGEAC Rank Predictor, Bihar Engineering Rank Predictor, JEE Main to UGEAC, Category Rank Bihar",
        url: "https://www.apnacollegebihar.online/ugeac-predictor?tab=predictor"
      };
    }

    if (mode === 'guide') {
      return {
        title: "UGEAC 2026 Counselling Guide & Official Roadmap | Apna College Bihar",
        description: "Complete official roadmap, eligibility criteria, category reservation matrix, and document checklist for Bihar Engineering admissions.",
        keywords: "UGEAC Counselling Guide, Bihar Engineering Admission Roadmap, BCECEB Counselling Process, Document Checklist UGEAC",
        url: "https://www.apnacollegebihar.online/ugeac-predictor?tab=guide"
      };
    }

    // Default: finder (College Predictor)
    return {
      title: "UGEAC 2026 College Predictor & Cutoff Ranks | Apna College Bihar",
      description: "Predict your engineering college in Bihar based on UGEAC rank with 2025-2026 official cutoff data.",
      keywords: "UGEAC College Predictor, Bihar Engineering College Predictor, UGEAC Cutoff Ranks, BCE Bhagalpur Cutoff",
      url: "https://www.apnacollegebihar.online/ugeac-predictor?tab=finder"
    };
  }, [collegeSlug, initialCollege, mode]);

  return (
    <div className="main-app-container">
      <SEO 
        title={seoDetails.title}
        description={seoDetails.description}
        keywords={seoDetails.keywords}
      />
      {loadingData ? (
        <div className="flex flex-col items-center justify-center p-20 glass-panel min-h-[400px]">
          <div className="relative w-20 h-20 mb-8">
            <div className="absolute inset-0 border-4 border-indigo-500/20 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
            <ShieldCheck className="absolute inset-0 m-auto text-indigo-600 animate-pulse" size={32} />
          </div>
          <h3 className="text-white font-black uppercase tracking-widest text-sm">Syncing Neural Database</h3>
          <p className="text-slate-500 text-[10px] uppercase tracking-[0.3em] mt-2">UGEAC 2025 Intelligence v2.0</p>
        </div>
      ) : (
      <>
        <header className="app-header">
           <div className="header-content">
              <div className="flex justify-center mb-8">
                 <div className="relative group">
                    <div className="absolute inset-0 bg-indigo-500 blur-2xl opacity-20 group-hover:opacity-40 transition-opacity"></div>
                    <div className="bg-slate-900/50 p-2 rounded-3xl border border-white/10 shadow-2xl relative overflow-hidden floating-icon">
                       <img src="/logo-acb.png?v=99" alt="Logo" className="w-20 h-20 rounded-2xl" />
                    </div>
                 </div>
              </div>
              {mode === 'finder' && (
                 <>
                    <h1>UGEAC COLLEGE <span className="highlight-text">FINDER</span></h1>
                    <p>Predict your Bihar Engineering college admission chances based on 2025-2026 round-wise cutoff data.</p>
                 </>
              )}
              {mode === 'predictor' && (
                 <>
                    <h1>UGEAC RANK <span className="highlight-text">PREDICTOR</span></h1>
                    <p>Estimate your UGEAC State Merit Rank, Category Rank, and Female Rank based on your JEE Main AIR.</p>
                 </>
              )}
              {mode === 'guide' && (
                 <>
                    <h1>UGEAC COUNSELLING <span className="highlight-text">GUIDE</span></h1>
                    <p>Complete official roadmap, eligibility criteria, category reservation matrix, and document checklist for Bihar Engineering admissions.</p>
                 </>
              )}
           </div>
        </header>
        {mode === 'guide' ? (
          <div className="space-y-12 animate-in fade-in">
             {/* Hero Info Banner */}
             <div className="glass-panel border-indigo-200 bg-gradient-to-r from-indigo-50 via-white to-indigo-50/50 md:bg-none p-8 md:p-10 relative overflow-hidden shadow-xl">
                <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>
                <div className="max-w-3xl space-y-4 relative z-10">
                   <h2 className="text-2xl md:text-4xl font-black text-slate-900 md:text-white uppercase tracking-tight leading-tight">
                      BCECEB Bihar Engineering <br className="hidden md:block" />
                      <span className="text-indigo-600 md:text-cyan-400">Admission Counselling Guide</span>
                   </h2>
                   <p className="text-xs md:text-sm text-slate-600 md:text-slate-300 font-medium leading-relaxed">
                      Complete official roadmap, eligibility criteria, category reservation matrix, and document checklist derived directly from the BCECEB UGEAC-2026 Prospectus.
                   </p>
                </div>

                {/* Important Dates Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-slate-200 md:border-white/15 relative z-10">
                   <div className="bg-white md:bg-black/35 border border-slate-200 md:border-white/15 p-4 rounded-2xl shadow-sm">
                      <span className="text-[10px] font-bold text-slate-500 md:text-slate-300 uppercase tracking-widest block">Registration Starts</span>
                      <span className="text-sm md:text-base font-black text-slate-900 md:text-white uppercase tracking-tight block mt-1">13 May 2026</span>
                   </div>
                   <div className="bg-white md:bg-black/35 border border-slate-200 md:border-white/15 p-4 rounded-2xl shadow-sm">
                      <span className="text-[10px] font-bold text-slate-500 md:text-slate-300 uppercase tracking-widest block">Registration Closes</span>
                      <span className="text-sm md:text-base font-black text-slate-900 md:text-white uppercase tracking-tight block mt-1">05 June 2026</span>
                   </div>
                   <div className="bg-white md:bg-black/35 border border-slate-200 md:border-white/15 p-4 rounded-2xl shadow-sm">
                      <span className="text-[10px] font-bold text-slate-500 md:text-slate-300 uppercase tracking-widest block">Merit List Publication</span>
                      <span className="text-sm md:text-base font-black text-indigo-600 md:text-cyan-300 uppercase tracking-tight block mt-1">08 June 2026</span>
                   </div>
                   <div className="bg-white md:bg-black/35 border border-slate-200 md:border-white/15 p-4 rounded-2xl shadow-sm">
                      <span className="text-[10px] font-bold text-slate-500 md:text-slate-300 uppercase tracking-widest block">Online Counselling</span>
                      <span className="text-sm md:text-base font-black text-emerald-600 md:text-emerald-300 uppercase tracking-tight block mt-1">10 June 2026</span>
                   </div>
                </div>
             </div>

             {/* Two Column Grid: Eligibility & Fees */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="glass-panel border-slate-200 md:border-white/15 space-y-6 shadow-xl bg-white md:bg-black/40 p-8 rounded-[2.5rem]">
                   <div className="flex items-center gap-3 border-b border-slate-100 md:border-white/15 pb-4">
                      <div className="w-10 h-10 bg-indigo-50 md:bg-cyan-500/20 rounded-xl flex items-center justify-center border border-indigo-100 md:border-cyan-400/30 text-indigo-600 md:text-cyan-300">
                         <GraduationCap size={20} />
                      </div>
                      <div>
                         <h3 className="text-base font-black text-slate-900 md:text-white uppercase tracking-tight">Official Eligibility (Clause 5.1)</h3>
                         <p className="text-[10px] font-bold text-indigo-600 md:text-cyan-300 uppercase tracking-widest">AICTE APH 2026-27 Norms</p>
                      </div>
                   </div>
                   <ul className="space-y-4 text-xs font-medium text-slate-600 md:text-slate-300 leading-relaxed">
                      <li className="flex items-start gap-3 bg-slate-50 md:bg-black/30 p-4 rounded-2xl border border-slate-100 md:border-white/10">
                         <CheckCircle2 className="text-indigo-600 md:text-cyan-400 mt-0.5 shrink-0" size={16} />
                         <span><strong className="text-slate-900 md:text-white">Academic Qualification:</strong> Passed 10+2 examination with Physics, Mathematics, and Chemistry/Computer Science/Electronics/IT/Biology/Informatics Practices/Vocational subjects.</span>
                      </li>
                      <li className="flex items-start gap-3 bg-slate-50 md:bg-black/30 p-4 rounded-2xl border border-slate-100 md:border-white/10">
                         <CheckCircle2 className="text-indigo-600 md:text-cyan-400 mt-0.5 shrink-0" size={16} />
                         <span><strong className="text-slate-900 md:text-white">Minimum Marks:</strong> Obtained at least 45% marks (40% marks in case of candidates belonging to reserved categories SC/ST/EBC/BC/RCG) in the above subjects taken together.</span>
                      </li>
                      <li className="flex items-start gap-3 bg-slate-50 md:bg-black/30 p-4 rounded-2xl border border-slate-100 md:border-white/10">
                         <CheckCircle2 className="text-indigo-600 md:text-cyan-400 mt-0.5 shrink-0" size={16} />
                         <span><strong className="text-slate-900 md:text-white">Valid Entrance Score:</strong> Must possess a valid NTA JEE (Main) 2026 Paper-1 score for B.Tech admission (or NATA 2026 for B.Arch).</span>
                      </li>
                      <li className="flex items-start gap-3 bg-slate-50 md:bg-black/30 p-4 rounded-2xl border border-slate-100 md:border-white/10">
                         <CheckCircle2 className="text-indigo-600 md:text-cyan-400 mt-0.5 shrink-0" size={16} />
                         <span><strong className="text-slate-900 md:text-white">Domicile Requirement:</strong> Must be a permanent resident of Bihar OR parents are serving employees of Bihar Govt / Central Govt posted in Bihar.</span>
                      </li>
                   </ul>
                </div>

                <div className="glass-panel border-slate-200 md:border-white/15 space-y-6 flex flex-col justify-between shadow-xl bg-white md:bg-black/40 p-8 rounded-[2.5rem]">
                   <div>
                      <div className="flex items-center gap-3 border-b border-slate-100 md:border-white/15 pb-4">
                         <div className="w-10 h-10 bg-emerald-50 md:bg-emerald-500/20 rounded-xl flex items-center justify-center border border-emerald-100 md:border-emerald-400/30 text-emerald-600 md:text-emerald-300">
                            <Zap size={20} />
                         </div>
                         <div>
                            <h3 className="text-base font-black text-slate-900 md:text-white uppercase tracking-tight">Registration Fees & Modes</h3>
                            <p className="text-[10px] font-bold text-emerald-600 md:text-emerald-300 uppercase tracking-widest">Non-Refundable Counselling Fee</p>
                         </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4 mt-6">
                         <div className="bg-slate-50 md:bg-black/30 border border-slate-100 md:border-white/10 p-6 rounded-2xl text-center space-y-2 shadow-sm">
                            <span className="text-[10px] font-black text-slate-500 md:text-slate-300 uppercase tracking-widest block">General / BC / EBC</span>
                            <span className="text-3xl font-[1000] text-slate-900 md:text-white block">₹1200</span>
                            <span className="text-[9px] font-bold text-emerald-600 md:text-emerald-300 uppercase tracking-widest block">Net Banking / UPI / Card</span>
                         </div>
                         <div className="bg-slate-50 md:bg-black/30 border border-slate-100 md:border-white/10 p-6 rounded-2xl text-center space-y-2 shadow-sm">
                            <span className="text-[10px] font-black text-slate-500 md:text-slate-300 uppercase tracking-widest block">SC / ST / DQ (PwD)</span>
                            <span className="text-3xl font-[1000] text-indigo-600 md:text-cyan-300 block">₹600</span>
                            <span className="text-[9px] font-bold text-indigo-600 md:text-cyan-300 uppercase tracking-widest block">Net Banking / UPI / Card</span>
                         </div>
                      </div>
                   </div>

                   {/* Reservation Matrix Box */}
                   <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl space-y-4 shadow-2xl">
                      <span className="text-xs font-black text-white uppercase tracking-wider block border-b border-slate-800 pb-2">Bihar Govt Category Reservation Matrix (Clause 4.2)</span>
                      <div className="grid grid-cols-3 md:grid-cols-4 gap-3 text-center pt-2">
                         <div className="bg-white/10 p-3 rounded-xl border border-white/10"><span className="text-[10px] text-slate-300 font-bold uppercase block">UR</span><span className="text-sm font-black text-white block mt-0.5">40%</span></div>
                         <div className="bg-white/10 p-3 rounded-xl border border-white/10"><span className="text-[10px] text-slate-300 font-bold uppercase block">EBC</span><span className="text-sm font-black text-indigo-400 block mt-0.5">18%</span></div>
                         <div className="bg-white/10 p-3 rounded-xl border border-white/10"><span className="text-[10px] text-slate-300 font-bold uppercase block">SC</span><span className="text-sm font-black text-white block mt-0.5">16%</span></div>
                         <div className="bg-white/10 p-3 rounded-xl border border-white/10"><span className="text-[10px] text-slate-300 font-bold uppercase block">BC</span><span className="text-sm font-black text-indigo-400 block mt-0.5">12%</span></div>
                         <div className="bg-white/10 p-3 rounded-xl border border-white/10"><span className="text-[10px] text-slate-300 font-bold uppercase block">EWS</span><span className="text-sm font-black text-white block mt-0.5">10%</span></div>
                         <div className="bg-white/10 p-3 rounded-xl border border-white/10"><span className="text-[10px] text-slate-300 font-bold uppercase block">RCG</span><span className="text-sm font-black text-pink-400 block mt-0.5">3%</span></div>
                         <div className="bg-white/10 p-3 rounded-xl border border-white/10"><span className="text-[10px] text-slate-300 font-bold uppercase block">ST</span><span className="text-sm font-black text-white block mt-0.5">1%</span></div>
                         <div className="bg-white/10 p-3 rounded-xl border border-white/10"><span className="text-[10px] text-slate-300 font-bold uppercase block">DQ</span><span className="text-sm font-black text-emerald-400 block mt-0.5">5%</span></div>
                      </div>
                   </div>
                </div>
             </div>

             {/* Two Column Grid: Steps & Documents */}
             <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="glass-panel border-slate-200 md:border-white/15 space-y-6 shadow-xl bg-white md:bg-black/40 p-8 rounded-[2.5rem]">
                   <div className="flex items-center gap-3 border-b border-slate-100 md:border-white/15 pb-4">
                      <div className="w-10 h-10 bg-indigo-50 md:bg-cyan-500/20 rounded-xl flex items-center justify-center border border-indigo-100 md:border-cyan-400/30 text-indigo-600 md:text-cyan-300">
                         <Layers size={20} />
                      </div>
                      <div>
                         <h3 className="text-base font-black text-slate-900 md:text-white uppercase tracking-tight">5-Step Counselling Roadmap</h3>
                         <p className="text-[10px] font-bold text-indigo-600 md:text-cyan-300 uppercase tracking-widest">From Registration to College Admission</p>
                      </div>
                   </div>
                   <div className="space-y-6 pt-2">
                      {[
                         { step: "01", title: "Online Registration & Fee Payment", desc: "Register on BCECEB portal using JEE Main 2026 application number and pay the counselling registration fee." },
                         { step: "02", title: "Online Choice Filling & Locking", desc: "Select your preferred engineering colleges and branches in decreasing order of priority. Lock choices before the deadline." },
                         { step: "03", title: "First Round Seat Allotment", desc: "Download Provisional Allotment Order. If satisfied, freeze the seat; otherwise, opt for 'Auto-Upgradation' for Round 2." },
                         { step: "04", title: "Document Verification (DV)", desc: "Report physically to the designated Nodal Centre with all original certificates, allotment order, and 6 photographs." },
                         { step: "05", title: "Final Admission / Fee Payment", desc: "Complete the admission formalities at the allotted college by submitting the required verification slip and admission fees." }
                      ].map(s => (
                         <div key={s.step} className="flex gap-5 items-start bg-slate-50 md:bg-black/30 p-5 rounded-2xl border border-slate-100 md:border-white/10 hover:border-indigo-200 md:hover:border-cyan-400/40 transition-colors shadow-sm">
                            <div className="text-3xl font-[1000] text-indigo-600 md:text-cyan-400 font-mono leading-none pt-0.5">{s.step}</div>
                            <div className="space-y-1">
                               <h4 className="text-slate-900 md:text-white font-black text-xs uppercase tracking-wider">{s.title}</h4>
                               <p className="text-xs text-slate-600 md:text-slate-300 leading-relaxed font-medium">{s.desc}</p>
                            </div>
                         </div>
                      ))}
                   </div>
                </div>

                <div className="glass-panel border-slate-200 md:border-white/15 space-y-6 flex flex-col justify-between shadow-xl bg-white md:bg-black/40 p-8 rounded-[2.5rem]">
                   <div>
                      <div className="flex items-center gap-3 border-b border-slate-100 md:border-white/15 pb-4">
                         <div className="w-10 h-10 bg-emerald-50 md:bg-emerald-500/20 rounded-xl flex items-center justify-center border border-emerald-100 md:border-emerald-400/30 text-emerald-600 md:text-emerald-300">
                            <ShieldCheck size={20} />
                         </div>
                         <div>
                             <h3 className="text-base font-black text-slate-900 md:text-white uppercase tracking-tight">Mandatory Document Checklist</h3>
                            <p className="text-[10px] font-bold text-emerald-600 md:text-emerald-300 uppercase tracking-widest">Originals Required at Nodal Centre</p>
                         </div>
                      </div>
                      <ul className="space-y-3.5 text-xs font-medium text-slate-600 md:text-slate-300 pt-6">
                         <li className="flex items-center gap-3 bg-slate-50 md:bg-black/30 p-4 rounded-xl border border-slate-100 md:border-white/10 shadow-sm"><CheckCircle2 className="text-emerald-600 md:text-emerald-400 shrink-0" size={18} /> <span className="text-slate-900 md:text-white font-bold">Application Form:</span> Downloaded Print of Online Filled Application Form (Part A & Part B)</li>
                         <li className="flex items-center gap-3 bg-slate-50 md:bg-black/30 p-4 rounded-xl border border-slate-100 md:border-white/10 shadow-sm"><CheckCircle2 className="text-emerald-600 md:text-emerald-400 shrink-0" size={18} /> <span className="text-slate-900 md:text-white font-bold">Rank Card:</span> UGEAC 2026 Official Rank Card</li>
                         <li className="flex items-center gap-3 bg-slate-50 md:bg-black/30 p-4 rounded-xl border border-slate-100 md:border-white/10 shadow-sm"><CheckCircle2 className="text-emerald-600 md:text-emerald-400 shrink-0" size={18} /> <span className="text-slate-900 md:text-white font-bold">JEE Score:</span> JEE Main 2026 Admit Card & NTA Score Card</li>
                         <li className="flex items-center gap-3 bg-slate-50 md:bg-black/30 p-4 rounded-xl border border-slate-100 md:border-white/10 shadow-sm"><CheckCircle2 className="text-emerald-600 md:text-emerald-400 shrink-0" size={18} /> <span className="text-slate-900 md:text-white font-bold">10th Certificate:</span> Class 10th Marksheet, Passing Certificate & Admit Card (for Age Proof)</li>
                         <li className="flex items-center gap-3 bg-slate-50 md:bg-black/30 p-4 rounded-xl border border-slate-100 md:border-white/10 shadow-sm"><CheckCircle2 className="text-emerald-600 md:text-emerald-400 shrink-0" size={18} /> <span className="text-slate-900 md:text-white font-bold">12th Certificate:</span> Class 12th (Intermediate) Marksheet & Passing Certificate</li>
                         <li className="flex items-center gap-3 bg-slate-50 md:bg-black/30 p-4 rounded-xl border border-slate-100 md:border-white/10 shadow-sm"><CheckCircle2 className="text-emerald-600 md:text-emerald-400 shrink-0" size={18} /> <span className="text-slate-900 md:text-white font-bold">Domicile:</span> Bihar Permanent Residence (Domicile) Certificate</li>
                         <li className="flex items-center gap-3 bg-slate-50 md:bg-black/30 p-4 rounded-xl border border-slate-100 md:border-white/10 shadow-sm"><CheckCircle2 className="text-emerald-600 md:text-emerald-400 shrink-0" size={18} /> <span className="text-slate-900 md:text-white font-bold">Caste Certificate:</span> Caste / Category Certificate (SC/ST/BC/EBC/EWS) issued by CO/SDO</li>
                         <li className="flex items-center gap-3 bg-slate-50 md:bg-black/30 p-4 rounded-xl border border-slate-100 md:border-white/10 shadow-sm"><CheckCircle2 className="text-emerald-600 md:text-emerald-400 shrink-0" size={18} /> <span className="text-slate-900 md:text-white font-bold">Photographs:</span> Six Copies of Passport Size Photographs (same as pasted on JEE Main Admit Card)</li>
                         <li className="flex items-center gap-3 bg-slate-50 md:bg-black/30 p-4 rounded-xl border border-slate-100 md:border-white/10 shadow-sm"><CheckCircle2 className="text-emerald-600 md:text-emerald-400 shrink-0" size={18} /> <span className="text-slate-900 md:text-white font-bold">ID & Allotment:</span> Aadhar Card & Allotment Order (3 copies)</li>
                      </ul>
                   </div>
                </div>
             </div>

             {/* Live Support Banner */}
             <div className="glass-panel border-emerald-200 bg-emerald-50/50 md:bg-none p-8 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
                <div className="flex items-center gap-6">
                   <div className="w-16 h-16 bg-emerald-100 md:bg-emerald-500/20 rounded-2xl flex items-center justify-center border border-emerald-200 md:border-emerald-400/30 shadow-inner">
                      <Send size={32} className="text-emerald-600 md:text-emerald-400" />
                   </div>
                   <div>
                      <h3 className="text-xl font-black text-slate-900 md:text-white uppercase tracking-tighter">Live Support Community</h3>
                      <p className="text-[10px] text-slate-600 md:text-slate-300 font-bold uppercase tracking-widest mt-1">Join 5000+ Bihar Students for Real-time Help</p>
                   </div>
                </div>
                <div className="flex gap-4 w-full md:w-auto">
                   <a href="https://t.me/apnacollegebihar" target="_blank" rel="noreferrer" className="flex-1 md:flex-none px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-black text-[10px] uppercase tracking-widest transition-all text-center shadow-lg shadow-emerald-500/20">Telegram Group</a>
                   <a href="https://whatsapp.com/channel/0029VbC6FsH3wtb5UEDvrW0a" target="_blank" rel="noreferrer" className="flex-1 md:flex-none px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-black text-[10px] uppercase tracking-widest transition-all text-center shadow-xl">WhatsApp Channel</a>
                </div>
             </div>
          </div>
        ) : mode === 'predictor' ? (
          <div className="space-y-8 animate-in fade-in max-w-4xl mx-auto">
             <div className="glass-panel bg-white md:bg-black/40 border-slate-200 md:border-white/15 p-8 rounded-[2.5rem] shadow-xl space-y-6">
                <div className="flex items-center gap-3 border-b border-slate-100 md:border-white/15 pb-4">
                   <div className="w-10 h-10 bg-indigo-50 md:bg-cyan-500/20 rounded-xl flex items-center justify-center border border-indigo-100 md:border-cyan-400/30 text-indigo-600 md:text-cyan-300">
                      <Calculator size={20} />
                   </div>
                   <div>
                      <h3 className="text-base font-black text-slate-900 md:text-white uppercase tracking-tight">UGEAC Rank Predictor</h3>
                      <p className="text-[10px] font-bold text-indigo-600 md:text-cyan-300 uppercase tracking-widest">Predict your State & Category Merit Ranks</p>
                   </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="input-group">
                       <label className="premium-label">JEE Main CRL Rank</label>
                        <input 
                           type="number" 
                           value={ugeacInput} 
                           onChange={(e) => setUgeacInput(e.target.value)} 
                           placeholder="Enter JEE Main CRL Rank" 
                           className="premium-input" 
                        />
                    </div>
                    <div className="input-group">
                       <label className="premium-label">Category</label>
                       <select 
                          className="premium-input" 
                          value={category} 
                          onChange={(e) => setCategory(e.target.value)}
                       >
                          {['UR', 'EWS', 'BC', 'EBC', 'SC', 'ST', 'RCG', 'DQ', 'SMQ'].map(c => <option key={c} value={c}>{c}</option>)}
                       </select>
                    </div>
                    <div className="input-group">
                       <label className="premium-label">Gender</label>
                       <select 
                          className="premium-input" 
                          value={gender} 
                          onChange={(e) => setGender(e.target.value)}
                       >
                          <option value="Male">Male</option>
                          <option value="Female">Female</option>
                       </select>
                    </div>
                 </div>
              </div>

              {parseInt(ugeacInput) > 0 && (
                  <div className="glass-panel text-white p-8 rounded-[2.5rem] shadow-2xl space-y-8 animate-in zoom-in-95" style={{ background: '#0f172a' }}>
                     <div className="flex items-center justify-between border-b border-white/10 pb-4">
                        <h4 className="text-xs font-black uppercase tracking-widest text-slate-400">Estimated Rank Report</h4>
                        <div className="flex items-center gap-3">
                           <button 
                              onClick={() => {
                                 const predictedUr = estimateUgeacRank(parseInt(ugeacInput));
                                 const predictedCat = getEstimatedCategoryRank(predictedUr, category);
                                 const predictedRcg = getEstimatedGenderRank(predictedUr, gender);
                                 const predictedCatFemale = getEstimatedCategoryFemaleRank(predictedUr, category, gender);
                                 
                                 setUgeacInput(predictedUr.toString());
                                 if (category !== 'UR') setCatInput(predictedCat.toString());
                                 if (gender === 'Female') setRcgInput(predictedRcg.toString());
                                 if (category !== 'UR' && gender === 'Female') setCatFemaleInput(predictedCatFemale.toString());
                                 
                                 setMode('finder');
                              }}
                              className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-[9px] font-black uppercase tracking-widest transition-all shadow-md"
                           >
                              <CheckCircle2 size={14} /> Use Rank in Predictor
                           </button>
                           {!Capacitor.isNativePlatform() && (
                             <button 
                                onClick={downloadRankPredictionPDF}
                                className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-[9px] font-black uppercase tracking-widest transition-all shadow-md"
                             >
                                <Download size={14} /> Download PDF
                             </button>
                           )}
                        </div>
                     </div>

                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center space-y-2 relative overflow-hidden group">
                           <span className="text-[9px] font-black text-indigo-400 uppercase tracking-widest block">Estimated UGEAC UR Rank</span>
                           <span className="text-4xl font-[1000] text-white block mt-2">
                              #{estimateUgeacRank(parseInt(ugeacInput))}
                           </span>
                           <span className="text-[8px] text-slate-500 font-bold uppercase tracking-wide block">Predicted from JEE CRL</span>
                        </div>

                        {category !== 'UR' && (
                           <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center space-y-2 relative overflow-hidden group">
                              <span className="text-[9px] font-black text-emerald-400 uppercase tracking-widest block">Estimated {category} Rank</span>
                              <span className="text-4xl font-[1000] text-emerald-400 block mt-2">
                                 #{getEstimatedCategoryRank(estimateUgeacRank(parseInt(ugeacInput)), category)}
                              </span>
                              <span className="text-[8px] text-slate-500 font-bold uppercase tracking-wide block">Approx. {category} Quota</span>
                           </div>
                        )}

                        {gender === 'Female' && (
                           <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center space-y-2 relative overflow-hidden group">
                              <span className="text-[9px] font-black text-pink-400 uppercase tracking-widest block">Estimated RCG Rank</span>
                              <span className="text-4xl font-[1000] text-pink-400 block mt-2">
                                 #{getEstimatedGenderRank(estimateUgeacRank(parseInt(ugeacInput)), gender)}
                              </span>
                              <span className="text-[8px] text-slate-500 font-bold uppercase tracking-wide block">Reserved Category Girls</span>
                           </div>
                        )}

                        {category !== 'UR' && gender === 'Female' && (
                           <div className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center space-y-2 relative overflow-hidden group">
                              <span className="text-[9px] font-black text-rose-400 uppercase tracking-widest block">Estimated {category}-F Rank</span>
                              <span className="text-4xl font-[1000] text-rose-400 block mt-2">
                                 #{getEstimatedCategoryFemaleRank(estimateUgeacRank(parseInt(ugeacInput)), category, gender)}
                              </span>
                              <span className="text-[8px] text-slate-500 font-bold uppercase tracking-wide block">Approx. {category} Female Quota</span>
                           </div>
                        )}
                     </div>

                     <div className="bg-white/5 p-6 rounded-2xl border border-white/5 space-y-2">
                        <h5 className="text-[10px] font-black uppercase tracking-wider text-slate-300">How is this calculated?</h5>
                        <p className="text-[11px] text-slate-400 leading-relaxed font-medium">
                           Category and Gender (RCG) ranks are estimated based on standard BCECEB reservation proportions (UR: 40%, EBC: 18%, BC: 12%, SC: 16%, ST: 1%, EWS: 10%, RCG: 3%). 
                        </p>
                     </div>
                  </div>
               )}
          </div>
        ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
           <div className="lg:col-span-4 space-y-8">
              {/* Profile & Controls */}
              <section className="glass-panel border-indigo-500/20">
                 <h2 className="section-title text-indigo-600"><Calculator size={18} /> Candidate Info</h2>
                                 <div className="space-y-6">
                    {/* Information Guide Card */}
                    <div className="flex items-start gap-2.5 p-3.5 bg-indigo-50 md:bg-cyan-500/15 border border-indigo-100 md:border-cyan-400/30 rounded-2xl shadow-sm">
                      <Info size={16} className="text-indigo-600 md:text-cyan-300 shrink-0 mt-0.5" />
                      <p className="text-[10px] text-indigo-750 md:text-cyan-100 font-bold uppercase tracking-wider leading-relaxed">
                        Enter your UGEAC State Merit Rank (UR Rank) and Category Rank to calculate college admission chances.
                      </p>
                    </div>

                    <div className="input-group">
                       <label className="premium-label">UGEAC State Rank (UR) *</label>
                       <input 
                         type="number" 
                         className="premium-input" 
                         placeholder="Enter UR Rank" 
                         value={ugeacInput} 
                         onChange={(e) => setUgeacInput(e.target.value)} 
                         required 
                       />
                       <div className="flex justify-between items-center mt-1.5">
                         <span className="text-[8px] text-slate-400 font-bold uppercase tracking-wide">Must be UGEAC State UR Merit Rank</span>
                         <button 
                           type="button"
                           onClick={() => {
                             setUgeacInput('');
                             setMode('predictor');
                           }} 
                           className="text-[9px] font-black text-indigo-600 hover:text-indigo-855 uppercase tracking-widest flex items-center gap-1 transition-all"
                         >
                           <Calculator size={10} /> Predict UGEAC Rank using JEE CRL
                         </button>
                       </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                       <div className="input-group">
                          <label className="premium-label">Category</label>
                          <select className="premium-input" value={category} onChange={(e) => {
                            const cat = e.target.value;
                            setCategory(cat);
                            if (cat === 'UR') {
                              setCatInput('');
                              setCatFemaleInput('');
                            }
                          }}>
                             {['UR', 'EWS', 'BC', 'EBC', 'SC', 'ST', 'RCG', 'DQ', 'SMQ'].map(c => <option key={c} value={c}>{c}</option>)}
                          </select>
                       </div>
                       <div className="input-group">
                          <label className="premium-label">Gender</label>
                          <select className="premium-input" value={gender} onChange={(e) => {
                            const gen = e.target.value;
                            setGender(gen);
                            if (gen !== 'Female') {
                              setRcgInput('');
                              setCatFemaleInput('');
                            }
                          }}>
                             <option value="Male">Male</option>
                             <option value="Female">Female</option>
                          </select>
                       </div>
                    </div>

                    {category !== 'UR' && (
                      <div className="input-group animate-in slide-in-from-top-2">
                         <label className="premium-label">{category} Category Rank *</label>
                         <input 
                           type="number" 
                           className="premium-input border-emerald-500/30" 
                           placeholder={`Enter ${category} Rank`} 
                           value={catInput} 
                           onChange={(e) => setCatInput(e.target.value)} 
                           required 
                         />
                      </div>
                    )}

                    {gender === 'Female' && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in slide-in-from-top-2">
                        <div className="input-group">
                          <label className="premium-label">RCG Rank *</label>
                          <input 
                            type="number" 
                            className="premium-input border-pink-500/30" 
                            placeholder={ugeacInput ? `Est: ${Math.floor(parseInt(ugeacInput) * 0.18)}` : "Enter RCG Rank"} 
                            value={rcgInput} 
                            onChange={(e) => setRcgInput(e.target.value)} 
                            required 
                          />
                        </div>
                        {category !== 'UR' && (
                          <div className="input-group">
                            <label className="premium-label">{category} Female Rank *</label>
                            <input 
                              type="number" 
                              className="premium-input border-rose-500/30" 
                              placeholder={catInput ? `Est: ${Math.floor(parseInt(catInput) * 0.18)}` : `Enter ${category}-F Rank`} 
                              value={catFemaleInput} 
                              onChange={(e) => setCatFemaleInput(e.target.value)} 
                              required 
                            />
                          </div>
                        )}
                      </div>
                    )}
                     <button onClick={calculateResults} className="btn-primary group mt-6 w-full">
                       <Zap size={18} className="group-hover:fill-current transition-all" /> 
                       {mode === 'wizard' ? 'Run Allotment Engine' : 'Calculate Chances'}
                     </button>
                  </div>
               </section>
              {(mode === 'finder' || mode === 'wizard') && (
                <section className="glass-panel animate-in fade-in">
                   <h2 className="section-title"><Filter size={18} /> Multi-Filters</h2>
                   
                   <div className="mb-6">
                      <label className="premium-label">Result Sorting Priority</label>
                      <div className="flex bg-slate-100 md:bg-black/40 p-1 rounded-xl gap-1">
                         <button onClick={() => setFinderPriority('college')} className={`flex-1 py-2 text-[9px] font-black uppercase rounded-lg transition-all ${finderPriority === 'college' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-500 md:text-slate-300 hover:bg-white md:hover:bg-white/10'}`}>Prefer College</button>
                         <button onClick={() => setFinderPriority('branch')} className={`flex-1 py-2 text-[9px] font-black uppercase rounded-lg transition-all ${finderPriority === 'branch' ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-500 md:text-slate-300 hover:bg-white md:hover:bg-white/10'}`}>Prefer Branch</button>
                      </div>
                   </div>

                   <div className="space-y-4">
                      <div>
                        <label className="premium-label">Institutes Selection</label>
                        <button onClick={() => setIsFinderCollegeOpen(true)} className="w-full flex items-center justify-between p-4 bg-white md:bg-black/40 border border-slate-200 md:border-white/15 rounded-2xl text-slate-600 md:text-slate-200 hover:border-indigo-500/30 md:hover:border-cyan-400/50 transition-all group shadow-sm">
                           <span className="text-[10px] font-black uppercase tracking-widest">{targetColleges.length > 0 ? `${targetColleges.length} Selected` : 'All Institutes'}</span>
                           <Building2 size={14} className="group-hover:text-indigo-600 md:group-hover:text-cyan-400 transition-colors" />
                        </button>
                      </div>
                      <div>
                        <label className="premium-label">Branch Filtering</label>
                        <button onClick={() => setIsFinderBranchOpen(true)} className="w-full flex items-center justify-between p-4 bg-white md:bg-black/40 border border-slate-200 md:border-white/15 rounded-2xl text-slate-600 md:text-slate-200 hover:border-indigo-500/30 md:hover:border-cyan-400/50 transition-all group shadow-sm">
                           <span className="text-[10px] font-black uppercase tracking-widest">{targetBranches.length > 0 ? `${targetBranches.length} Selected` : 'All Branches'}</span>
                           <GraduationCap size={14} className="group-hover:text-indigo-600 md:group-hover:text-cyan-400 transition-colors" />
                        </button>
                      </div>
                   </div>
                </section>
              )}

              {mode === 'wizard' && (
                <section className="glass-panel animate-in fade-in">
                   <div className="flex items-center justify-between mb-6">
                      <h2 className="section-title mb-0"><Layers size={18} /> My Preferences</h2>
                      <span className="stats-pill">{choices.length} Choices</span>
                   </div>
                   <div className="space-y-3 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                     {choices.map((ch, idx) => {
                       const statusObj = results.mockDiscussions?.find(d => d.choice.id === ch.id);
                       const status = statusObj ? statusObj.status : 'Pending';
                       
                       return (
                       <div key={ch.id || idx} className={`p-4 bg-white border border-slate-100 rounded-2xl group relative overflow-hidden transition-all hover:border-indigo-200 shadow-sm border-l-4 ${status === 'High' ? 'border-l-emerald-500' : status === 'Medium' ? 'border-l-amber-500' : 'border-l-slate-700'}`}>
                          <div className="flex items-center gap-4">
                             <div className="flex flex-col gap-1">
                                <button onClick={(e) => { e.stopPropagation(); moveChoice(idx, -1); }} className="text-slate-600 hover:text-indigo-600 disabled:opacity-20 p-1 bg-slate-50 rounded-lg" disabled={idx === 0} type="button"><ChevronUp size={16}/></button>
                                <span className="text-[10px] font-[1000] text-indigo-600 text-center py-1">{idx + 1}</span>
                                <button onClick={(e) => { e.stopPropagation(); moveChoice(idx, 1); }} className="text-slate-600 hover:text-indigo-600 disabled:opacity-20 p-1 bg-slate-50 rounded-lg" disabled={idx === choices.length - 1} type="button"><ChevronDown size={16}/></button>
                             </div>
                             <div className="flex-1 min-w-0">
                                <p className="text-[11px] font-black text-slate-900 uppercase truncate tracking-tight">{ch.collegeName}</p>
                                <p className="text-[9px] font-extrabold text-indigo-600 uppercase tracking-widest mt-1">{branchMapping[ch.branch] || ch.branch}</p>
                                {statusObj && (
                                  <div className="flex items-center gap-2 mt-2">
                                     <span className={`text-[7px] font-black px-1.5 py-0.5 rounded uppercase tracking-widest ${status === 'High' ? 'bg-emerald-500/20 text-emerald-400' : status === 'Medium' ? 'bg-amber-500/20 text-amber-400' : 'bg-rose-500/20 text-rose-400'}`}>{status === 'High' ? 'Confirmed' : status === 'Medium' ? 'Probable' : 'No Chance'}</span>
                                     {statusObj.entry && <span className="text-[7px] text-slate-500 font-bold uppercase">Rank #{statusObj.entry.myCompRank} ({statusObj.entry.cat})</span>}
                                  </div>
                                )}
                             </div>
                             <button onClick={() => removeChoice(idx)} className="p-2.5 bg-rose-500/10 text-rose-500 rounded-xl hover:bg-rose-500 hover:text-white transition-all opacity-0 group-hover:opacity-100"><Trash2 size={14}/></button>
                          </div>
                       </div>
                     )})}
                      {choices.length === 0 && (
                        <div className="text-center py-10">
                           <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4 border border-slate-100">
                              <Plus size={20} className="text-slate-600" />
                           </div>
                           <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Priority List Empty</p>
                           <p className="text-[8px] text-slate-700 uppercase mt-1">Select from results to add</p>
                        </div>
                      )}
                   </div>
                </section>
              )}
           </div>

           <div className="lg:col-span-8">
              {!hasPredicted && mode !== 'wizard' ? (
                 <div className="empty-state">
                    <div className="w-20 h-20 bg-indigo-50 md:bg-cyan-500/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-indigo-100 md:border-cyan-400/30">
                      <ShieldCheck size={40} className="text-indigo-600 md:text-cyan-400" />
                    </div>
                    <h3 className="text-slate-900 md:text-white">Analysis Ready</h3>
                    <p>Enter your credentials to evaluate 38+ Bihar Engineering Colleges instantly.</p>
                 </div>
              ) : (
                 <div className="space-y-8 animate-in slide-in-from-bottom">
                    
                    {results.mockAllotment && (
                      <div className="p-8 bg-gradient-to-br from-indigo-600 to-indigo-900 rounded-[2.5rem] border border-white/10 shadow-2xl relative overflow-hidden group animate-in zoom-in-95 duration-500">
                         <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
                         <div className="relative z-10 flex items-center gap-6">
                            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20 shadow-inner">
                               <CheckCircle2 size={32} className="text-white" />
                            </div>
                            <div className="flex-1">
                               <div className="flex items-center gap-2 mb-1">
                                  <span className="text-[9px] font-black text-indigo-200 uppercase tracking-[0.3em] block">Predicted Allotment Found</span>
                                  <span className="bg-white/10 text-white text-[8px] font-black px-2 py-0.5 rounded-full uppercase tracking-widest">{results.mockAllotment.entry.cat} Category</span>
                               </div>
                               <h3 className="text-xl md:text-3xl font-[1000] text-white uppercase tracking-tighter">{results.mockAllotment.choice.collegeName}</h3>
                               <p className="text-indigo-100 font-bold uppercase text-xs tracking-widest mt-1">{branchMapping[results.mockAllotment.choice.branch] || results.mockAllotment.choice.branch}</p>
                            </div>
                            <div className="text-right hidden md:block">
                               <span className="text-[9px] font-black text-indigo-300 uppercase tracking-widest block mb-1">Priority Rank</span>
                               <span className="text-4xl font-[1000] text-white">#{results.mockAllotment.choiceNumber}</span>
                            </div>
                         </div>
                      </div>
                    )}

                    <div className="results-header">
                       <div className="flex flex-col gap-1">
                          <h2 className="section-title mb-0"><Wifi size={18} className="animate-pulse" /> Analysis Results</h2>
                          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest ml-7">Estimated Rank: {results.calculatedRank}</p>
                       </div>
                       <div className="flex gap-4">
                          <div className="stats-pill">{results.all.length} MATCHES</div>
                          {!Capacitor.isNativePlatform() && (
                            <button onClick={downloadResultsPDF} className="flex items-center gap-2 bg-indigo-500 hover:bg-indigo-600 text-white px-5 py-2.5 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all shadow-lg shadow-indigo-900/20 active:scale-95"><Download size={14} /> Official Report</button>
                          )}
                       </div>
                    </div>

                    <div className="premium-table-container">
                       <table className="premium-table">
                          <thead>
                             <tr>
                                <th>Institute & Branch</th>
                                <th className="text-center">Category</th>
                                <th className="text-center">Your Rank</th>
                                <th className="text-center">2024 OR</th>
                                <th className="text-center">2024 CR</th>
                                <th className="text-center">2025 OR</th>
                                <th className="text-center">2025 CR</th>
                                <th className="text-center">Chance</th>
                                {mode === 'wizard' && <th className="text-center">Add</th>}
                             </tr>
                          </thead>
                           <tbody>
                             {results.all.slice(0, visibleCount).map((item, idx) => (
                                <tr key={idx} className="group">
                                   <td onClick={() => setSelectedCollege(item.college)} data-label="Institute & Branch">
                                      <div className="college-name">{item.college.name}</div>
                                      <div className="branch-name">{branchMapping[item.branch] || item.branch}</div>
                                   </td>
                                   <td className="text-center" data-label="Category">
                                      <span className="cat-badge px-3 py-1.5 bg-slate-800 text-slate-300 rounded-xl text-[13px] font-bold border border-white/5">
                                        {item.cat} {item.seatType === 'Female' ? '(F)' : ''} Seat
                                      </span>
                                   </td>
                                   <td className="text-center" data-label="Your Rank">
                                      <div className="rank-badge-box mx-auto">
                                         <span className="rank">#{item.myCompRank}</span>
                                         <span className="cat">{item.cat} {item.seatType === 'Female' ? '(F)' : 'CAT'}</span>
                                      </div>
                                   </td>
                                   <td className="text-center" data-label="2024 OR">
                                      <span className="text-[13px] font-bold text-slate-500 font-mono">{item.opening24}</span>
                                   </td>
                                   <td className="text-center" data-label="2024 CR">
                                      <span className="text-[14px] font-black text-slate-900 font-mono">{item.cutoff24}</span>
                                   </td>
                                   <td className="text-center" data-label="2025 OR">
                                      <span className="text-[13px] font-bold text-slate-500 font-mono">{item.opening25}</span>
                                   </td>
                                   <td className="text-center" data-label="2025 CR">
                                      <span className="text-[16px] font-[1000] text-indigo-700 font-mono">{item.cutoff25}</span>
                                   </td>
                                   <td className="text-center" data-label="Admission Chance">
                                      <span className={`chance-badge chance-${item.chance} flex flex-col items-center py-2 px-4 rounded-2xl min-w-[110px]`}>
                                        <div className="flex items-center gap-2 mb-1">
                                           <div className={`w-2.5 h-2.5 rounded-full ${item.chance === 'High' ? 'bg-emerald-400 animate-pulse' : item.chance === 'Medium' ? 'bg-amber-400' : 'bg-rose-400'}`}></div>
                                           <span className="text-[13px] font-black">{item.chance}</span>
                                        </div>
                                      </span>
                                   </td>
                                   {mode === 'wizard' && (
                                     <td className="text-center" data-label="Add to Preference">
                                        <button 
                                          onClick={() => addChoice(item.collegeId, item.branch, item.college.name)}
                                          disabled={choices.some(c => c.collegeId === item.collegeId && c.branch === item.branch)}
                                          className="w-10 h-10 bg-indigo-500/10 text-indigo-600 rounded-xl hover:bg-indigo-500 hover:text-white transition-all disabled:opacity-30 flex items-center justify-center mx-auto"
                                        >
                                          {choices.some(c => c.collegeId === item.collegeId && c.branch === item.branch) ? <CheckCircle2 size={16}/> : <Plus size={16}/>}
                                        </button>
                                     </td>
                                   )}
                                </tr>
                             ))}
                           </tbody>
                       </table>
                    </div>
                    {visibleCount < results.all.length && (
                      <button onClick={() => setVisibleCount(v => v + 50)} className="w-full p-10 border-2 border-dashed border-white/5 rounded-[2.5rem] text-slate-500 font-black uppercase tracking-[0.4em] text-[10px] hover:border-indigo-500/30 hover:text-indigo-600 transition-all bg-indigo-500/[0.02]">
                        Sync More Results
                      </button>
                    )}
                 </div>
              )}
           </div>
        </div>
        )}

        <footer className="mt-32 py-16 border-t border-white/5 text-center">
           <img src="/logo-acb.png?v=99" alt="Logo" className="w-14 h-14 rounded-full mx-auto mb-8 grayscale opacity-30 hover:opacity-100 transition-opacity" />
           <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">Official Admissions Intelligence Report</p>
           <p className="text-indigo-600 font-black text-xs uppercase tracking-[0.5em] mb-2">APNA COLLEGE BIHAR 2025</p>
           <p className="text-slate-600 text-[9px] font-black uppercase tracking-widest">www.apnacollegebihar.online</p>
        </footer>
      </>
      )}

      {/* Modals */}
      {isFinderCollegeOpen && (
        <div className="modal-backdrop" onClick={() => setIsFinderCollegeOpen(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setIsFinderCollegeOpen(false)}><X size={16} /> Close</button>
            <div className="flex items-center justify-between mb-8 pr-24">
               <h3 className="text-2xl font-[1000] text-slate-900 uppercase tracking-tighter">Institutes</h3>
               <div className="flex gap-2">
                  <button onClick={() => setTargetColleges(colleges.map(c => c.id))} className="text-[9px] font-black uppercase text-indigo-600 hover:bg-indigo-600 hover:text-white px-3 py-1.5 bg-indigo-50 rounded-lg transition-all border border-indigo-100">Select All</button>
                  <button onClick={() => setTargetColleges([])} className="text-[9px] font-black uppercase text-rose-600 hover:bg-rose-600 hover:text-white px-3 py-1.5 bg-rose-50 rounded-lg transition-all border border-rose-100">Clear</button>
               </div>
            </div>
            <div className="mb-6">
               <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input type="text" placeholder="Search college name..." className="w-full bg-slate-50 border border-slate-200 rounded-2xl p-4 pl-12 text-sm text-slate-900 focus:border-indigo-500 focus:bg-white outline-none transition-all" value={finderCollegeSearch} onChange={e => setFinderCollegeSearch(e.target.value)} />
               </div>
            </div>
            {targetColleges.length > 0 && (
              <div className="mb-8 p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                 <h4 className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-4 flex justify-between items-center">
                    <span>Selected Priority</span>
                    <span className="text-[8px] opacity-50">Drag order logic active</span>
                 </h4>
                 <div className="flex flex-wrap gap-2 max-h-[160px] overflow-y-auto pr-2 custom-scrollbar">
                    {targetColleges.map((id, idx) => {
                      const col = colleges.find(c => c.id === id);
                      if (!col) return null;
                      return (
                        <div key={id} className="flex items-center gap-2 bg-white border border-indigo-200 px-3 py-2 rounded-xl shadow-sm">
                           <span className="text-[10px] font-black text-slate-900 uppercase">{col.name}</span>
                           <div className="flex gap-1 border-l border-white/10 pl-2">
                              <button onClick={() => moveTargetCollege(idx, -1)} disabled={idx === 0} className="text-indigo-600 disabled:opacity-20 hover:text-white"><ChevronUp size={12}/></button>
                              <button onClick={() => moveTargetCollege(idx, 1)} disabled={idx === targetColleges.length - 1} className="text-indigo-600 disabled:opacity-20 hover:text-white"><ChevronDown size={12}/></button>
                              <button onClick={() => setTargetColleges(targetColleges.filter(tid => tid !== id))} className="text-rose-400 hover:text-rose-300 ml-1"><X size={12}/></button>
                           </div>
                        </div>
                      )
                    })}
                 </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[40vh] overflow-y-auto pr-4 custom-scrollbar">
              {sortedColleges
                .filter(c => c.name.toLowerCase().includes(finderCollegeSearch.toLowerCase()))
                .filter(c => {
                   if (targetBranches.length === 0) return true;
                   const cBranches = collegeToBranchesMap[c.id];
                   if (!cBranches) return false;
                   return targetBranches.some(b => cBranches.has(b));
                })
                .map(c => (
                <label key={c.id} className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer border-2 transition-all group ${targetColleges.includes(c.id) ? 'bg-indigo-50 border-indigo-500/50' : 'bg-white border-slate-100 hover:border-indigo-200'}`}>
                  <input type="checkbox" className="hidden" checked={targetColleges.includes(c.id)} onChange={(e) => e.target.checked ? setTargetColleges([...targetColleges, c.id]) : setTargetColleges(targetColleges.filter(id => id !== c.id))} />
                  <div className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-all ${targetColleges.includes(c.id) ? 'bg-indigo-600 border-indigo-600' : 'border-slate-200'}`}>
                     {targetColleges.includes(c.id) && <CheckCircle2 size={12} className="text-white" />}
                  </div>
                  <div className="flex-1 min-w-0">
                     <span className="text-slate-900 font-black uppercase text-[10px] tracking-tight block truncate">{c.name}</span>
                     <span className="text-slate-500 font-bold text-[8px] uppercase tracking-widest">{c.location}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>
      )}

      {isFinderBranchOpen && (
        <div className="modal-backdrop" onClick={() => setIsFinderBranchOpen(false)}>
          <div className="modal-box" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setIsFinderBranchOpen(false)}><X size={16} /> Close</button>
            <div className="flex items-center justify-between mb-8 pr-24">
               <h3 className="text-2xl font-[1000] text-slate-900 uppercase tracking-tighter">Branches</h3>
               <div className="flex gap-2">
                  <button onClick={() => setTargetBranches(ugeacData.branches)} className="text-[9px] font-black uppercase text-indigo-600 hover:bg-indigo-600 hover:text-white px-3 py-1.5 bg-indigo-50 rounded-lg transition-all border border-indigo-100">Select All</button>
                  <button onClick={() => setTargetBranches([])} className="text-[9px] font-black uppercase text-rose-600 hover:bg-rose-600 hover:text-white px-3 py-1.5 bg-rose-50 rounded-lg transition-all border border-rose-100">Clear</button>
               </div>
            </div>
            {targetBranches.length > 0 && (
              <div className="mb-8 p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                 <h4 className="text-[10px] font-black text-indigo-600 uppercase tracking-widest mb-4">Branch Priority</h4>
                 <div className="flex flex-wrap gap-2 max-h-[120px] overflow-y-auto pr-2 custom-scrollbar">
                    {targetBranches.map((b, idx) => (
                      <div key={b} className="flex items-center gap-2 bg-white border border-indigo-200 px-3 py-2 rounded-xl shadow-sm">
                         <span className="text-[10px] font-black text-slate-900 uppercase">{branchMapping[b] || b}</span>
                         <div className="flex gap-1 border-l border-white/10 pl-2">
                            <button onClick={() => moveTargetBranch(idx, -1)} disabled={idx === 0} className="text-indigo-600 disabled:opacity-20 hover:text-white"><ChevronUp size={12}/></button>
                            <button onClick={() => moveTargetBranch(idx, 1)} disabled={idx === targetBranches.length - 1} className="text-indigo-600 disabled:opacity-20 hover:text-white"><ChevronDown size={12}/></button>
                            <button onClick={() => setTargetBranches(targetBranches.filter(tb => tb !== b))} className="text-rose-400 hover:text-rose-300 ml-1"><X size={12}/></button>
                         </div>
                      </div>
                    ))}
                 </div>
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[40vh] overflow-y-auto pr-4 custom-scrollbar">
              {ugeacData.branches
                .filter(b => {
                   if (targetColleges.length === 0) return true;
                   return targetColleges.some(cid => {
                       const cBranches = collegeToBranchesMap[cid];
                       return cBranches && cBranches.has(b);
                   });
                })
                .map(b => (
                <label key={b} className={`flex items-center gap-4 p-4 rounded-2xl cursor-pointer border-2 transition-all group ${targetBranches.includes(b) ? 'bg-indigo-50 border-indigo-500/50' : 'bg-white border-slate-100 hover:border-indigo-200'}`}>
                  <input type="checkbox" className="hidden" checked={targetBranches.includes(b)} onChange={(e) => e.target.checked ? setTargetBranches([...targetBranches, b]) : setTargetBranches(targetBranches.filter(id => id !== b))} />
                  <div className={`w-5 h-5 rounded-lg border-2 flex items-center justify-center transition-all ${targetBranches.includes(b) ? 'bg-indigo-600 border-indigo-600' : 'border-slate-200'}`}>
                     {targetBranches.includes(b) && <CheckCircle2 size={12} className="text-white" />}
                  </div>
                  <div className="flex-1 min-w-0">
                     <span className="text-slate-900 font-black uppercase text-[10px] tracking-tight block truncate">{branchMapping[b] || b}</span>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>
      )}

      {selectedCollege && (
        <div className="modal-backdrop" onClick={() => setSelectedCollege(null)}>
          <div className="modal-box max-w-2xl overflow-y-auto max-h-[90vh]" onClick={e => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedCollege(null)}><X size={16} /> Close</button>
            
            <div className="mb-8">
               <div className="flex items-center gap-4 mb-4 pr-24">
                  <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center text-white font-black text-2xl shadow-xl shadow-indigo-900/20">
                     {selectedCollege.short.substring(0, 1)}
                  </div>
                  <div>
                     <h3 className="text-3xl font-[1000] text-slate-900 uppercase tracking-tighter leading-tight">{selectedCollege.name}</h3>
                     <p className="text-indigo-600 font-black text-[10px] uppercase tracking-[0.3em] mt-1 flex items-center gap-2"><MapPin size={14} /> {selectedCollege.location}, Bihar</p>
                  </div>
               </div>
            </div>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
               <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-indigo-500/30 transition-all">
                  <span className="text-slate-400 text-[8px] font-black uppercase tracking-widest block mb-1">Established</span>
                  <span className="text-slate-900 font-[1000] text-sm uppercase">{selectedCollege.estd || "New GEC"}</span>
               </div>
               <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-indigo-500/30 transition-all">
                  <span className="text-slate-400 text-[8px] font-black uppercase tracking-widest block mb-1">Institution Tier</span>
                  <span className="text-indigo-600 font-[1000] text-sm uppercase">Tier {selectedCollege.tier}</span>
               </div>
               <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 group hover:border-indigo-500/30 transition-all hidden md:block">
                  <span className="text-slate-400 text-[8px] font-black uppercase tracking-widest block mb-1">Affiliation</span>
                  <span className="text-slate-900 font-[1000] text-sm uppercase">BEU Patna</span>
               </div>
            </div>

            <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100 mb-8">
               <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Info size={14} className="text-indigo-600" /> Institution Profile
               </h4>
               <p className="text-slate-600 text-sm leading-relaxed font-medium">
                  {selectedCollege.description || `${selectedCollege.name} is a state-funded engineering institution located in ${selectedCollege.location}, Bihar. Established in ${selectedCollege.estd || "recent years"}, it plays a vital role in providing technical education to students under the Bihar Engineering University (BEU) framework. The campus is equipped with essential academic infrastructure to support B.Tech programs.`}
               </p>
            </div>

            <section className="mb-8">
               <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                  <Building2 size={14} className="text-indigo-600" /> Key Facilities
               </h4>
               <div className="grid grid-cols-2 gap-3">
                  {(selectedCollege.facilities || ["Central Library", "Computer Lab", "Boys Hostel", "Sports Ground", "Wi-Fi Campus"]).map((f, i) => (
                     <div key={i} className="flex items-center gap-3 p-3 bg-white border border-slate-100 rounded-xl shadow-sm">
                        <CheckCircle2 size={14} className="text-emerald-500" />
                        <span className="text-[10px] font-black text-slate-700 uppercase tracking-tight">{f}</span>
                     </div>
                  ))}
               </div>
            </section>

            <div className="flex flex-col md:flex-row gap-4 pt-4">
               <a href={selectedCollege.website || `https://www.google.com/search?q=${encodeURIComponent(selectedCollege.name)}`} target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center gap-3 py-5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all shadow-xl shadow-indigo-900/20 active:scale-95">
                  Official Portal <ExternalLink size={16} />
               </a>
               <a href={`https://www.google.com/maps/search/${encodeURIComponent(selectedCollege.name + " " + selectedCollege.location)}`} target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center gap-3 py-5 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all border border-white/10 active:scale-95">
                  Live Campus Map <MapPin size={16} />
               </a>
            </div>

               {selectedCollege.branches && (
               <section>
                  <h4 className="text-[10px] font-black text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                     <GraduationCap size={14} className="text-indigo-600" /> Available Branches
                  </h4>
                  <div className="flex flex-wrap gap-2">
                     {selectedCollege.branches.map((b, i) => (
                        <span key={i} className="px-3 py-2 bg-indigo-50 text-indigo-600 rounded-lg text-[9px] font-black uppercase tracking-widest border border-indigo-100">
                           {b}
                        </span>
                     ))}
                  </div>
               </section>
               )}

               <div className="pt-4">
                  <a href={selectedCollege.website || "#"} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-3 py-5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all shadow-xl shadow-indigo-900/20 active:scale-95">
                     Visit Official Website <ExternalLink size={16} />
                  </a>
            </div>
          </div>
        </div>
      )}
      
      {/* ── Educational SEO Content ── */}
      <div className="bg-white md:bg-black/35 p-8 md:p-12 rounded-[2.5rem] border border-slate-200/50 md:border-white/15 mt-12 mx-auto max-w-4xl prose prose-slate md:prose-invert max-w-none shadow-sm mb-12 text-left">
        <h2 className="text-2xl font-black text-slate-900 md:text-white uppercase tracking-tighter mb-4">Ultimate UGEAC College Predictor Tool for BCECEB Counselling</h2>
        <p>
          The <strong>UGEAC College Predictor</strong> is an advanced, data-driven tool designed specifically for Bihar Engineering aspirants. It utilizes official UGEAC cutoff data from previous counseling years (2024, 2025) released by BCECEB to estimate your chances of admission into all 38+ Government Engineering Colleges (GECs) in Bihar, based entirely on your JEE Main AIR (All India Rank).
        </p>

        <h3 className="text-xl font-bold mt-8 mb-4">How to Use the UGEAC Rank Predictor?</h3>
        <ul>
          <li><strong>Step 1:</strong> Enter your JEE Main CRL (Common Rank List) Rank accurately. Do not enter your JEE Category rank here.</li>
          <li><strong>Step 2:</strong> Select your Reservation Category (UR, BC, EBC, SC, ST, EWS, RCG, DQ) exactly as per your official Bihar Domicile certificate.</li>
          <li><strong>Step 3:</strong> Select your Gender. <em>Note: Female candidates in Bihar receive a 33% horizontal reservation under the RCG (Reserve Category Girls) quota, giving them a significant advantage during UGEAC counseling.</em></li>
          <li><strong>Step 4:</strong> Click "Calculate Results". Our proprietary algorithm will convert your JEE Main AIR into an estimated UGEAC State Rank and UGEAC Category Rank to predict your college chances.</li>
        </ul>

        <h3 className="text-xl font-bold mt-8 mb-4">Accuracy of Our UGEAC Predictions</h3>
        <p>
          While our predictor uses highly accurate mathematical interpolation based on the historical UGEAC rank vs. JEE Main rank distribution curves, please note that the exact closing ranks fluctuate every year depending on the total number of UGEAC registrations and the overall difficulty of JEE Mains. We strictly categorize your admission chances into <strong>High, Medium, and Low</strong> to give you a realistic expectation during your choice-filling process.
        </p>
        
        <h3 className="text-xl font-bold mt-8 mb-4">Frequently Asked Questions (FAQs)</h3>
        <p><strong>Q: What is UGEAC?</strong><br/>
        A: UGEAC stands for Undergraduate Engineering Admission Counselling. It is the centralized counseling process conducted annually by the Bihar Combined Entrance Competitive Examination Board (BCECEB) for admission to B.Tech and B.E. courses in Bihar's government and private engineering colleges based on JEE Main scores.</p>
        <p><strong>Q: Is Bihar Domicile necessary for UGEAC Counselling?</strong><br/>
        A: Yes, only candidates who are permanent residents of Bihar or whose parents are government employees posted in Bihar are eligible to claim state quota seats through UGEAC.</p>
        <p><strong>Q: How are choices filled in UGEAC?</strong><br/>
        A: After registration, students must fill their preferred choices of colleges and branches. You can use our "Mock Choice Filling" feature above to simulate this process and download a PDF report of your predicted allotments to help you during the actual BCECEB counseling.</p>
      </div>
    </div>
  );
}

export default UgeacPredictor;


