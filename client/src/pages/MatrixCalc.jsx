import SEO from '../components/SEO';
import React, { useState } from 'react';
import { ChevronUp, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';

export default function MatrixCalc() {
  const [matrixA, setMatrixA] = useState(Array(16).fill(0));
  const [matrixB, setMatrixB] = useState(Array(16).fill(0));
  const [result, setResult] = useState(null);
  const [activeMatrix, setActiveMatrix] = useState('A');

  const updateCell = (idx, val) => {
    const newVal = parseFloat(val) || 0;
    if (activeMatrix === 'A') {
      const newM = [...matrixA];
      newM[idx] = newVal;
      setMatrixA(newM);
    } else {
      const newM = [...matrixB];
      newM[idx] = newVal;
      setMatrixB(newM);
    }
  };

  const multiply = () => {
    const res = Array(16).fill(0);
    for (let i = 0; i < 4; i++) {
      for (let j = 0; j < 4; j++) {
        for (let k = 0; k < 4; k++) {
          res[i * 4 + j] += matrixA[i * 4 + k] * matrixB[k * 4 + j];
        }
      }
    }
    setResult(res);
  };

  const add = () => {
    const res = matrixA.map((v, i) => v + matrixB[i]);
    setResult(res);
  };

  const clear = () => {
    setMatrixA(Array(16).fill(0));
    setMatrixB(Array(16).fill(0));
    setResult(null);
  };

  return (
    <div className="flex flex-col justify-center items-center py-6 md:py-10 min-h-screen bg-[#f8fafc] md:bg-transparent px-3">
      <SEO title="Matrix Calc | Apna College Bihar" />
      {/* Casio ClassWiz Shell */}
      <div className="w-full max-w-[400px] bg-[#1a1a1a] p-4 md:p-5 rounded-3xl md:rounded-[3rem] shadow-[0_45px_100px_rgba(0,0,0,1)] border-[6px] md:border-[8px] border-slate-900 border-b-[15px] md:border-b-[20px] relative">

        {/* Solar Panel & Logo Area */}
        <div className="flex justify-between items-center mb-6 px-4">
          <div className="flex flex-col">
            <span className="text-white font-bold text-xl tracking-widest">CASIO</span>
            <span className="text-slate-400 text-[10px] uppercase">fx-991CW</span>
          </div>
          <div className="w-16 h-8 bg-[#3d2621] rounded border border-slate-600 shadow-inner flex flex-col justify-center px-1 overflow-hidden opacity-80">
            <div className="w-full h-1 bg-white/10 my-0.5"></div>
            <div className="w-full h-1 bg-white/10 my-0.5"></div>
            <div className="w-full h-1 bg-white/10 my-0.5"></div>
          </div>
        </div>

        {/* High-Res Screen Area */}
        <div className="bg-[#c2d3c9] rounded-lg p-4 border-[10px] border-[#222] shadow-[inset_0_5px_15px_rgba(0,0,0,0.5)] mb-8 min-h-[160px] flex flex-col justify-between">
          <div className="flex justify-between items-center text-[#222]/60 text-[10px] font-bold border-b border-[#222]/20 pb-1">
            <span>{activeMatrix === 'A' ? 'MatA 4×4' : 'MatB 4×4'}</span>
            <div className="flex space-x-2">
              <span>MATRIX</span>
              <span>DEG</span>
            </div>
          </div>

          <div className="flex-grow flex items-center justify-center py-2">
            {result ? (
              <div className="grid grid-cols-4 gap-1 w-full">
                {result.map((v, i) => (
                  <div key={i} className="text-[#111] font-mono text-center text-xs bg-black/5 p-1 rounded">
                    {v.toFixed(1)}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center">
                <p className="text-[#333] font-bold text-sm mb-2">{activeMatrix} Matrix Inputs</p>
                <p className="text-[#333]/60 text-[10px]">Fill cells below</p>
              </div>
            )}
          </div>

          <div className="text-right text-[#111] text-[10px] font-bold tracking-tighter border-t border-[#222]/20 pt-1 uppercase">
            CLASSWIZ
          </div>
        </div>

        {/* Matrix Selection Tabs */}
        <div className="flex justify-center space-x-4 mb-4">
          <button type="button" onClick={() => { setActiveMatrix('A'); setResult(null); }} className={`px-4 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${activeMatrix === 'A' ? 'bg-amber-500 text-black' : 'bg-slate-800 text-slate-300'}`}>Matrix A</button>
          <button type="button" onClick={() => { setActiveMatrix('B'); setResult(null); }} className={`px-4 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${activeMatrix === 'B' ? 'bg-amber-500 text-black' : 'bg-slate-800 text-slate-300'}`}>Matrix B</button>
        </div>

        {/* Matrix Input Grid */}
        <div className="bg-slate-800 p-3 rounded-2xl mb-8 border border-slate-700">
          <div className="grid grid-cols-4 gap-1.5">
            {(activeMatrix === 'A' ? matrixA : matrixB).map((v, i) => (
              <input
                key={i}
                type="number"
                value={v === 0 ? '' : v}
                onChange={(e) => updateCell(i, e.target.value)}
                className="w-full bg-slate-100 border border-slate-300 rounded-md p-1.5 text-center text-slate-900 text-xs font-bold focus:border-amber-500 outline-none"
                placeholder="0"
              />
            ))}
          </div>
        </div>

        {/* Navigation Section */}
        <div className="grid grid-cols-3 gap-2 mb-8 px-4">
          <div className="flex flex-col space-y-4">
            <button type="button" onClick={() => setResult(null)} className="w-full py-2 bg-[#d4af37] text-black text-[10px] font-black rounded-xl shadow-lg h-10 active:scale-95 transition cursor-pointer">CLR ANS</button>
            <button type="button" onClick={clear} className="w-full py-2 bg-slate-800 text-red-400 text-[10px] font-black rounded-xl shadow-lg h-10 active:scale-95 transition cursor-pointer">RESET</button>
          </div>

          <div className="flex flex-col items-center">
            <div className="w-20 h-20 bg-slate-800 rounded-full border-4 border-slate-600 relative shadow-2xl flex items-center justify-center">
              <button type="button" aria-label="Select Matrix A" onClick={() => { setActiveMatrix('A'); setResult(null); }} className="absolute top-1 text-slate-300 hover:text-white cursor-pointer"><ChevronUp size={16} /></button>
              <button type="button" aria-label="Select Matrix B" onClick={() => { setActiveMatrix('B'); setResult(null); }} className="absolute bottom-1 text-slate-300 hover:text-white cursor-pointer"><ChevronDown size={16} /></button>
              <button type="button" aria-label="Matrix A" onClick={() => setActiveMatrix('A')} className="absolute left-1 text-slate-300 hover:text-white cursor-pointer"><ChevronLeft size={16} /></button>
              <button type="button" aria-label="Matrix B" onClick={() => setActiveMatrix('B')} className="absolute right-1 text-slate-300 hover:text-white cursor-pointer"><ChevronRight size={16} /></button>
              <button type="button" onClick={multiply} className="w-8 h-8 bg-slate-100 rounded-lg text-slate-800 text-xs font-bold border border-slate-300 shadow-inner cursor-pointer">OK</button>
            </div>
          </div>

          <div className="flex flex-col space-y-4 items-end">
            <button type="button" onClick={multiply} className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-black rounded-xl shadow-lg h-10 active:scale-95 transition cursor-pointer">AxB</button>
            <button type="button" onClick={add} className="w-full py-2 bg-blue-600 hover:bg-blue-700 text-white text-[10px] font-black rounded-xl shadow-lg h-10 active:scale-95 transition cursor-pointer">A+B</button>
          </div>
        </div>

        {/* Bottom Logo */}
        <div className="text-center py-4">
          <span className="text-slate-400 text-[10px] font-bold tracking-widest uppercase">Apna College Bihar</span>
        </div>
      </div>

      {/* ── Educational SEO Content ── */}
      <div className="bg-white p-6 md:p-10 rounded-3xl border border-slate-200/80 mt-10 max-w-4xl mx-auto prose prose-slate max-w-none shadow-sm mb-12">
        <h2 className="text-2xl font-black text-slate-900 uppercase tracking-tighter mb-4">Advanced Engineering Matrix Calculator (4x4)</h2>
        <p>
          Matrices are the mathematical foundation of modern engineering. From solving complex systems of linear equations in Electrical Circuit Theory (using mesh and nodal analysis) to executing 3D spatial transformations in Computer Graphics and Civil Engineering Structural Analysis, mastering matrix algebra is essential. Our <strong>Online Matrix Calculator</strong> helps BEU engineering students rapidly compute and verify manual calculations before semester exams.
        </p>

        <h3 className="text-xl font-bold mt-8 mb-4">Core Matrix Operations Supported</h3>
        <p>
          This calculator supports comprehensive 4x4 matrix operations, allowing you to execute computations that would normally take 15-20 minutes manually in under a second:
        </p>
        <ul>
          <li>
            <strong>Matrix Addition (A + B):</strong> Useful in quantum mechanics and signal processing where linear superposition of states or signals is required.
          </li>
          <li>
            <strong>Matrix Multiplication (A × B):</strong> Essential for linear transformations in robotics kinematics and state-space equations in control systems.
          </li>
        </ul>

        <h3 className="text-xl font-bold mt-8 mb-4">How to Use the Calculator</h3>
        <p>
          Designed to emulate the Casio ClassWiz fx-991CW layout approved inside Bihar Engineering University examination halls.
        </p>
        <p>
          <strong>Step 1:</strong> Select Matrix A or Matrix B.<br />
          <strong>Step 2:</strong> Input your numerical values into the 4x4 grid (leave unused cells as 0 for 2x2 or 3x3 matrices).<br />
          <strong>Step 3:</strong> Tap AxB or A+B to view the result matrix instantly on the LCD screen.
        </p>
      </div>
    </div>
  );
}
