import React, { useState, useEffect, useRef } from 'react';
import { BookOpen, Search, ChevronDown, ChevronUp, Loader2, Download, Copy, X, MessageSquare, Send, Sparkles, ExternalLink, Check, RefreshCw, Bot } from 'lucide-react';
import { Link, useParams, useNavigate } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import jsPDF from 'jspdf';
import { Capacitor } from '@capacitor/core';
import { Directory, Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
import { db } from '../firebase';
import { collection, onSnapshot } from 'firebase/firestore';
import { BRANCHES, BRANCH_COLORS, getSavedBranch, setSavedBranch } from '../constants/branches';
import BranchShortcutGrid from '../components/BranchShortcutGrid';
import SEO from '../components/SEO';
import useScrollToTop from '../hooks/useScrollToTop';
import defaultSyllabusData from '../data/syllabusData.json';

const CustomDropdown = ({ label, value, options, onChange, enableSearch = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const selectedLabel = options.find(o => o.id === value)?.label || label;
  
  const filteredOptions = enableSearch 
    ? options.filter(o => o.label.toLowerCase().includes(searchTerm.toLowerCase()))
    : options;

  return (
    <div className="relative">
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full bg-white border-2 border-slate-100 p-4 pr-10 rounded-2xl text-[13px] font-bold text-black cursor-pointer flex items-center justify-between"
      >
        <span className="truncate">{selectedLabel}</span>
        <ChevronDown size={16} className={`text-slate-400 flex-shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </div>
      
      {isOpen && (
        <div className="absolute z-50 top-full left-0 right-0 mt-2 bg-white border-2 border-slate-100 rounded-2xl shadow-xl max-h-64 flex flex-col overflow-hidden">
          {enableSearch && (
            <div className="p-3 border-b border-slate-100">
              <input 
                type="text" 
                autoFocus
                placeholder="Search branch..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-bold focus:outline-none focus:border-indigo-500"
              />
            </div>
          )}
          <div className="overflow-y-auto">
            {filteredOptions.length > 0 ? filteredOptions.map(opt => (
              <div
                key={opt.id}
                className={`p-3 text-[13px] font-bold cursor-pointer hover:bg-indigo-50 transition-colors ${value === opt.id ? 'bg-indigo-50 text-indigo-600' : 'text-black'}`}
                onClick={() => {
                  onChange(opt.id);
                  setIsOpen(false);
                  setSearchTerm('');
                }}
              >
                {opt.label}
              </div>
            )) : (
              <div className="p-4 text-xs font-bold text-slate-400 text-center">No results found</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

// ─── Smart Syllabus Text Cleaner & Topic Splitter ─────────────────────────────
function cleanOcrGlitch(text) {
  if (!text) return text;
  return text
    .replace(/\bra\s+diations\b/gi, 'radiations')
    .replace(/\badditi\s+on\b/gi, 'addition')
    .replace(/\bpro\s+cess\b/gi, 'process')
    .replace(/\bBas\s+ic\b/gi, 'Basic')
    .replace(/\bInderminate\b/gi, 'Indeterminate')
    .replace(/\boplanar\b/gi, 'Coplanar')
    .replace(/\bMo\s+ment\b/gi, 'Moment')
    .replace(/\bRevie\s+w\b/gi, 'Review')
    .replace(/\bKin\s+etics\b/gi, 'Kinetics')
    .replace(/\bT\s+aylor\b/gi, 'Taylor')
    .replace(/\bTr\s+ansformation\b/gi, 'Transformation')
    .replace(/one\?s and two\?s/gi, "1's and 2's")
    .replace(/one['’]?s and two['’]?s/gi, "1's and 2's")
    .replace(/Don\?t/gi, "Don't")
    .replace(/D\?Alembert/gi, "D'Alembert")
    .replace(/Masters\?/gi, "Master's")
    .replace(/\bK\?map\b/gi, 'K-map')
    .replace(/\blCs\b/g, 'ICs')
    .replace(/Relevant Units\s*\/?\s*Body of Knowledge\s*\(BoK\)/gi, '')
    .replace(/𝑅𝑛/g, 'Rn')
    .replace(/^[)\s]*hrs\)?\s*[:\-]?\s*/gi, '')
    .replace(/\(?\b\d+\s*(?:hrs?|hours?)\b\)?/gi, '')
    .replace(/[:\-]?[ \t]+\d+[ \t]*(?:hrs?|hours?)\b/gi, '').replace(/^[ \t]*\d+[ \t]*(?:hrs?|hours?)\b[ \t]*/gmi, '')
    .replace(/[ \t]+/g, ' ');
}

function cleanSyllabusText(rawText) {
  if (!rawText) return rawText;
  let text = cleanOcrGlitch(rawText);

  // Fix line breaks splitting words across lines
  text = text.replace(/(\b[a-zA-Z]+)-\s*\n\s*([a-zA-Z]+\b)/g, '$1$2');

  const prefixes = ['co', 'non', 'pre', 'self', 'over', 'sub', 'inter', 'intra', 'multi', 'micro', 'macro', 'semi', 'anti'];
  prefixes.forEach(p => {
    const re = new RegExp(`\b${p}\s+([a-z]{3,})\b`, 'gi');
    text = text.replace(re, `${p}$1`);
  });

  const lines = text.split('\n');
  const result = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // Preserve empty lines & headers
    if (!trimmed || trimmed.startsWith('#')) {
      // Normalise Unit Headers
      if (trimmed.startsWith('#')) {
        const cleaned = trimmed.replace(/^#+\s*/, '').trim();
        const unitMatch = cleaned.match(/^UNIT\s+(\d+\.?\d*)\s*[-–:.]?\s*(.+)$/i);
        if (unitMatch) {
          result.push(`### Unit ${unitMatch[1]}: ${unitMatch[2].trim()}`);
          continue;
        }
        const modMatch = cleaned.match(/^Module\s+(\d+\.?\d*)\s*[-–:.]?\s*(.+)$/i);
        if (modMatch) {
          result.push(`### Module ${modMatch[1]}: ${modMatch[2].trim()}`);
          continue;
        }
      }
      result.push(line);
      continue;
    }

    result.push(line);
  }
  return result.join('\n');
}

