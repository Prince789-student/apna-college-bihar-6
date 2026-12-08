import React, { useState, useEffect, useMemo } from 'react';
import {
  Clock, Calculator, CheckCircle2, XCircle, RotateCcw,
  ExternalLink, X, ChevronLeft, ChevronRight, ChevronDown, Flag, Award, AlertCircle, ArrowLeft
} from 'lucide-react';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../firebase';
import { buildFull65GatePaper } from '../data/gateMockQuestions';

function formatTimer(sec) {
  const h = String(Math.floor(sec / 3600)).padStart(2, '0');
  const m = String(Math.floor((sec % 3600) / 60)).padStart(2, '0');
  const s = String(sec % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

export default function GateMockSimulator({ paper, onClose }) {
  const [customQuestions, setCustomQuestions] = useState([]);
  const [showPalette, setShowPalette] = useState(false);

  useEffect(() => {
    let active = true;
    getDocs(query(collection(db, 'gateMockQuestions'), where('paperCode', 'in', [paper.code, 'ALL'])))
      .then((snap) => {
        if (!active) return;
        const docs = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        setCustomQuestions(docs);
      })
      .catch(() => {
        // Fallback silently to built-in 65-question bank if offline or rules block
      });
    return () => { active = false; };
  }, [paper.code]);

  const questions = useMemo(() => {
    const base = buildFull65GatePaper(paper.code);
    if (!customQuestions.length) return base;
    const ga = base.slice(0, 10);
    const core = base.slice(10);
    const mergedCore = [...customQuestions, ...core].slice(0, 55);
    return [...ga, ...mergedCore];
  }, [paper.code, customQuestions]);
  const [stage, setStage] = useState('instructions'); // 'instructions' | 'exam' | 'result'
  const [currentIdx, setCurrentIdx] = useState(0);
  const [responses, setResponses] = useState({});
  const [statuses, setStatuses] = useState(() => ({ 0: 'not_answered' }));
  const [timeLeft, setTimeLeft] = useState(180 * 60);
  const [showCalc, setShowCalc] = useState(false);
  const [calcExpr, setCalcExpr] = useState('');

  const currentQ = questions[currentIdx];

  useEffect(() => {
    if (stage !== 'exam') return;
    const id = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setStage('result');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [stage]);

  const goToQuestion = (idx) => {
    setCurrentIdx(idx);
    setStatuses((prev) => {
      if (!prev[idx] || prev[idx] === 'not_visited') {
        return { ...prev, [idx]: 'not_answered' };
      }
      return prev;
    });
  };

  const hasAnswer = (q, val) => {
    if (q.type === 'MSQ') return Array.isArray(val) && val.length > 0;
    return val !== undefined && val !== '';
  };

  const handleSaveAndNext = () => {
    const answered = hasAnswer(currentQ, responses[currentIdx]);
    setStatuses((prev) => ({
      ...prev,
      [currentIdx]: answered ? 'answered' : 'not_answered',
    }));
    if (currentIdx < questions.length - 1) {
      goToQuestion(currentIdx + 1);
    }
  };

  const handleMarkAndNext = () => {
    const answered = hasAnswer(currentQ, responses[currentIdx]);
    setStatuses((prev) => ({
      ...prev,
      [currentIdx]: answered ? 'answered_marked' : 'marked',
    }));
    if (currentIdx < questions.length - 1) {
      goToQuestion(currentIdx + 1);
    }
  };

  const handleClear = () => {
    setResponses((prev) => {
      const next = { ...prev };
      delete next[currentIdx];
      return next;
    });
    setStatuses((prev) => ({ ...prev, [currentIdx]: 'not_answered' }));
  };

  const toggleMsqOption = (opt) => {
    const curr = Array.isArray(responses[currentIdx]) ? responses[currentIdx] : [];
    const next = curr.includes(opt) ? curr.filter((x) => x !== opt) : [...curr, opt];
    setResponses((prev) => ({ ...prev, [currentIdx]: next }));
  };

  const evaluation = useMemo(() => {
    let correct = 0;
    let wrong = 0;
    let unattempted = 0;
    let positive = 0;
    let negative = 0;
    let maxMarks = 0;

    const details = questions.map((q, idx) => {
      maxMarks += q.marks;
      const userAns = responses[idx];
      if (!hasAnswer(q, userAns)) {
        unattempted++;
        return { q, userAns, status: 'unattempted', delta: 0 };
      }

      let isCorrect = false;
      if (q.type === 'MCQ') {
        isCorrect = userAns === q.answer;
      } else if (q.type === 'MSQ') {
        const a = [...userAns].sort();
        const b = [...q.answer].sort();
        isCorrect = a.length === b.length && a.every((v, i) => v === b[i]);
      } else if (q.type === 'NAT') {
        const uNum = parseFloat(userAns);
        const aNum = parseFloat(q.answer);
        isCorrect = !Number.isNaN(uNum) && Math.abs(uNum - aNum) <= 0.1;
      }

      if (isCorrect) {
        correct++;
        positive += q.marks;
        return { q, userAns, status: 'correct', delta: q.marks };
      } else {
        wrong++;
        negative += q.negative;
        return { q, userAns, status: 'wrong', delta: -q.negative };
      }
    });

    return {
      correct,
      wrong,
      unattempted,
      positive: positive.toFixed(2),
      negative: negative.toFixed(2),
      net: (positive - negative).toFixed(2),
      maxMarks,
      details,
    };
  }, [questions, responses]);

  const evalCalc = () => {
    try {
      const sanitized = calcExpr.replace(/[^0-9+\-*/().^ ]/g, '').replace(/\^/g, '**');
      // eslint-disable-next-line no-new-func
      const res = Function(`"use strict"; return (${sanitized})`)();
      setCalcExpr(String(Number.isFinite(res) ? Number(res.toFixed(6)) : 'Error'));
    } catch {
      setCalcExpr('Error');
    }
  };

  const statusCounts = useMemo(() => {
    let answered = 0;
    let notAnswered = 0;
    let marked = 0;
    let ansMarked = 0;
    for (let i = 0; i < questions.length; i++) {
      const st = statuses[i] || 'not_visited';
      if (st === 'answered') answered++;
      else if (st === 'not_answered') notAnswered++;
      else if (st === 'marked') marked++;
      else if (st === 'answered_marked') ansMarked++;
    }
    const notVisited = questions.length - (answered + notAnswered + marked + ansMarked);
    return { answered, notAnswered, marked, ansMarked, notVisited };
  }, [questions.length, statuses]);

  const paletteStyle = (idx) => {
    const st = statuses[idx] || 'not_visited';
    const activeRing = idx === currentIdx ? 'ring-2 ring-cyan-400 ring-offset-1 ring-offset-slate-900' : '';
    if (st === 'answered') return `bg-emerald-600 text-white border-emerald-500 ${activeRing}`;
    if (st === 'not_answered') return `bg-rose-600 text-white border-rose-500 ${activeRing}`;
    if (st === 'marked') return `bg-indigo-600 text-white border-indigo-500 rounded-full ${activeRing}`;
    if (st === 'answered_marked') return `bg-indigo-600 text-white border-emerald-400 border-2 rounded-full ${activeRing}`;
    return `bg-slate-100 text-slate-700 border-slate-300 hover:bg-slate-200 ${activeRing}`;
  };

  return (
    /* Clean Light Academic Editorial GATE CBT Interface */
    <div className="gate-cbt-simulator max-w-6xl mx-auto px-3 sm:px-4 pb-16 space-y-4 animate-in fade-in duration-200">
      <div className="rounded-2xl border border-slate-200 bg-white text-slate-900 flex flex-col overflow-hidden shadow-lg">
      {/* Top Official-Style Header */}
      <header className="bg-slate-950/85 border-b border-white/15 text-white px-3 sm:px-5 py-2.5 flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[36px] px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors shrink-0"
            title="Back to GATE Hub"
          >
            <ArrowLeft size={14} />
            <span className="hidden sm:inline">Back</span>
          </button>
          <span className="px-2.5 py-1 rounded-lg bg-amber-500 text-slate-950 text-xs font-black shrink-0">
            {paper.code}
          </span>
          <div className="min-w-0">
            <h2 className="text-xs sm:text-sm font-bold text-white truncate">
              GATE 2027 CBT Mock Test — {paper.name}
            </h2>
            <p className="text-[10px] text-slate-300 truncate">
              Apna College Bihar • Native 65-Question CBT Simulator
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {stage === 'exam' && (
            <>
              <div className="px-3 py-1.5 rounded-lg bg-slate-900/90 border border-cyan-500/40 text-xs font-mono font-bold text-cyan-300 flex items-center gap-1.5">
                <Clock size={13} />
                <span>{formatTimer(timeLeft)}</span>
              </div>
              <button
                type="button"
                onClick={() => setShowCalc((c) => !c)}
                className={`min-h-[36px] px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors ${
                  showCalc ? 'bg-cyan-600 text-white' : 'bg-white/10 hover:bg-white/20 text-slate-200'
                }`}
              >
                <Calculator size={14} />
                <span className="hidden sm:inline">Calculator</span>
              </button>
              <button
                type="button"
                onClick={() => setStage('result')}
                className="min-h-[36px] px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold cursor-pointer transition-colors"
              >
                Submit Test
              </button>
            </>
          )}
          <a
            href={paper.url}
            target="_blank"
            rel="noopener noreferrer"
            className="min-h-[36px] px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-cyan-300 text-xs font-bold hidden md:flex items-center gap-1.5 transition-colors"
            title="Open Official TCS iON Portal in New Tab"
          >
            <span>TCS iON</span>
            <ExternalLink size={12} />
          </a>
          <button
            type="button"
            onClick={onClose}
            className="min-h-[36px] px-3 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold flex items-center gap-1 cursor-pointer transition-colors"
          >
            <X size={14} />
            <span>Exit</span>
          </button>
        </div>
      </header>

      {/* STAGE 1: INSTRUCTIONS */}
      {stage === 'instructions' && (
        <div className="p-4 sm:p-8 flex items-center justify-center bg-slate-50">
          <div className="max-w-3xl w-full bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm space-y-6 text-slate-900">
            <div className="space-y-2 border-b border-slate-200 pb-4">
              <span className="text-xs font-black text-cyan-700 uppercase tracking-wider">
                General Instructions • GATE 2027 CBT
              </span>
              <h1 className="text-xl sm:text-2xl font-black text-slate-900">
                {paper.code} — {paper.name}
              </h1>
              <p className="text-xs text-slate-600">
                Total Duration: 180 Minutes • Full Paper: {questions.length} Questions (100 Marks • MCQ, MSQ &amp; NAT)
              </p>
            </div>

            <div className="space-y-3 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <p>1. The countdown timer in the top bar displays the remaining time (180:00).</p>
              <p>2. Negative Marking: <strong className="text-slate-900">1/3 mark</strong> deducted for wrong 1-mark MCQ; <strong className="text-slate-900">2/3 mark</strong> deducted for wrong 2-mark MCQ. Zero negative marking for <strong className="text-emerald-700">MSQ</strong> and <strong className="text-emerald-700">NAT</strong>.</p>
              <p>3. Switch freely between <strong className="text-cyan-700">General Aptitude (Q.1–10)</strong> and <strong className="text-cyan-700">Core &amp; Engg. Maths (Q.11–65)</strong> using the Section Switcher or Question Palette.</p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs text-slate-700">
              <div className="flex items-center gap-2"><span className="w-6 h-6 rounded bg-slate-200 border border-slate-300 inline-block" /> Not Visited</div>
              <div className="flex items-center gap-2"><span className="w-6 h-6 rounded bg-rose-600 inline-block" /> Not Answered</div>
              <div className="flex items-center gap-2"><span className="w-6 h-6 rounded bg-emerald-600 inline-block" /> Answered</div>
              <div className="flex items-center gap-2"><span className="w-6 h-6 rounded-full bg-indigo-600 inline-block" /> Marked</div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-200">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[44px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
              >
                <ArrowLeft size={14} /> Back to Mock Tests
              </button>
              <button
                type="button"
                onClick={() => setStage('exam')}
                className="min-h-[44px] px-6 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-sm font-black cursor-pointer transition-colors shadow-sm"
              >
                I am ready to begin →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STAGE 2: LIVE CBT EXAM */}
      {stage === 'exam' && (
        <div className="flex flex-col md:flex-row min-h-[600px] relative bg-white">
          {/* Question Workspace */}
          <div className="flex-1 flex flex-col overflow-hidden bg-white">
            {/* Top All Questions Menu (Directly below header, above Sections) */}
            <div className="px-4 sm:px-6 py-2.5 bg-white border-b border-slate-200 space-y-2">
              <button
                type="button"
                onClick={() => setShowPalette((prev) => !prev)}
                className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-black uppercase tracking-wider shadow-2xs cursor-pointer transition-all"
              >
                <span>All Questions ({questions.length}) · Q.{currentIdx + 1}</span>
                <ChevronDown size={15} className={`transition-transform duration-200 ${showPalette ? 'rotate-180' : ''}`} />
              </button>
              {showPalette && (
                <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-6 sm:grid-cols-10 md:grid-cols-13 gap-1.5 max-h-52 overflow-y-auto">
                  {questions.map((q, idx) => (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => {
                        goToQuestion(idx);
                        setShowPalette(false);
                      }}
                      className={`min-h-[32px] rounded-lg border text-xs font-black cursor-pointer transition-all ${paletteStyle(idx)}`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Official Section Switcher Bar */}
            <div className="px-4 sm:px-6 py-2 bg-slate-100 border-b border-slate-200 flex items-center gap-2 overflow-x-auto">
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider shrink-0">Sections:</span>
              <button
                type="button"
                onClick={() => goToQuestion(0)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  currentIdx < 10 ? 'bg-slate-900 text-white' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                General Aptitude (Q.1–10 • 15M)
              </button>
              <button
                type="button"
                onClick={() => goToQuestion(10)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                  currentIdx >= 10 ? 'bg-slate-900 text-white' : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50'
                }`}
              >
                {paper.code} Core &amp; Engg. Maths (Q.11–65 • 85M)
              </button>
            </div>

            {/* Section & Question Meta */}
            <div className="px-4 sm:px-6 py-3 bg-slate-50 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-slate-900 text-white text-xs font-black">
                  Q.{currentIdx + 1} / {questions.length}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-cyan-100 text-cyan-800 text-xs font-bold">
                  {currentQ.section}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-800 text-xs font-bold">
                  {currentQ.type}
                </span>
              </div>
              <div className="text-xs font-bold text-slate-600">
                Marks: <span className="text-emerald-700">+{currentQ.marks}</span> • Negative:{' '}
                <span className="text-rose-700">{currentQ.negative > 0 ? `-${currentQ.negative.toFixed(2)}` : '0'}</span>
              </div>
            </div>

            {/* Question Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5">
              <p className="text-sm sm:text-base font-semibold text-slate-900 leading-relaxed">
                {currentQ.question}
              </p>

              {currentQ.type === 'MCQ' && (
                <div className="space-y-2.5 max-w-2xl">
                  {currentQ.options.map((opt, idx) => {
                    const selected = responses[currentIdx] === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setResponses((prev) => ({ ...prev, [currentIdx]: opt }))}
                        className={`w-full min-h-[44px] p-3.5 rounded-xl border text-left text-sm flex items-center gap-3 cursor-pointer transition-colors ${
                          selected
                            ? 'bg-cyan-50 border-cyan-600 text-cyan-950 font-bold'
                            : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-800'
                        }`}
                      >
                        <span
                          className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs font-black shrink-0 ${
                            selected ? 'bg-cyan-600 border-cyan-600 text-white' : 'bg-slate-50 border-slate-300 text-slate-700'
                          }`}
                        >
                          {String.fromCharCode(65 + idx)}
                        </span>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {currentQ.type === 'MSQ' && (
                <div className="space-y-2.5 max-w-2xl">
                  <p className="text-xs font-bold text-indigo-700">Select ALL correct options:</p>
                  {currentQ.options.map((opt) => {
                    const selected = Array.isArray(responses[currentIdx]) && responses[currentIdx].includes(opt);
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => toggleMsqOption(opt)}
                        className={`w-full min-h-[44px] p-3.5 rounded-xl border text-left text-sm flex items-center gap-3 cursor-pointer transition-colors ${
                          selected
                            ? 'bg-indigo-50 border-indigo-600 text-indigo-950 font-bold'
                            : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-800'
                        }`}
                      >
                        <input type="checkbox" checked={selected} readOnly className="w-4 h-4 accent-indigo-600" />
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {currentQ.type === 'NAT' && (
                <div className="max-w-xs space-y-3">
                  <label className="text-xs font-bold text-slate-700 block">Enter Numerical Answer:</label>
                  <input
                    type="text"
                    value={responses[currentIdx] || ''}
                    onChange={(e) => setResponses((prev) => ({ ...prev, [currentIdx]: e.target.value }))}
                    placeholder="Type or use keypad..."
                    className="w-full min-h-[44px] px-3 py-2 rounded-xl bg-white border border-slate-300 font-mono text-base font-bold text-slate-900"
                  />
                  {/* Virtual NAT Keypad */}
                  <div className="grid grid-cols-3 gap-1.5 bg-slate-100 p-2 rounded-xl border border-slate-200">
                    {['7', '8', '9', '4', '5', '6', '1', '2', '3', '-', '0', '.'].map((k) => (
                      <button
                        key={k}
                        type="button"
                        onClick={() =>
                          setResponses((prev) => ({ ...prev, [currentIdx]: (prev[currentIdx] || '') + k }))
                        }
                        className="min-h-[40px] rounded-lg bg-white border border-slate-200 hover:bg-slate-50 font-mono font-bold text-sm text-slate-900 cursor-pointer"
                      >
                        {k}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() =>
                        setResponses((prev) => ({ ...prev, [currentIdx]: (prev[currentIdx] || '').slice(0, -1) }))
                      }
                      className="col-span-2 min-h-[40px] rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold cursor-pointer"
                    >
                      Backspace
                    </button>
                    <button
                      type="button"
                      onClick={handleClear}
                      className="min-h-[40px] rounded-lg bg-rose-100 hover:bg-rose-200 text-rose-900 text-xs font-bold cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Bottom Controls */}
            <div className="px-4 sm:px-6 py-3 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleMarkAndNext}
                  className="min-h-[40px] px-3.5 py-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-800 border border-indigo-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                >
                  <Flag size={13} /> Mark for Review &amp; Next
                </button>
                <button
                  type="button"
                  onClick={handleClear}
                  className="min-h-[40px] px-3.5 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 text-xs font-bold cursor-pointer"
                >
                  Clear Response
                </button>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={currentIdx === 0}
                  onClick={() => goToQuestion(currentIdx - 1)}
                  className="min-h-[40px] px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold disabled:opacity-40 flex items-center gap-1 cursor-pointer"
                >
                  <ChevronLeft size={14} /> Prev
                </button>
                <button
                  type="button"
                  onClick={handleSaveAndNext}
                  className="min-h-[40px] px-5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-black flex items-center gap-1 cursor-pointer"
                >
                  <span>{currentIdx === questions.length - 1 ? 'Save' : 'Save & Next'}</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* Right Question Palette (Official GATE CBT Sidebar) */}
          <aside className="w-full md:w-64 lg:w-72 bg-slate-50 border-t md:border-t-0 md:border-l border-slate-200 p-3.5 overflow-y-auto shrink-0 space-y-3 max-h-[640px]">
            <div className="grid grid-cols-2 gap-1.5 text-[10px] text-slate-700 pb-2 border-b border-slate-200">
              <div className="flex items-center gap-1.5">
                <span className="w-5 h-5 rounded bg-emerald-600 text-white font-black flex items-center justify-center shrink-0">{statusCounts.answered}</span>
                <span>Answered</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-5 h-5 rounded bg-rose-600 text-white font-black flex items-center justify-center shrink-0">{statusCounts.notAnswered}</span>
                <span>Not Answered</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-5 h-5 rounded bg-slate-200 border border-slate-300 text-slate-800 font-black flex items-center justify-center shrink-0">{statusCounts.notVisited}</span>
                <span>Not Visited</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-5 h-5 rounded-full bg-indigo-600 text-white font-black flex items-center justify-center shrink-0">{statusCounts.marked + statusCounts.ansMarked}</span>
                <span>Marked</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setShowPalette((prev) => !prev)}
              className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl bg-white border border-slate-200 hover:border-blue-400 text-xs font-black text-slate-900 uppercase tracking-wider shadow-2xs cursor-pointer transition-all"
            >
              <span>Question Palette (65) · Q.{currentIdx + 1}</span>
              <ChevronDown size={15} className={`transition-transform duration-200 ${showPalette ? 'rotate-180' : ''}`} />
            </button>
            {showPalette && (
              <div className="grid grid-cols-5 sm:grid-cols-8 md:grid-cols-4 lg:grid-cols-5 gap-1.5 pt-1">
                {questions.map((q, idx) => (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => {
                      goToQuestion(idx);
                      setShowPalette(false);
                    }}
                    className={`min-h-[34px] rounded-lg border text-xs font-black cursor-pointer transition-all ${paletteStyle(idx)}`}
                  >
                    {idx + 1}
                  </button>
                ))}
              </div>
            )}
          </aside>

          {/* Floating Scientific Calculator */}
          {showCalc && (
            <div className="absolute top-4 right-4 lg:right-80 z-30 w-64 bg-slate-900 border border-slate-700 text-white rounded-2xl shadow-2xl p-3 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-300">
                <span>GATE Virtual Calculator</span>
                <button type="button" onClick={() => setShowCalc(false)} className="cursor-pointer"><X size={14} /></button>
              </div>
              <input
                type="text"
                value={calcExpr}
                onChange={(e) => setCalcExpr(e.target.value)}
                placeholder="0"
                className="w-full px-2.5 py-2 rounded-lg bg-slate-950 border border-slate-700 font-mono text-right text-sm text-cyan-300"
              />
              <div className="grid grid-cols-4 gap-1.5 text-xs font-mono">
                {['7', '8', '9', '/', '4', '5', '6', '*', '1', '2', '3', '-', '0', '.', '^', '+'].map((btn) => (
                  <button
                    key={btn}
                    type="button"
                    onClick={() => setCalcExpr((e) => e + btn)}
                    className="py-2 rounded bg-slate-800 hover:bg-slate-700 font-bold cursor-pointer"
                  >
                    {btn}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setCalcExpr('')}
                  className="col-span-2 py-2 rounded bg-rose-600 hover:bg-rose-500 font-bold cursor-pointer"
                >
                  C
                </button>
                <button
                  type="button"
                  onClick={evalCalc}
                  className="col-span-2 py-2 rounded bg-cyan-600 hover:bg-cyan-500 font-bold cursor-pointer"
                >
                  =
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* STAGE 3: RESULT & SOLUTIONS */}
      {stage === 'result' && (
        <div className="p-4 sm:p-6 bg-slate-50">
          <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-sm text-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-xl bg-amber-100 border border-amber-200 text-amber-700">
                    <Award size={22} />
                  </div>
                  <div>
                    <h2 className="text-lg font-black text-slate-900">Mock Test Scorecard ({paper.code})</h2>
                    <p className="text-xs text-slate-500">Instant evaluation with official GATE negative marking</p>
                  </div>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={onClose}
                    className="min-h-[40px] px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-800 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <ArrowLeft size={14} /> Back to Mock Tests
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setResponses({});
                      setStatuses({ 0: 'not_answered' });
                      setCurrentIdx(0);
                      setTimeLeft(180 * 60);
                      setStage('exam');
                    }}
                    className="min-h-[40px] px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <RotateCcw size={13} /> Retake Mock Test
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                <div className="p-3 rounded-xl bg-slate-900 text-white">
                  <p className="text-[11px] text-cyan-300 font-bold">Net Score</p>
                  <p className="text-xl font-black">{evaluation.net} / {evaluation.maxMarks}</p>
                </div>
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                  <p className="text-[11px] text-emerald-700 font-bold">Correct</p>
                  <p className="text-xl font-black text-emerald-900">{evaluation.correct}</p>
                </div>
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200">
                  <p className="text-[11px] text-rose-700 font-bold">Wrong</p>
                  <p className="text-xl font-black text-rose-900">{evaluation.wrong}</p>
                </div>
                <div className="p-3 rounded-xl bg-slate-100 border border-slate-200">
                  <p className="text-[11px] text-slate-600 font-bold">Unattempted</p>
                  <p className="text-xl font-black text-slate-900">{evaluation.unattempted}</p>
                </div>
                <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
                  <p className="text-[11px] text-amber-800 font-bold">Negative Marks</p>
                  <p className="text-xl font-black text-amber-950">-{evaluation.negative}</p>
                </div>
              </div>
            </div>

            {/* Question-by-Question Review */}
            <div className="space-y-3">
              <h3 className="text-sm font-black text-slate-900">Detailed Solutions (65 Questions)</h3>
              {evaluation.details.map(({ q, userAns, status, delta }, i) => (
                <div key={q.id} className="bg-white border border-slate-200 rounded-2xl p-4 space-y-2 text-slate-900 shadow-2xs">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-black text-slate-900">Q.{i + 1} ({q.type} • {q.marks}M)</span>
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold flex items-center gap-1 ${
                        status === 'correct'
                          ? 'bg-emerald-100 text-emerald-800'
                          : status === 'wrong'
                          ? 'bg-rose-100 text-rose-800'
                          : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {status === 'correct' ? <CheckCircle2 size={12} /> : status === 'wrong' ? <XCircle size={12} /> : <AlertCircle size={12} />}
                      {status.toUpperCase()} ({delta >= 0 ? `+${delta.toFixed(2)}` : delta.toFixed(2)})
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold text-slate-800">{q.question}</p>
                  <p className="text-xs text-slate-600">
                    <strong>Your Answer:</strong> {Array.isArray(userAns) ? userAns.join(', ') : userAns || 'Not Attempted'} •{' '}
                    <strong className="text-emerald-700">Correct:</strong> {Array.isArray(q.answer) ? q.answer.join(', ') : q.answer}
                  </p>
                  <p className="text-xs text-slate-700 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                    <strong>Explanation:</strong> {q.explanation}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
      </div>
    </div>
  );
}
