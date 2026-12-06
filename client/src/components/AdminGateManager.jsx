import React, { useState, useEffect } from 'react';
import {
  collection, getDocs, addDoc, deleteDoc, doc, getDoc, setDoc, serverTimestamp
} from 'firebase/firestore';
import { db } from '../firebase';
import { GATE_2027_DATA } from '../data/gate2027Data';
import { GraduationCap, Plus, Trash2, Save, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';

export default function AdminGateManager() {
  const [notice, setNotice] = useState('');
  const [savingNotice, setSavingNotice] = useState(false);
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [flash, setFlash] = useState(null);

  const [form, setForm] = useState({
    paperCode: 'CS',
    type: 'MCQ',
    marks: 1,
    question: '',
    optA: '',
    optB: '',
    optC: '',
    optD: '',
    answer: '',
    explanation: ''
  });

  const showFlash = (msg, ok = true) => {
    setFlash({ msg, ok });
    setTimeout(() => setFlash(null), 4000);
  };

  useEffect(() => {
    Promise.all([
      getDoc(doc(db, 'gateSettings', 'config')),
      getDocs(collection(db, 'gateMockQuestions'))
    ])
      .then(([cfgSnap, qSnap]) => {
        if (cfgSnap.exists()) {
          setNotice(cfgSnap.data()?.notice || '');
        }
        setQuestions(qSnap.docs.map((d) => ({ id: d.id, ...d.data() })));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSaveNotice = async (e) => {
    e.preventDefault();
    setSavingNotice(true);
    try {
      await setDoc(doc(db, 'gateSettings', 'config'), {
        notice: notice.trim(),
        updatedAt: serverTimestamp()
      }, { merge: true });
      showFlash('GATE 2027 notice banner updated live!');
    } catch (err) {
      showFlash('Failed to save notice: ' + err.message, false);
    } finally {
      setSavingNotice(false);
    }
  };

  const handleAddQuestion = async (e) => {
    e.preventDefault();
    if (!form.question.trim() || !form.answer.trim()) {
      showFlash('Question and Answer are required!', false);
      return;
    }

    const marksNum = Number(form.marks) === 2 ? 2 : 1;
    const neg = form.type === 'MCQ' ? (marksNum === 1 ? 1 / 3 : 2 / 3) : 0;
    const options = form.type === 'NAT'
      ? []
      : [form.optA, form.optB, form.optC, form.optD].map((x) => x.trim()).filter(Boolean);

    const parsedAnswer = form.type === 'MSQ'
      ? form.answer.split(',').map((s) => s.trim()).filter(Boolean)
      : form.answer.trim();

    const payload = {
      paperCode: form.paperCode,
      section: 'Core & Engg. Maths',
      type: form.type,
      marks: marksNum,
      negative: neg,
      question: form.question.trim(),
      options,
      answer: parsedAnswer,
      explanation: form.explanation.trim() || 'Added by Apna College Bihar Admin.',
      createdAt: serverTimestamp()
    };

    try {
      const ref = await addDoc(collection(db, 'gateMockQuestions'), payload);
      setQuestions((prev) => [{ id: ref.id, ...payload }, ...prev]);
      setForm((f) => ({
        ...f,
        question: '',
        optA: '',
        optB: '',
        optC: '',
        optD: '',
        answer: '',
        explanation: ''
      }));
      showFlash(`Added ${form.paperCode} question to live Mock Tests!`);
    } catch (err) {
      showFlash('Error adding question: ' + err.message, false);
    }
  };

  const handleDeleteQuestion = async (id) => {
    try {
      await deleteDoc(doc(db, 'gateMockQuestions', id));
      setQuestions((prev) => prev.filter((q) => q.id !== id));
      showFlash('Question deleted from Mock Tests.');
    } catch (err) {
      showFlash('Delete failed: ' + err.message, false);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {flash && (
        <div className={`p-4 rounded-2xl border flex items-center gap-2 text-xs font-bold ${
          flash.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-rose-50 border-rose-200 text-rose-800'
        }`}>
          {flash.ok ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
          <span>{flash.msg}</span>
        </div>
      )}

      {/* 1. GATE 2027 Notice Banner Control */}
      <form onSubmit={handleSaveNotice} className="bg-white rounded-[2rem] border border-slate-200 p-6 space-y-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-amber-100 text-amber-700"><Sparkles size={18} /></div>
          <div>
            <h2 className="text-sm font-black uppercase text-slate-900">GATE 2027 Live Announcement Banner</h2>
            <p className="text-xs text-slate-500">Shown at the top of /gate for all students (leave blank to hide).</p>
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            value={notice}
            onChange={(e) => setNotice(e.target.value)}
            placeholder="e.g. GATE 2027 Admit Card releases soon — Practice 65-Q Mock Tests now!"
            className="flex-1 min-h-[44px] px-4 py-2 rounded-xl border border-slate-200 text-sm"
          />
          <button
            type="submit"
            disabled={savingNotice}
            className="min-h-[44px] px-5 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-black flex items-center justify-center gap-2 cursor-pointer"
          >
            <Save size={14} />
            <span>{savingNotice ? 'Saving...' : 'Save Banner'}</span>
          </button>
        </div>
      </form>

      {/* 2. Add Custom GATE Mock Test Question */}
      <form onSubmit={handleAddQuestion} className="bg-white rounded-[2rem] border border-slate-200 p-6 space-y-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-cyan-100 text-cyan-700"><GraduationCap size={18} /></div>
          <div>
            <h2 className="text-sm font-black uppercase text-slate-900">Add Custom GATE Mock Test Question</h2>
            <p className="text-xs text-slate-500">Injects directly into the 65-Question CBT Mock Test for the selected paper.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="text-xs font-bold text-slate-600 block mb-1">Paper Code</label>
            <select
              value={form.paperCode}
              onChange={(e) => setForm({ ...form, paperCode: e.target.value })}
              className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 text-xs font-bold"
            >
              <option value="ALL">ALL PAPERS (Common)</option>
              {GATE_2027_DATA.papers.map((p) => (
                <option key={p.code} value={p.code}>{p.code} — {p.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-600 block mb-1">Question Type</label>
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
              className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 text-xs font-bold"
            >
              <option value="MCQ">MCQ (Single Choice)</option>
              <option value="MSQ">MSQ (Multiple Select)</option>
              <option value="NAT">NAT (Numerical)</option>
            </select>
          </div>
          <div>
            <label className="text-xs font-bold text-slate-600 block mb-1">Marks</label>
            <select
              value={form.marks}
              onChange={(e) => setForm({ ...form, marks: Number(e.target.value) })}
              className="w-full min-h-[44px] px-3 rounded-xl border border-slate-200 text-xs font-bold"
            >
              <option value={1}>1 Mark</option>
              <option value={2}>2 Marks</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-xs font-bold text-slate-600 block mb-1">Question Text</label>
          <textarea
            rows={2}
            value={form.question}
            onChange={(e) => setForm({ ...form, question: e.target.value })}
            placeholder="Enter GATE question..."
            className="w-full p-3 rounded-xl border border-slate-200 text-sm"
          />
        </div>

        {form.type !== 'NAT' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {['optA', 'optB', 'optC', 'optD'].map((k, idx) => (
              <input
                key={k}
                type="text"
                value={form[k]}
                onChange={(e) => setForm({ ...form, [k]: e.target.value })}
                placeholder={`Option ${String.fromCharCode(65 + idx)}`}
                className="min-h-[42px] px-3 rounded-xl border border-slate-200 text-xs"
              />
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="text-xs font-bold text-slate-600 block mb-1">
              Correct Answer {form.type === 'MSQ' ? '(comma-separated exact options)' : '(exact option text or number)'}
            </label>
            <input
              type="text"
              value={form.answer}
              onChange={(e) => setForm({ ...form, answer: e.target.value })}
              placeholder={form.type === 'NAT' ? 'e.g. 42' : 'Exact matching option text'}
              className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 text-xs"
            />
          </div>
          <div>
            <label className="text-xs font-bold text-slate-600 block mb-1">Solution Explanation</label>
            <input
              type="text"
              value={form.explanation}
              onChange={(e) => setForm({ ...form, explanation: e.target.value })}
              placeholder="Step-by-step formula or explanation"
              className="w-full min-h-[42px] px-3 rounded-xl border border-slate-200 text-xs"
            />
          </div>
        </div>

        <button
          type="submit"
          className="min-h-[44px] px-6 py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-black flex items-center gap-2 cursor-pointer"
        >
          <Plus size={15} />
          <span>Add Question to GATE Mock Test</span>
        </button>
      </form>

      {/* 3. Existing Custom Questions List */}
      <div className="bg-white rounded-[2rem] border border-slate-200 p-6 space-y-4 shadow-sm">
        <h3 className="text-xs font-black uppercase text-slate-500 tracking-widest">
          Custom Admin Questions ({loading ? '...' : questions.length})
        </h3>
        {questions.length === 0 && !loading ? (
          <p className="text-xs text-slate-500">No custom questions added yet. Built-in 65-question bank is active for all 30 papers.</p>
        ) : (
          <div className="space-y-2.5">
            {questions.map((q) => (
              <div key={q.id} className="p-3.5 rounded-xl border border-slate-200 flex items-start justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-slate-900 text-white text-[10px] font-black">{q.paperCode}</span>
                    <span className="text-[11px] font-bold text-cyan-700">{q.type} • {q.marks}M</span>
                  </div>
                  <p className="text-xs font-bold text-slate-900">{q.question}</p>
                  <p className="text-[11px] text-emerald-700 font-semibold">
                    Ans: {Array.isArray(q.answer) ? q.answer.join(', ') : q.answer}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDeleteQuestion(q.id)}
                  className="p-2 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 cursor-pointer shrink-0"
                  title="Delete Question"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