function cleanTitleStr(s) {
  if (!s) return '';
  let res = s.replace(/[^\x20-\x7E]/g, '');
  res = res.replace(/["'”]/g, '');
  const firstAlpha = res.search(/[A-Za-z0-9]/);
  if (firstAlpha !== -1) res = res.substring(firstAlpha);
  return res.trim();
}

function splitIntoTopics(text, isNewSyllabus = false) {
  if (!text || text.length < 4) return [];

  let t = cleanOcrGlitch(text.trim());
  t = t.replace(/\.\s*$/, '');

  // Protect technical terms like 0/1 Knapsack
  t = t.replace(/\b0\/1\s*Knapsack\b/gi, '__ZERO_ONE_KNAPSACK__');
  t = t.replace(/\b0-1\s*Knapsack\b/gi, '__ZERO_ONE_KNAPSACK__');

  const abbrevs = [
    'e.g.', 'i.e.', 'etc.', 'vs.', 'viz.', 'approx.', 'Fig.', 'IC #', 'IC#', 
    'Nos.', 'Vol.', 'p.f.', 'R.M.S.', 'r.m.s.', 'd.c.', 'a.c.', 'D.C.', 'A.C.',
    'St.', 'Dr.', 'Prof.', 'Lt.'
  ];
  abbrevs.forEach((abb, idx) => {
    t = t.split(abb).join(`__ABB${idx}__`);
    t = t.split(abb.toUpperCase()).join(`__ABB${idx}__`);
  });

  // Balance unclosed parenthesis before embedded section numbers
  t = t.replace(/\(([^)]*?)(?=\s+\d+\.\d+\b)/g, '($1)');

  // 1. Insert delimiters before embedded section numbers:
  t = t.replace(/(?<=\S)\s+(\d+\.\d+(?:\.\d+)?)\b/g, '; $1');
  
  // 2. Insert delimiters before embedded Roman/letter lists or LE markers:
  t = t.replace(/(?<=\S)\s+(\([ivxlcdm]+\)|\([a-z]\))\s*/gi, '; $1 ');
  t = t.replace(/(?<=\S)\s+(LE[-–\s]*\d+)\b/gi, '; $1');

  // If the unit uses numbered topics (e.g. "1.1 ...", "1.2 ..."), keep each numbered topic whole
  if (/(?:^|\s)\d+\.\d+\s+/m.test(t)) {
    const withNewlines = t.replace(/(?<=\S)\s+(\d+\.\d+\s+)/g, '\n$1');
    return withNewlines.split('\n').map(s => {
      let r = s.trim();
      abbrevs.forEach((abb, idx) => { r = r.split(`__ABB${idx}__`).join(abb); });
      r = r.split('__ZERO_ONE_KNAPSACK__').join('0/1 Knapsack');
      r = r.replace(/^\d+\.\d+(?:\.\d+)?\s+/, '').trim();
      return r.length >= 2 ? r.charAt(0).toUpperCase() + r.slice(1) : r;
    }).filter(s => s.length >= 2);
  }

  const rawParts = [];
  let depth = 0;
  let current = '';

  for (let i = 0; i < t.length; i++) {
    const ch = t[i];
    if (ch === '(' || ch === '[') depth++;
    if (ch === ')' || ch === ']') {
      if (depth > 0) depth--;
    }

    // Primary delimiters: comma (outside numbers/parens), semicolon, period followed by whitespace/newline, or newline
    const prevCh = i > 0 ? t[i - 1] : '';
    const nextCh = i < t.length - 1 ? t[i + 1] : '';
    const isCommaDelim = ch === ',' && !(/\d/.test(prevCh) && /\d/.test(nextCh));
    const isPeriodDelim = ch === '.' && (i === t.length - 1 || t[i + 1] === ' ' || t[i + 1] === '\n');
    const isSemicolonDelim = ch === ';';
    const isNewlineDelim = ch === '\n';

    if (depth === 0 && (isCommaDelim || isPeriodDelim || isSemicolonDelim || isNewlineDelim)) {
      if (current.trim().length >= 2) rawParts.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.trim().length >= 2) rawParts.push(current.trim());

  // Restore abbreviations and protected tokens
  const restored = rawParts.map(p => {
    let r = p;
    abbrevs.forEach((abb, idx) => {
      r = r.split(`__ABB${idx}__`).join(abb);
    });
    r = r.split('__ZERO_ONE_KNAPSACK__').join('0/1 Knapsack');
    return r;
  });

  const subSplit = restored;

  // Final cleanup of topic strings
  const finalTopics = [];
  for (let p of subSplit) {
    p = p.trim();
    p = p.replace(/^[:\-–\u2014,\.\s]+/, '');
    p = p.replace(/[:\-–\u2014,\.\s]+$/, '');
    
    // Discard pure hours like "(4 Hours)" or "6 hrs" or pure punctuation
    if (/^\(?\d+\s*(?:hrs?|hours?)\)?$/i.test(p)) continue;
    if (/^[^a-zA-Z0-9]+$/.test(p)) continue;

    // Strip trailing publisher / ISBN / edition dumps
    p = p.replace(/\s*(?:ISBN[:\s\-\dXx]+|CRC Press|Pearson|McGraw|Wiley|Khanna Book|Indra Publishing|Oxford University|Dhanpat Rai|S\.?\s*Chand|University Science Press).*$/i, '');
    p = p.replace(/[:\-]?\s*\(?\b\d+\s*(?:hrs?|hours?)\b\)?[:\-\.]?/gi, '').trim();

    const isKnapsack = /^0\/1\s*Knapsack/i.test(p);
    if (!isKnapsack) {
      // Strip ALL leading numbering variations:
      p = p.replace(/^(?:LE[-–\s]*\d+\.?|L[-–\s]*\d+\.?|\d+\.\d+(?:\.\d+)?|\d+\.|\([a-z0-9]+\)|[a-z0-9]\))\s*[:\-–-]?\s*/i, '');
      // Strip standalone leading numbers (e.g. "1 ", "4 ") but NOT technical numbers ("32-bit", "3D", "0/1", etc.)
      if (!/^(?:2D|3D|0\/1|8085|8086|32-bit|64-bit|4-stroke|2-stroke|2-port|4-bit|8-bit|16-bit|3-phase|1-phase|2-phase)\b/i.test(p)) {
        p = p.replace(/^\d+\s+[:\-–-]?\s*/, '');
      }
    }
    
    // Strip leading conjunctions
    p = p.replace(/^(?:and|or|as well as)\s+/i, '');
    p = p.replace(/^[:\-–\u2014,\.\s]+/, '');
    p = p.replace(/[:\-–\u2014,\.\s]+$/, '');
    p = p.trim();

    if (p.length >= 2) {
      p = p.charAt(0).toUpperCase() + p.slice(1);
      finalTopics.push(p);
    }
  }

  return finalTopics;
}

function getSubjectCredit(courseCode, title) {
  if (!title) return '3';
  if (/SPORTS|YOGA|NCC|NSS|SWACHH|SWATCH|INDIAN KNOWLEDGE|ENVIRONMENTAL/i.test(title)) return '0';
  if (/LAB/i.test(title) || /P$/i.test(courseCode || '')) {
    if (/graphics|design/i.test(title)) return '1.5';
    if (/workshop/i.test(title)) return '1.5';
    if (/programming|java|python|web|data structure|os/i.test(title)) return '2';
    return '1';
  }
  if (/math|mechanics/i.test(title)) return '4';
  if (/physics|chemistry/i.test(title)) return '3';
  if (/english/i.test(title)) return '2';
  if (/workshop/i.test(title)) return '2';
  return '3';
}

function parseSyllabusIntoSubjects(rawText, isNewSyllabus = false) {
  if (!rawText) return [];
  const cleaned = cleanSyllabusText(rawText);
  const subjectBlocks = cleaned.split(/\n(?=##\s+)/);
  const subjects = [];

  for (const block of subjectBlocks) {
    const lines = block.split('\n');
    let subject = null;
    let currentUnit = null;
    let parsingReferences = false;

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const trimmed = line.trim();
      if (!trimmed) continue;

      if (/^##\s+/.test(trimmed)) {
        let title = trimmed.replace(/^##\s*/, '').replace(/^[📘#\s*]+/, '').replace(/"/g, '').trim();
        subject = { title, courseCode: '', units: [] };
        subjects.push(subject);
        continue;
      }

      if (!subject) continue;

      if (/^\*\*Course Code:\*\*/i.test(trimmed)) {
        subject.courseCode = trimmed.replace(/^\*\*Course Code:\*\*\s*/i, '').trim();
        continue;
      }
      if (/^Course Code\s*:/i.test(trimmed)) {
        subject.courseCode = trimmed.replace(/^Course Code\s*:\s*/i, '').trim();
        continue;
      }

      // Check for Unit header or Practical Experiments / Guidelines
      const isExplicitUnit = /^#{3,4}\s*(?:📌)?\s*Unit[-–\s_\u2014]*\d/i.test(trimmed) || 
                             /^UNIT\s+\d/i.test(trimmed) || 
                             /^Module\s+(?:\d|[IVX]+)/i.test(trimmed) || 
                             /^#{3,4}\s*Module\s+(?:\d|[IVX]+)/i.test(trimmed) ||
                             /^\*\*(?:Unit|Module)\s+\d+[:.]?/i.test(trimmed) ||
                             /^#{3,4}\s*(?:📌)?\s*(?:Practical Experiments|PRACTICAL EXPERIMENTS|List of Experiments|List of programs|Lab Experiments|Internship Guidelines|Project Guidelines|Guidelines)/i.test(trimmed);

      if (isExplicitUnit) {
        parsingReferences = false;
        let title = trimmed
          .replace(/^#+\s*(?:📌)?\s*/, '')
          .replace(/^\*\*/, '')
          .replace(/\*\*$/, '')
          .replace(/^UNIT\s+/i, 'Unit ')
          .replace(/^Module\s+/i, 'Module ')
          .trim();

        title = title.replace(/[:\-]?\s*\d+\s*(?:hrs?|hours?)\s*$/i, '');
        currentUnit = { title, topics: [] };
        subject.units.push(currentUnit);
        continue;
      }

      // Topics inside a unit
      if (currentUnit) {
        if (/^(test|text\s*book|reference|credit|l\s*t\s*p|course outcome|suggested reading|books recommended)/i.test(trimmed)) {
          parsingReferences = true;
          continue;
        }
        if (trimmed.toLowerCase().includes('references & textbooks')) {
          parsingReferences = true;
          continue;
        }
        if (parsingReferences) continue;

        if (/^####/.test(trimmed)) {
          const text = trimmed.replace(/^#+\s*/, '').trim();
          currentUnit.topics.push({ text, isHeading: false });
          continue;
        }

        if (/^[-*•]\s+/.test(trimmed)) {
          const text = trimmed.replace(/^[-*•]\s+/, '').replace(/\*\*/g, '').trim();
          if (text.length > 3) {
            currentUnit.topics.push({ text, isHeading: false });
          }
          continue;
        }

        if (/^\d+\s*\\?\.(?!\d)\s*(.+?)/.test(trimmed)) {
          const text = trimmed.replace(/^\d+\s*\\?\.(?!\d)\s*/, '').replace(/\*\*/g, '').trim();
          if (text.length > 3) {
            currentUnit.topics.push({ text, isHeading: false });
          }
          continue;
        }

        if (trimmed.length > 8 && !/^\d+\s+\d+\s+\d+/.test(trimmed)) {
          const text = trimmed.replace(/\*\*/g, '').trim();
          currentUnit.topics.push({ text, isHeading: false });
        }
      }
    }

    // Fallback if no units parsed
    if (subject && subject.units.length === 0) {
      const defaultUnit = { title: 'Core Syllabus Topics', topics: [] };
      for (const line of lines) {
        const tr = line.trim();
        if (tr.startsWith('##') || /^(course code|\*\*course code|credits|\*\*credits|l\s*t\s*p|references|textbook)/i.test(tr)) continue;
        if (/^####\s*(.+?)/.test(tr)) {
          defaultUnit.topics.push({ text: tr.replace(/^#+\s*/, '').trim(), isHeading: false });
        } else if (tr.length > 10 && !/^\d+\s+\d+\s+\d+/.test(tr)) {
          defaultUnit.topics.push({ text: tr.replace(/\*\*/g, '').trim(), isHeading: false });
        }
      }
      if (defaultUnit.topics.length > 0) {
        subject.units.push(defaultUnit);
      }
    }
  }

  // Topic splitting + bare unit-name fallback pass
  for (const subject of subjects) {
    if (subject.title) subject.title = cleanTitleStr(subject.title);
    for (const unit of subject.units) {
      const newTopics = [];
      for (const topic of unit.topics) {
        if (topic.isHeading) {
          newTopics.push(topic);
        } else {
          const splits = splitIntoTopics(topic.text, isNewSyllabus);
          for (const sp of splits) {
            newTopics.push({ text: sp, isHeading: false });
          }
        }
      }
      unit.topics = newTopics;

      // Fallback: if unit.title is still bare ("Unit - 2" / "Unit-2.0"), derive name from first topic
      if (/^(?:Unit|Module)\s*[-–\u2014]?\s*\d+(?:\.\d+)?\.?$/i.test(unit.title.trim()) && unit.topics.length > 0) {
        const firstText = unit.topics.find(t => !t.isHeading && !/^\d+\s*(?:hrs?|hours?)$/i.test(t.text.trim()))?.text || '';
        const cleanedFirst = firstText.replace(/^\(?\d+\s*(?:hrs?|hours?)\)?[:\-–\s]*/i, '').trim();
        if (cleanedFirst) {
          const colonIdx = cleanedFirst.search(/[:-]/);
          const candidate = (colonIdx > 2 && colonIdx <= 65)
            ? cleanedFirst.slice(0, colonIdx).trim()
            : (cleanedFirst.length <= 55 ? cleanedFirst : cleanedFirst.slice(0, 55).replace(/\s+\S*$/, '').trim());
          if (candidate.length >= 3) {
            unit.title = `${unit.title.replace(/\.$/, '')}: ${candidate}`;
          }
        }
      }
    }
  }

  // Filter empty subjects/units and sort theory before labs
  return subjects
    .filter(s => s.units.length > 0)
    .sort((a, b) => {
      const aIsLab = /LAB|PRACTICAL|WORKSHOP|INTERNSHIP|SEMINAR|\bPROJECT\b(?!\s+MANAGEMENT)/i.test(a.title) || /P$/i.test(a.courseCode);
      const bIsLab = /LAB|PRACTICAL|WORKSHOP|INTERNSHIP|SEMINAR|\bPROJECT\b(?!\s+MANAGEMENT)/i.test(b.title) || /P$/i.test(b.courseCode);
      if (aIsLab && !bIsLab) return 1;
      if (!aIsLab && bIsLab) return -1;
      return 0;
    });
}

// ─── AI Study Mentor Modal Component ─────────────────────────────────────────────
function AiPromptModal({ topicText, subjectName, unitName, onClose }) {
  const [copied, setCopied] = React.useState(false);

  const promptText = `Explain this in detail: ${topicText} from chapter '${unitName}' in subject '${subjectName}' (BEU B.Tech Syllabus)`;

  const handleCopy = () => {
    navigator.clipboard.writeText(promptText);
    setCopied(true);
    import('react-hot-toast').then(m => m.toast.success("Prompt copied to clipboard!"));
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOpenAi = (platform) => {
    handleCopy();
    if (Capacitor.isNativePlatform()) {
      window.open(platform.url, '_system');
    } else {
      window.open(platform.url, '_blank');
    }
  };

  const aiPlatforms = [
    {
      name: 'ChatGPT',
      url: `https://chatgpt.com/?q=${encodeURIComponent(promptText)}`,
      icon: '🤖',
      desc: 'OpenAI ChatGPT',
      bg: 'bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border-emerald-200'
    },
    {
      name: 'Perplexity',
      url: `https://www.perplexity.ai/search?q=${encodeURIComponent(promptText)}`,
      icon: '🔍',
      desc: 'Web Search AI',
      bg: 'bg-teal-50 hover:bg-teal-100 text-teal-900 border-teal-200'
    },
    {
      name: 'DeepSeek',
      url: `https://chat.deepseek.com/`,
      icon: '🐋',
      desc: 'DeepSeek AI',
      bg: 'bg-blue-50 hover:bg-blue-100 text-blue-900 border-blue-200'
    },
    {
      name: 'Copilot',
      url: `https://copilot.microsoft.com/`,
      icon: '🚀',
      desc: 'MS Copilot',
      bg: 'bg-cyan-50 hover:bg-cyan-100 text-cyan-900 border-cyan-200'
    },
    {
      name: 'Claude',
      url: `https://claude.ai/new`,
      icon: '🧠',
      desc: 'Anthropic Claude',
      bg: 'bg-amber-50 hover:bg-amber-100 text-amber-900 border-amber-200'
    },
    {
      name: 'Gemini',
      url: `https://gemini.google.com/app`,
      icon: '✨',
      desc: 'Google Gemini',
      bg: 'bg-indigo-50 hover:bg-indigo-100 text-indigo-900 border-indigo-200'
    },
    {
      name: 'Grok AI',
      url: `https://grok.com/`,
      icon: '⚡',
      desc: 'xAI Grok',
      bg: 'bg-slate-100 hover:bg-slate-200 text-slate-900 border-slate-300'
    },
    {
      name: 'Poe AI',
      url: `https://poe.com/`,
      icon: 'AI',
      desc: 'Poe Multi-AI',
      bg: 'bg-slate-100 hover:bg-slate-200 text-slate-900 border-slate-300'
    }
  ];

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-150" onClick={onClose}>
      <div 
        className="w-full max-w-lg bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-150 border border-slate-100"
        onClick={e => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="p-4 sm:p-5 bg-slate-900 text-white flex items-center justify-between relative">
          <div className="flex items-center gap-2.5 min-w-0 pr-6">
            <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center flex-shrink-0">
              <Sparkles size={18} className="text-white" />
            </div>
            <div className="min-w-0">
              <h3 className="text-sm font-black uppercase tracking-wider text-white">Ask AI Assistant</h3>
              <p className="text-[11px] text-indigo-100 font-semibold truncate mt-0.5">{topicText}</p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            className="p-1.5 bg-white/10 hover:bg-white/20 text-white rounded-full transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Modal Content */}
        <div className="p-4 sm:p-5 space-y-4 bg-slate-50/50">
          {/* Prompt Preview Box */}
          <div className="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-xs">
            <div className="flex items-center justify-between mb-1">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Selected Topic Prompt</p>
              <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full">Auto-Copied on Click</span>
            </div>
            <p className="text-xs font-semibold text-slate-700 leading-relaxed italic line-clamp-2">
              "{promptText}"
            </p>
            <button
              onClick={handleCopy}
              className="mt-2.5 w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1.5 transition-colors"
            >
              {copied ? <Check size={13} className="text-emerald-600" /> : <Copy size={13} />}
              {copied ? 'Prompt Copied!' : 'Copy Prompt Text'}
            </button>
          </div>

          <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider text-center">
            Open in Installed App or Browser:
          </p>

          {/* AI Engines List */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {aiPlatforms.map((platform) => (
              <button
                key={platform.name}
                onClick={() => handleOpenAi(platform)}
                className={`p-2.5 rounded-2xl border flex flex-col items-center justify-center text-center transition-all active:scale-[0.96] shadow-2xs ${platform.bg}`}
              >
                <span className="text-2xl mb-1">{platform.icon}</span>
                <p className="text-xs font-black uppercase tracking-wide leading-tight truncate w-full">{platform.name}</p>
                <p className="text-[9px] font-medium opacity-75 truncate w-full mt-0.5">{platform.desc}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Single Topic Row Component ───────────────────────────────────────────────
function TopicRow({ topic, doneKey, subjectName, unitName, branchName, semName, onToggle, onAskAi }) {
  const [done, setDone] = React.useState(() => {
    try { return JSON.parse(localStorage.getItem(doneKey) || 'false'); } catch { return false; }
  });

  const toggleDone = () => {
    const next = !done;
    setDone(next);
    localStorage.setItem(doneKey, JSON.stringify(next));
    if (onToggle) onToggle();
  };

  if (topic.isHeading) {
    return (
      <div className="px-4 pt-4 pb-1">
        <p className="text-[10px] font-black text-indigo-500 uppercase tracking-[0.2em]">{topic.text}</p>
      </div>
    );
  }

  const ytQuery = encodeURIComponent(`${topic.text} ${subjectName} BEU B.Tech in Hindi`);

  return (
    <div className={`flex flex-col px-4 py-3.5 border-b border-slate-100 group transition-all ${done ? 'bg-emerald-50/50' : 'hover:bg-slate-50'}`}>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <button 
            onClick={toggleDone} 
            className={`mt-0.5 flex-shrink-0 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${done ? 'bg-emerald-500 border-emerald-500' : 'border-slate-300 hover:border-emerald-400'}`}
          >
            {done && <svg viewBox="0 0 12 12" width="10" height="10" fill="none" stroke="white" strokeWidth="2"><polyline points="1,6 4,9 11,3"/></svg>}
          </button>
          <p className={`text-[13px] md:text-sm font-semibold leading-relaxed ${done ? 'line-through text-slate-400' : 'text-slate-800'}`}>
            {topic.text}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-1.5 pl-8 md:pl-0 flex-shrink-0 opacity-90 md:opacity-60 md:group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onAskAi && onAskAi(topic.text, unitName)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 md:px-2 md:py-1 bg-indigo-50 hover:bg-indigo-600 text-indigo-600 hover:text-white rounded-xl md:rounded-lg text-[10px] md:text-[9px] font-black uppercase tracking-wide transition-all active:scale-95 shadow-sm"
          >
            <Sparkles size={11} />
            Ask AI
          </button>
          <a
            href={`https://www.youtube.com/results?search_query=${ytQuery}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-2.5 py-1.5 md:px-2 md:py-1 bg-red-50 hover:bg-red-600 text-red-600 hover:text-white rounded-xl md:rounded-lg text-[10px] md:text-[9px] font-black uppercase tracking-wide transition-all active:scale-95 shadow-sm"
          >
            <svg viewBox="0 0 24 24" width="11" height="11" fill="currentColor"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
            YouTube
          </a>
          <button
            onClick={toggleDone}
            className={`px-2.5 py-1.5 md:px-2 md:py-1 rounded-xl md:rounded-lg text-[10px] md:text-[9px] font-black uppercase tracking-wide transition-all active:scale-95 shadow-sm ${done ? 'bg-emerald-500 text-white' : 'bg-slate-100 hover:bg-emerald-500 text-slate-500 hover:text-white'}`}
          >
            {done ? '✓ Done' : 'Mark Done'}
          </button>
        </div>
      </div>
    </div>
  );
}

function UnitAccordion({ unit, unitIndex, subjectName, semBranchKey, branchName, semName, onToggle, onAskAi }) {
  const [open, setOpen] = React.useState(unitIndex === 0);
  const [tick, setTick] = React.useState(0);

  const topicKeys = unit.topics.map((t, ti) =>
    `syllabus_done_${semBranchKey}_u${unitIndex}_t${ti}`
  );

  const doneCount = React.useMemo(() => topicKeys.filter(k => {
    try { return JSON.parse(localStorage.getItem(k) || 'false'); } catch { return false; }
  }).length, [tick, topicKeys.join(',')]);

  const totalTopics = unit.topics.filter(t => !t.isHeading).length;
  const progress = totalTopics > 0 ? Math.round((doneCount / totalTopics) * 100) : 0;

  const handleToggle = () => { setTick(t => t + 1); if (onToggle) onToggle(); };

  return (
    <div className={`border border-slate-200 rounded-2xl overflow-hidden mb-3 transition-all ${open ? 'shadow-md' : ''}`}>
      <button
        onClick={() => setOpen(o => !o)}
        className="w-full flex items-center justify-between px-5 py-4 bg-white hover:bg-slate-50 transition-all"
      >
        <div className="flex items-center gap-3 text-left">
          <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black ${progress === 100 ? 'bg-emerald-100 text-emerald-600' : 'bg-indigo-50 text-indigo-600'}`}>
            {progress === 100 ? '✓' : `U${unitIndex + 1}`}
          </div>
          <div>
            <p className="text-sm font-black text-slate-800 uppercase tracking-tight leading-snug">{unit.title}</p>
            <p className="text-[9px] text-slate-400 font-bold mt-0.5">{totalTopics} topics · {progress}% done</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <div className="w-14 md:w-24 h-1.5 bg-slate-100 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${progress === 100 ? 'bg-emerald-500' : progress >= 50 ? 'bg-indigo-500' : progress > 0 ? 'bg-amber-400' : 'bg-slate-200'}`}
                style={{ width: `${progress}%` }}
              ></div>
            </div>
            <span className={`text-[10px] font-black min-w-[30px] text-right ${progress === 100 ? 'text-emerald-500' : progress > 0 ? 'text-indigo-500' : 'text-slate-400'}`}>{progress}%</span>
          </div>
          {open ? <ChevronUp size={16} className="text-slate-400" /> : <ChevronDown size={16} className="text-slate-400" />}
        </div>
      </button>

      {open && (
        <div className="border-t border-slate-100 bg-white">
          {unit.topics.map((topic, ti) => (
            <TopicRow
              key={ti}
              topic={topic}
              doneKey={topicKeys[ti]}
              subjectName={subjectName}
              unitName={unit.title}
              branchName={branchName}
              semName={semName}
              onToggle={handleToggle}
              onAskAi={onAskAi}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Main Component ────────────────────────────────────────────────────────────
export default function BeuSyllabus() {
  const { branchId, semesterId } = useParams();
  const navigate = useNavigate();
  const syllabusContentRef = useRef(null);
  const subjectDetailRef = useRef(null);

  // Auto-detect semester from URL branchId
  const newBranchIds = [
    'cse_new','cse_ai','cse_cs','cse_ds','cse_aiml','cse_iot','cse_iot_cs','cse_networks',
    'it','3d_animation','math_computing','ee_new','eee_new','ece_new','ece_adv','ece_vlsi',
    'eie','mech_new','mech_smart','robotics','civil_new','civil_ca','petrochemical',
    'chem_leather','chem_plastic','waste_management','aeronautical','biomedical'
  ];
  const detectedSem = '';

  const [syllabusData, setSyllabusData] = useState(() => {
    try {
      const cached = localStorage.getItem('beu_syllabus_cache_v9');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    return defaultSyllabusData;
  });
  const [loading, setLoading] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [selectedSem, setSelectedSem] = useState(semesterId ? semesterId.toLowerCase() : detectedSem);
  const [selectedBranch, setSelectedBranch] = useState(branchId ? branchId.toLowerCase() : '');
  const [selectedSubjectIndex, setSelectedSubjectIndex] = useState(null);
  const [progressTicker, setProgressTicker] = useState(0);
  const [aiTopicData, setAiTopicData] = useState(null);

  useEffect(() => {
    setSelectedBranch(branchId ? branchId.toLowerCase() : '');
    setSelectedSem(semesterId ? semesterId.toLowerCase() : '');
    setSelectedSubjectIndex(null);
  }, [branchId, semesterId]);

  useEffect(() => {
    // Clear legacy caches to ensure latest clean data
    try {
      ['beu_syllabus_cache', 'beu_syllabus_cache_v1', 'beu_syllabus_cache_v2', 'beu_syllabus_cache_v3', 'beu_syllabus_cache_v4', 'beu_syllabus_cache_v5', 'beu_syllabus_cache_v6', 'beu_syllabus_cache_v7', 'beu_syllabus_cache_v8'].forEach(k => {
        localStorage.removeItem(k);
      });
    } catch (e) {}

    const baseUrl = Capacitor.isNativePlatform() ? 'https://apnacollegebihar.online' : '';
    fetch(`${baseUrl}/syllabus.json?v=` + new Date().getTime())
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          setSyllabusData(data);
          try { localStorage.setItem('beu_syllabus_cache_v9', JSON.stringify(data)); } catch (e) {}
        }
      })
      .catch(() => {
        // defaultSyllabusData already in place
      });

    // Syllabus data is served from bundled syllabusData.json + /syllabus.json with localStorage cache (0 Firestore reads)
  }, []);

  useScrollToTop([selectedSubjectIndex, selectedSem, selectedBranch]);

  const semesters = [
    { id: 'sem1', label: '1st Semester' },
    { id: 'sem2', label: '2nd Semester' },
    { id: 'sem3', label: '3rd Semester' },
    { id: 'sem4', label: '4th Semester' },
    { id: 'sem5', label: '5th Semester' },
    { id: 'sem6', label: '6th Semester' },
    { id: 'sem7', label: '7th Semester' },
    { id: 'sem8', label: '8th Semester' },
  ];

  const oldBranches = [
    { id: 'cse', label: 'Computer Science (CSE)' },
    { id: 'cse_ai', label: 'CSE (AI & ML / Artificial Intel.)' },
    { id: 'cse_iot_cs', label: 'CSE (IoT & Cyber Security with Blockchain)' },
    { id: 'cse_iot', label: 'CSE (IoT)' },
    { id: 'civil', label: 'Civil Engineering' },
    { id: 'civil_ca', label: 'Civil Engineering (with Computer App)' },
    { id: 'mech', label: 'Mechanical Engineering' },
    { id: 'ee', label: 'Electrical Engineering' },
    { id: 'ece', label: 'Electronics & Comm.' },
    { id: 'eee', label: 'Electrical & Electronics' },
  ];

  const newBranches = [
    // Group A
    { id: 'cse_new', groupId: 'group_a', label: 'Computer Science & Engineering' },
    { id: 'cse_ai', groupId: 'group_a', label: 'Computer Science & Engg (AI)' },
    { id: 'cse_cs', groupId: 'group_a', label: 'Computer Science & Engg (Cyber Security)' },
    { id: 'cse_ds', groupId: 'group_a', label: 'Computer Science & Engg (Data Science)' },
    { id: 'cse_aiml', groupId: 'group_a', label: 'Computer Science & Engg (AI & ML)' },
    { id: 'cse_iot', groupId: 'group_a', label: 'Computer Science & Engg (IoT)' },
    { id: 'cse_iot_cs', groupId: 'group_a', label: 'Computer Science & Engg (IOT & Cyber Security incl. Block Chain)' },
    { id: 'cse_networks', groupId: 'group_a', label: 'Computer Science & Engg (Networks)' },
    { id: 'it', groupId: 'group_a', label: 'Information Technology' },
    { id: '3d_animation', groupId: 'group_a', label: '3-D Animation & Graphics' },
    { id: 'math_computing', groupId: 'group_a', label: 'Mathematics & Computing' },

    // Group B
    { id: 'ee_new', groupId: 'group_b', label: 'Electrical Engineering' },
    { id: 'eee_new', groupId: 'group_b', label: 'Electrical and Electronics Engineering' },
    { id: 'ece_new', groupId: 'group_b', label: 'Electronics and Communication Engineering' },
    { id: 'ece_adv', groupId: 'group_b', label: 'Electronics & Comm. (Advance Communication Tech)' },
    { id: 'ece_vlsi', groupId: 'group_b', label: 'Electronics Engineering (VLSI Design & Tech)' },
    { id: 'eie', groupId: 'group_b', label: 'Electronics and Instrumentation Engineering' },

    // Group C
    { id: 'mech_new', groupId: 'group_c', label: 'Mechanical Engineering' },
    { id: 'mech_smart', groupId: 'group_c', label: 'Mechanical and Smart Manufacturing Engineering' },
    { id: 'robotics', groupId: 'group_c', label: 'Robotics and Automation' },
    { id: 'civil_new', groupId: 'group_c', label: 'Civil Engineering' },
    { id: 'civil_ca', groupId: 'group_c', label: 'Civil Engineering with Computer Applications' },
    { id: 'petrochemical', groupId: 'group_c', label: 'Petrochemical Engineering' },
    { id: 'chem_leather', groupId: 'group_c', label: 'Chemical Engineering (Leather Technology)' },
    { id: 'chem_plastic', groupId: 'group_c', label: 'Chemical Engineering (Plastic & Polymer)' },
    { id: 'waste_management', groupId: 'group_c', label: 'Waste Management' },
    { id: 'aeronautical', groupId: 'group_c', label: 'Aeronautical Engineering' },
    { id: 'biomedical', groupId: 'group_c', label: 'Biomedical & Robotics Engineering' },
  ];

  const branches = selectedSem === 'sem1_new' ? newBranches : oldBranches;

  const SEM1_GROUP_MAP = {
    cse: 'group_a', cse_ai: 'group_a', cse_iot: 'group_a', cse_iot_cs: 'group_a', it: 'group_a',
    ee: 'group_b', eee: 'group_b', ece: 'group_b',
    mech: 'group_c', civil: 'group_c', civil_ca: 'group_c'
  };
  const selectedBranchObj = branches.find(b => b.id === selectedBranch);
  const syllabusBranchQuery = selectedSem === 'sem1_new'
    ? (selectedBranchObj?.groupId || SEM1_GROUP_MAP[selectedBranch] || 'group_a')
    : selectedBranch;

  let currentSyllabus = syllabusData.find(s => s.semester === selectedSem && s.branch === syllabusBranchQuery);
  if (!currentSyllabus && syllabusBranchQuery) {
    if (syllabusBranchQuery.startsWith('cse')) {
      currentSyllabus = syllabusData.find(s => s.semester === selectedSem && s.branch === 'cse');
    } else if (syllabusBranchQuery.startsWith('civil')) {
      currentSyllabus = syllabusData.find(s => s.semester === selectedSem && s.branch === 'civil');
    }
  }
  const isNewSyllabus = selectedSem === 'sem1' || selectedSem === 'sem1_new';
  const subjects = currentSyllabus ? parseSyllabusIntoSubjects(currentSyllabus.content, isNewSyllabus) : [];
  const semBranchKey = `${selectedSem}_${syllabusBranchQuery}`;

  const theorySubjects = [];
  const labSubjects = [];
  subjects.forEach((subj, index) => {
    const isLab = /LAB|PRACTICAL|WORKSHOP|INTERNSHIP|SEMINAR|\bPROJECT\b(?!\s+MANAGEMENT)/i.test(subj.title) || /P$/i.test(subj.courseCode);
    if (isLab) {
      labSubjects.push({ subject: subj, originalIndex: index });
    } else {
      theorySubjects.push({ subject: subj, originalIndex: index });
    }
  });

  // Overall progress calculation
  const allTopicKeys = [];
  const realTopics = [];
  subjects.forEach((subject, si) => {
    subject.units.forEach((unit, ui) => {
      unit.topics.forEach((t, ti) => {
        const key = `syllabus_done_${semBranchKey}_s${si}_u${ui}_t${ti}`;
        if (!t.isHeading) {
          allTopicKeys.push(key);
          realTopics.push(t);
        }
      });
    });
  });

  const doneCount = allTopicKeys.filter(k => { try { return JSON.parse(localStorage.getItem(k) || 'false'); } catch { return false; } }).length;
  const overallProgress = realTopics.length > 0 ? Math.round((doneCount / realTopics.length) * 100) : 0;

  // PDF Download Handler
  const handleDownloadPdf = () => {
    if (!currentSyllabus) return;
    setIsDownloading(true);
    try {
      const doc = new jsPDF('p', 'mm', 'a4');
      const pageWidth = doc.internal.pageSize.getWidth();
      const pageHeight = doc.internal.pageSize.getHeight();
      const margin = 20;
      const maxW = pageWidth - margin * 2;
      let cursorY = margin + 25;
      let pageCount = 1;
      const branchLabel = branches.find(b => b.id === selectedBranch)?.label || selectedBranch.toUpperCase();
      const semLabel = semesters.find(s => s.id === selectedSem)?.label || selectedSem.toUpperCase();

      const addPageDecoration = (pageNum, logoImg) => {
        // Watermark Logo
        doc.saveGraphicsState();
        try { doc.setGState(new doc.GState({ opacity: 0.05 })); } catch(e) { doc.setTextColor(240, 243, 248); }
        if (logoImg) {
          doc.addImage(logoImg, 'PNG', pageWidth / 2 - 40, pageHeight / 2 - 60, 80, 80);
        }
        doc.restoreGraphicsState();

        doc.setFillColor(79, 70, 229); doc.rect(0, 0, pageWidth, 6, 'F');
        
        // Centered Header Text
        if (logoImg) {
          doc.addImage(logoImg, 'PNG', pageWidth / 2 - 50, margin + 1, 10, 10);
        }
        doc.setTextColor(15, 23, 42); doc.setFont('helvetica', 'bold'); doc.setFontSize(16);
        doc.text('APNA COLLEGE BIHAR', pageWidth / 2, margin + 5, { align: 'center' });
        
        doc.setTextColor(79, 70, 229); doc.setFontSize(10); doc.setFont('helvetica', 'bold');
        doc.text('OFFICIAL BEU SYLLABUS', pageWidth / 2, margin + 11, { align: 'center' });
        
        doc.setTextColor(100, 116, 139); doc.setFont('helvetica', 'normal'); doc.setFontSize(9);
        doc.text(`${branchLabel} • ${semLabel}`, pageWidth / 2, margin + 16, { align: 'center' });
        
        doc.setDrawColor(226, 232, 240); doc.setLineWidth(0.5);
        doc.line(margin, margin + 20, pageWidth - margin, margin + 20);
        
        doc.setFontSize(8); doc.setTextColor(148, 163, 184);
        doc.text(`Page ${pageNum}`, pageWidth / 2, pageHeight - 12, { align: 'center' });
        doc.text('https://apnacollegebihar.online', margin, pageHeight - 12);
        doc.text('Apna College Bihar', pageWidth - margin, pageHeight - 12, { align: 'right' });
      };

      const imgEl = new Image();
      imgEl.src = '/logo-acb.png';
      imgEl.onload = () => generateContent(imgEl);
      imgEl.onerror = () => generateContent(null);

      const generateContent = async (logoImg) => {
        addPageDecoration(1, logoImg);
        const checkPageBreak = (h) => {
          if (cursorY + h > pageHeight - margin - 15) {
            doc.addPage(); pageCount++;
            cursorY = margin + 30;
            addPageDecoration(pageCount, logoImg);
          }
        };
        subjects.forEach(subject => {
          const s = doc.splitTextToSize(subject.title, maxW); 
          checkPageBreak(s.length * 6 + 25); cursorY += 6;
          s.forEach(line => { 
            doc.setFont('helvetica', 'bold'); doc.setFontSize(14); doc.setTextColor(67, 56, 202);
            doc.text(line, pageWidth / 2, cursorY, { align: 'center' }); cursorY += 6; 
          });
          doc.setDrawColor(199, 210, 254); doc.setLineWidth(0.5);
          doc.line(margin, cursorY - 3, pageWidth - margin, cursorY - 3); cursorY += 4;
          
          subject.units.forEach((unit, ui) => {
            const ut = doc.splitTextToSize(`Unit ${ui + 1}: ${unit.title}`, maxW); 
            checkPageBreak(ut.length * 5 + 15); cursorY += 4;
            ut.forEach(line => { 
              doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.setTextColor(79, 70, 229);
              doc.text(line, margin, cursorY); cursorY += 5; 
            });
            cursorY += 1;
            
            unit.topics.forEach(topic => {
              if (topic.isHeading) {
                const ht = doc.splitTextToSize(topic.text, maxW); 
                cursorY += 2;
                ht.forEach(line => { 
                  checkPageBreak(6); 
                  doc.setFont('helvetica', 'bold'); doc.setFontSize(10); doc.setTextColor(51, 65, 85);
                  doc.text(line, margin, cursorY); cursorY += 5; 
                });
                cursorY += 1;
              } else {
                const isNumbered = /^\\?\\d+/.test(topic.text);
                const indent = isNumbered ? 2 : 6;
                const tt = doc.splitTextToSize(topic.text, maxW - indent); 
                tt.forEach((line, lineIdx) => { 
                  checkPageBreak(6); 
                  doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.setTextColor(71, 85, 105);
                  if (lineIdx === 0 && !isNumbered) doc.text('•', margin + 2, cursorY); 
                  doc.text(line, margin + indent, cursorY); 
                  cursorY += 5; 
                });
                cursorY += 1;
              }
            });
            cursorY += 4;
          });
          cursorY += 6;
        });
        
        const fileName = `ACB_${selectedBranch.toUpperCase()}_${selectedSem.toUpperCase()}_Syllabus.pdf`;
        if (Capacitor.isNativePlatform()) {
          try {
            const pdfOutput = doc.output('datauristring');
            const base64Data = pdfOutput.split(',')[1];
            const savedFile = await Filesystem.writeFile({
              path: fileName,
              data: base64Data,
              directory: Directory.Documents
            });
            await Share.share({
              title: fileName,
              url: savedFile.uri
            });
          } catch(e) {
            console.error("Native save error:", e);
            import('react-hot-toast').then(m => m.toast.error("Failed to save PDF on device."));
          }
        } else {
          doc.save(fileName);
        }
        setIsDownloading(false);
      };
    } catch (err) {
      console.error("PDF error:", err);
      setIsDownloading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 md:bg-transparent font-['Inter'] pb-24 overflow-x-clip">
      <SEO 
        title={`BEU ${selectedBranch.toUpperCase()} Sem ${selectedSem.replace('sem', '')} Syllabus | Apna College Bihar`}
        description={`Check official Bihar Engineering University (BEU) syllabus for ${selectedBranch.toUpperCase()} Semester ${selectedSem.replace('sem', '')}. Track your syllabus progress online.`}
        keywords={`BEU Syllabus, ${selectedBranch} Syllabus, Semester ${selectedSem.replace('sem', '')} Syllabus, Bihar Engineering Syllabus, B.Tech Syllabus BEU`}
      />
      
      {/* Header */}
      <div className="bg-indigo-600 md:bg-slate-900/95 text-white rounded-2xl md:rounded-[2.5rem] p-4 sm:p-6 md:p-10 shadow-lg relative overflow-hidden border border-indigo-500/30 md:border-white/10">
        <div className="max-w-4xl mx-auto relative z-10 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-11 h-11 md:w-14 md:h-14 bg-white/20 rounded-xl md:rounded-2xl flex items-center justify-center shrink-0">
              <BookOpen size={22} className="text-white" />
            </div>
            <div className="min-w-0">
              <h1 className="text-lg sm:text-2xl md:text-4xl font-[1000] tracking-tight uppercase leading-none">BEU Syllabus</h1>
              <p className="text-indigo-100 text-[10px] md:text-xs font-bold uppercase tracking-wider mt-1 truncate">
                Topic-wise Syllabus · YouTube · Progress
              </p>
            </div>
          </div>
          <Link to="/hub?standalone=true" className="shrink-0 text-[10px] font-black uppercase tracking-wider bg-white/20 px-3 py-2 rounded-xl hover:bg-white/30 transition-all">
            ← Hub
          </Link>
        </div>
      </div>

      <div className={`max-w-4xl mx-auto mt-3 md:mt-5 relative z-20 ${selectedBranch && !selectedSem ? 'min-h-[62vh] flex flex-col justify-center' : ''}`}>

        {/* Step-by-Step Shortcut Flow: Branch -> 8 Semesters -> Syllabus (Matches Notes) */}
        <div className="bg-white md:bg-black/35 text-slate-900 md:text-white p-4 sm:p-6 rounded-[2rem] shadow-xl border border-slate-100 md:border-white/15 mb-6 space-y-5">
          {!selectedBranch ? (
            /* STEP 1: Select Branch */
            <div>
              <p className="text-[10px] font-black text-slate-400 md:text-cyan-300 uppercase tracking-widest mb-3 px-1">
                Step 1 • Select Your Engineering Branch
              </p>
              <BranchShortcutGrid
                onSelect={(b) => {
                  const targetBranchId = b.syllabusId || b.id.toLowerCase();
                  setSelectedBranch(targetBranchId);
                  setSelectedSem('');
                  setSelectedSubjectIndex(null);
                  navigate(`/syllabus/${targetBranchId}`);
                }}
              />
            </div>
          ) : !selectedSem ? (
            /* STEP 2: Select Semester (1 to 8 + 1st Sem New) */
            <div>
              <div className="flex items-center justify-between gap-3 mb-4">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedBranch('');
                    setSelectedSem('');
                    setSelectedSubjectIndex(null);
                    navigate('/syllabus');
                  }}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
                >
                  ← All Branches
                </button>
                <span className="text-xs font-black text-indigo-600 uppercase tracking-wider">
                  {BRANCHES.find(b => b.syllabusId === selectedBranch || b.id.toLowerCase() === selectedBranch)?.label || selectedBranch.toUpperCase()}
                </span>
              </div>

              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3 px-1">
                Step 2 • Select Semester (1st to 8th)
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {semesters.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => {
                      setSelectedSem(s.id);
                      setSelectedSubjectIndex(null);
                      navigate(`/syllabus/${selectedBranch}/${s.id}`);
                    }}
                    className="p-4 rounded-2xl bg-slate-50 hover:bg-indigo-600 hover:text-white border border-slate-200 text-slate-800 text-center transition-all active:scale-95 group"
                  >
                    <span className="text-sm font-black block">{s.label}</span>
                  </button>
                ))}
              </div>
            </div>
          ) : (
            /* STEP 3: Active Branch + Semester Bar with Back to Semesters */
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedSem('');
                    setSelectedSubjectIndex(null);
                    navigate(`/syllabus/${selectedBranch}`);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
                >
                  ← All Semesters
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedBranch('');
                    setSelectedSem('');
                    setSelectedSubjectIndex(null);
                    navigate('/syllabus');
                  }}
                  className="px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold"
                >
                  Change Branch
                </button>
              </div>
              <span className="text-xs font-black text-indigo-600 uppercase tracking-wider">
                {selectedBranch.toUpperCase()} • {semesters.find(s => s.id === selectedSem)?.label}
              </span>
            </div>
          )}
        </div>

        {/* Overall Progress Bar */}
        {currentSyllabus && realTopics.length > 0 && (
          <div className="bg-white px-6 py-4 rounded-2xl shadow border border-slate-100 mb-6 flex items-center gap-4">
            <div className="flex-1">
              <div className="flex justify-between mb-1">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Overall Progress</span>
                <span className="text-[10px] font-black text-indigo-600">{doneCount}/{realTopics.length} topics done</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-indigo-500 to-emerald-500 rounded-full transition-all duration-500" style={{ width: `${overallProgress}%` }}></div>
              </div>
            </div>
            <div className="text-2xl font-[1000] text-indigo-600 tabular-nums">{overallProgress}%</div>
          </div>
        )}

        {/* Content Area (Only shown once both Branch and Semester are selected) */}
        {selectedBranch && selectedSem && (
        <div ref={syllabusContentRef} className="bg-white rounded-[2rem] shadow-xl border border-slate-100 overflow-hidden min-h-[400px]">
          <div className="p-4 md:p-6 bg-slate-50 border-b border-slate-100 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-black text-slate-800 uppercase tracking-widest">
                {branches.find(b => b.id === selectedBranch)?.label}
              </h2>
              <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest mt-1">
                {semesters.find(s => s.id === selectedSem)?.label}
              </p>
            </div>
            {currentSyllabus && !Capacitor.isNativePlatform() && (
              <button onClick={handleDownloadPdf} disabled={isDownloading}
                className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-500 disabled:bg-indigo-400 text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-lg transition-all active:scale-95 ml-auto">
                {isDownloading ? <><Loader2 size={16} className="animate-spin" /> Generating...</> : <><Download size={16} /> Download PDF</>}
              </button>
            )}
          </div>

          <div className="p-4 md:p-6">
            {loading ? (
              <div className="flex flex-col items-center justify-center py-20">
                <Loader2 size={40} className="text-indigo-500 animate-spin mb-4" />
                <p className="text-[11px] font-black text-slate-400 uppercase tracking-widest">Loading Syllabus Data...</p>
              </div>
            ) : !currentSyllabus ? (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <BookOpen size={48} className="text-slate-300 mb-4" />
                <h3 className="text-xl font-black text-slate-800 uppercase tracking-tight mb-2">Syllabus Not Available</h3>
                <p className="text-xs font-bold text-slate-500 max-w-sm mx-auto">
                  We are still compiling the official BEU syllabus for this semester and branch. It will be added soon!
                </p>
              </div>
            ) : subjects.length > 0 ? (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {/* Theory Subject Buttons */}
                {theorySubjects.length > 0 && (
                  <div>
                    <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-4 px-2">Theory Subjects</h3>
                    <div className="flex flex-col gap-3">
                      {theorySubjects.map((item) => (
                        <button
                          key={item.originalIndex}
                          onClick={() => {
                            const newIndex = selectedSubjectIndex === item.originalIndex ? null : item.originalIndex;
                            setSelectedSubjectIndex(newIndex);
                            if (newIndex !== null) {
                              setTimeout(() => {
                                if (subjectDetailRef.current) {
                                  subjectDetailRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                }
                              }, 100);
                            }
                          }}
                          className={`w-full text-left p-4 rounded-xl font-bold text-[13px] sm:text-sm shadow-md transition-all active:scale-[0.98] border flex items-center justify-between ${
                            selectedSubjectIndex === item.originalIndex
                              ? 'bg-[#1565C0] border-blue-700 text-white'
                              : 'bg-[#2196F3] hover:bg-[#1E88E5] text-white border-blue-400'
                          }`}
                        >
                          <span>{item.subject.title}</span>
                          <span className="text-white/70 text-lg">{selectedSubjectIndex === item.originalIndex ? '▲' : '▼'}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {/* Lab Subject Buttons */}
                {labSubjects.length > 0 && (
                  <div>
                    <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest mb-4 px-2 mt-2">Lab Subjects</h3>
                    <div className="flex flex-col gap-3">
                      {labSubjects.map((item) => (
                        <button
                          key={item.originalIndex}
                          onClick={() => {
                            const newIndex = selectedSubjectIndex === item.originalIndex ? null : item.originalIndex;
                            setSelectedSubjectIndex(newIndex);
                            if (newIndex !== null) {
                              setTimeout(() => {
                                if (subjectDetailRef.current) {
                                  subjectDetailRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
                                }
                              }, 100);
                            }
                          }}
                          className={`w-full text-left p-4 rounded-xl font-bold text-[13px] sm:text-sm shadow-md transition-all active:scale-[0.98] border flex items-center justify-between ${
                            selectedSubjectIndex === item.originalIndex
                              ? 'bg-[#E65100] border-orange-700 text-white'
                              : 'bg-[#FF8C00] hover:bg-[#F57C00] text-white border-orange-400'
                          }`}
                        >
                          <span>{item.subject.title}</span>
                          <span className="text-white/70 text-lg">{selectedSubjectIndex === item.originalIndex ? '▲' : '▼'}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Selected Subject Detail - shown below all buttons */}
                {selectedSubjectIndex !== null && subjects[selectedSubjectIndex] && (
                  <div ref={subjectDetailRef} className="mt-4 rounded-2xl border border-slate-200 overflow-hidden shadow-md animate-in fade-in slide-in-from-top-4 duration-300">
                    {/* Header */}
                    <div className={`px-5 py-4 ${ /LAB/i.test(subjects[selectedSubjectIndex].title) ? 'bg-[#FF8C00]' : 'bg-[#2196F3]' }`}>
                      <h3 className="text-white font-black text-sm uppercase tracking-tight">
                        📘 {subjects[selectedSubjectIndex].title}
                      </h3>
                      {subjects[selectedSubjectIndex].courseCode && (
                        <p className="text-white/70 text-[9px] font-bold uppercase tracking-widest mt-0.5">
                          Course Code: {subjects[selectedSubjectIndex].courseCode} • Credits: {getSubjectCredit(subjects[selectedSubjectIndex].courseCode, subjects[selectedSubjectIndex].title)}
                        </p>
                      )}
                    </div>
                    {/* Units */}
                    <div className="p-3 bg-white space-y-2">
                      {subjects[selectedSubjectIndex].units.map((unit, ui) => (
                        <UnitAccordion
                          key={ui}
                          unit={unit}
                          unitIndex={ui}
                          subjectName={subjects[selectedSubjectIndex].title}
                          semBranchKey={`${semBranchKey}_s${selectedSubjectIndex}`}
                          branchName={selectedBranch}
                          semName={selectedSem}
                          onToggle={() => setProgressTicker(p => p + 1)}
                          onAskAi={async (topicText, unitName) => {
                            const subjectName = subjects[selectedSubjectIndex].title;
                            const promptText = `Explain this in detail: ${topicText} from chapter '${unitName}' in subject '${subjectName}' (BEU B.Tech Syllabus)`;
                            if (Capacitor.isNativePlatform()) {
                              try {
                                await Share.share({
                                  title: `Ask AI: ${topicText}`,
                                  text: promptText,
                                  dialogTitle: 'Share with AI App'
                                });
                                return;
                              } catch (err) {
                                // Fall back to AI modal if share dismissed/unavailable
                              }
                            } else if (typeof navigator !== 'undefined' && navigator.share) {
                              try {
                                await navigator.share({
                                  title: `Ask AI: ${topicText}`,
                                  text: promptText
                                });
                                return;
                              } catch (err) {
                                if (err?.name === 'AbortError') return;
                              }
                            }
                            setAiTopicData({ topicText, subjectName, unitName });
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : currentSyllabus ? (
              <div className="text-sm text-slate-700 leading-relaxed space-y-3 [&_h2]:text-lg [&_h2]:font-black [&_h2]:text-indigo-700 [&_h2]:mt-5 [&_h2]:mb-2 [&_h3]:text-base [&_h3]:font-bold [&_h3]:text-slate-800 [&_h3]:mt-4 [&_h4]:text-sm [&_h4]:font-bold [&_h4]:text-slate-800 [&_ul]:list-disc [&_ul]:pl-5 [&_ol]:list-decimal [&_ol]:pl-5">
                <ReactMarkdown>{cleanSyllabusText(currentSyllabus.content)}</ReactMarkdown>
              </div>
            ) : (!selectedSem || !selectedBranch) ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mb-6">
                  <BookOpen size={32} className="text-indigo-400" />
                </div>
                <h3 className="text-lg font-black text-slate-800 uppercase tracking-tighter mb-2">Select to View Syllabus</h3>
                <p className="text-[12px] font-bold text-slate-500 max-w-xs">
                  Please select your branch and semester from the dropdowns above to view your detailed syllabus.
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-6">
                  <Search size={32} className="text-slate-400" />
                </div>
                <h3 className="text-lg font-black text-slate-800 uppercase tracking-tighter mb-2">No Syllabus Found</h3>
                <p className="text-[12px] font-bold text-slate-500 max-w-xs">
                  The syllabus for this specific semester and branch combination is not available yet.
                </p>
              </div>
            )}
          </div>
        </div>
        )}
      </div>

      {/* ── Educational SEO Content ── */}
      <div className="bg-white md:bg-black/35 p-8 md:p-12 rounded-[2.5rem] border border-slate-200/50 md:border-white/15 mt-12 max-w-4xl mx-auto prose prose-slate md:prose-invert max-w-none shadow-sm mb-12 relative z-20 text-left">
        <h2 className="text-2xl md:text-3xl font-black text-slate-900 md:text-white uppercase tracking-tighter mb-6">Official Bihar Engineering University (BEU) {selectedBranch ? branches.find(b => b.id === selectedBranch)?.label + ' ' : ''}{selectedSem ? semesters.find(s => s.id === selectedSem)?.label + ' ' : ''}B.Tech Syllabus</h2>
        
        <p className="text-slate-700 md:text-slate-200 text-lg leading-relaxed mb-6">
          Welcome to the most advanced and user-friendly syllabus tracking tool for the <strong className="md:text-cyan-300">B.Tech Syllabus under Bihar Engineering University (BEU) {selectedBranch ? `for ${branches.find(b => b.id === selectedBranch)?.label} ` : ''}{selectedSem ? semesters.find(s => s.id === selectedSem)?.label : ''}</strong>. Whether you are a first-year student navigating the common curriculum or a final-year senior preparing for specialized electives, our platform provides a smart, interactive syllabus tracker. We have painstakingly digitized the massive, hard-to-read official PDF syllabus files into a trackable checklist so you never miss an important academic topic or module during your exam preparation.
        </p>

        <div className="bg-blue-50 md:bg-cyan-950/50 border-l-4 border-blue-500 md:border-cyan-400 p-6 rounded-r-2xl my-8">
          <h3 className="text-xl font-bold text-blue-900 md:text-cyan-300 mt-0 mb-3">Why is Following the BEU Syllabus Strictly Necessary for {selectedBranch ? branches.find(b => b.id === selectedBranch)?.label : 'Engineering'}?</h3>
          <p className="text-blue-800 md:text-slate-200 mb-0">
            BEU adheres rigidly to the AICTE model curriculum across all 38+ engineering colleges in Bihar, including BCE, MIT, DCE, and others. The {selectedSem ? semesters.find(s => s.id === selectedSem)?.label + ' ' : ''}End Semester examination question papers (worth 70 external marks) are framed exactly according to the module weightage and specific topics explicitly listed in the official syllabus. Studying topics out of the syllabus is a massive waste of your limited study time. By tracking your academic progress using our tool, you ensure that you comprehensively cover 100% of the topics that will appear in your exams. For maximum scoring potential, we highly advise combining your syllabus tracking with our curated BEU Notes and PYQs.
          </p>
        </div>

        <h3 className="text-2xl font-bold text-slate-800 md:text-white mt-10 mb-5">How to Use the Smart Syllabus Tracker Effectively</h3>
        <p className="text-slate-700 md:text-slate-200 mb-4">
          Our tracker is designed to keep you organized and motivated:
        </p>
        <ol className="space-y-4 text-slate-700 md:text-slate-200 mb-8">
          <li><strong className="md:text-cyan-300">Step 1: Branch Selection</strong> - Select your specific Engineering Branch from the dropdown (e.g., Computer Science Engineering (CSE), Civil, Mechanical, Electrical, ECE, AI, Data Science).</li>
          <li><strong className="md:text-cyan-300">Step 2: Semester Selection</strong> - Choose your current Semester (Sem 1 to Sem 8) to load your specific curriculum.</li>
          <li><strong className="md:text-cyan-300">Step 3: Explore Subjects</strong> - Click on any theory or lab subject (e.g., Physics, Engineering Chemistry, Data Structures, Machine Learning) to expand the units and see the highly detailed chapter-wise topics breakdown.</li>
          <li><strong className="md:text-cyan-300">Step 4: Track Progress</strong> - Click the checkboxes next to topics as you study and master them. Watch your real-time progress bar increase, which provides psychological momentum and keeps you on track for your End Semester Exams.</li>
        </ol>

        <h3 className="text-2xl font-bold text-slate-800 md:text-white mt-10 mb-6">Frequently Asked Questions (FAQs)</h3>
        
        <div className="space-y-6">
          <div className="bg-slate-50 md:bg-black/40 p-6 rounded-2xl border border-slate-100 md:border-white/15">
            <h4 className="text-lg font-bold text-slate-900 md:text-white mb-2">Can I Download the BEU {selectedBranch ? branches.find(b => b.id === selectedBranch)?.label : ''} Syllabus as a PDF?</h4>
            <p className="text-slate-600 md:text-slate-300 mb-0">
              Yes! We understand that sometimes you need physical copies or offline access. We have built a custom, high-speed PDF generator specifically for BEU students. Once you select your branch and semester, simply click the <strong className="text-slate-900 md:text-cyan-300">Download PDF</strong> button at the top of the tracker page. It will instantly generate a clean, well-formatted, and branded PDF of your exact syllabus that you can print out or save to your mobile device.
            </p>
          </div>

          <div className="bg-slate-50 md:bg-black/40 p-6 rounded-2xl border border-slate-100 md:border-white/15">
            <h4 className="text-lg font-bold text-slate-900 md:text-white mb-2">Is this {selectedSem ? semesters.find(s => s.id === selectedSem)?.label : ''} syllabus up to date with the latest AICTE guidelines?</h4>
            <p className="text-slate-600 md:text-slate-300 mb-0">
              Absolutely. We continuously monitor official university announcements and AICTE curriculum revisions. Whenever the Bihar Engineering University introduces a syllabus change (such as the recent updates to emerging branches like AI/ML and Data Science), our academic team immediately digitizes the new curriculum and pushes it live to our tracker. You can always trust that you are studying the correct material.
            </p>
          </div>
          
          <div className="bg-slate-50 md:bg-black/40 p-6 rounded-2xl border border-slate-100 md:border-white/15">
            <h4 className="text-lg font-bold text-slate-900 md:text-white mb-2">How does the Credit System (L-T-P) work?</h4>
            <p className="text-slate-600 md:text-slate-300 mb-0">
              In the syllabus, you will see 'L-T-P' which stands for Lectures, Tutorials, and Practicals per week. The number of credits a subject carries determines its weightage in your overall SGPA/CGPA calculation. A 4-credit theory subject heavily impacts your grade compared to a 1-credit lab. Always prioritize high-credit subjects during your exam preparation!
            </p>
          </div>
        </div>
      </div>

      {aiTopicData && (
        <AiPromptModal
          topicText={aiTopicData.topicText}
          subjectName={aiTopicData.subjectName}
          unitName={aiTopicData.unitName}
          branchName={selectedBranch}
          semName={selectedSem}
          onClose={() => setAiTopicData(null)}
        />
      )}

    </div>
  );
}
