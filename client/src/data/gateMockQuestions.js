// Full 65-Question (100 Marks) GATE 2027 CBT Question Bank Generator
// Pattern: 10 General Aptitude (5x1M + 5x2M = 15M) + 55 Subject/Maths (25x1M + 30x2M = 85M) = 65 Questions, 100 Marks

export const GA_10_QUESTIONS = [
  {
    id: 'ga-1',
    section: 'General Aptitude',
    type: 'MCQ',
    marks: 1,
    negative: 1 / 3,
    question: 'If P + Q = 10 and P × Q = 21, what is the value of P³ + Q³?',
    options: ['370', '400', '340', '430'],
    answer: '370',
    explanation: 'P³ + Q³ = (P + Q)³ − 3PQ(P + Q) = 1000 − 630 = 370.'
  },
  {
    id: 'ga-2',
    section: 'General Aptitude',
    type: 'MCQ',
    marks: 1,
    negative: 1 / 3,
    question: 'Choose the most appropriate word: "Despite the heavy rain, the engineers _______ to complete the bridge inspection on schedule."',
    options: ['persisted', 'desisted', 'resisted', 'assisted'],
    answer: 'persisted',
    explanation: '"Persisted" means continued firmly despite difficulty.'
  },
  {
    id: 'ga-3',
    section: 'General Aptitude',
    type: 'MCQ',
    marks: 1,
    negative: 1 / 3,
    question: 'What is the next number in the series: 2, 6, 12, 20, 30, ___?',
    options: ['42', '40', '44', '38'],
    answer: '42',
    explanation: 'Pattern is n(n+1): 1×2, 2×3, 3×4, 4×5, 5×6, 6×7 = 42.'
  },
  {
    id: 'ga-4',
    section: 'General Aptitude',
    type: 'MCQ',
    marks: 1,
    negative: 1 / 3,
    question: 'If "GATE" is coded as "HBUF", how is "EXAM" coded in the same language?',
    options: ['FYBN', 'FYBM', 'FXBN', 'GZCO'],
    answer: 'FYBN',
    explanation: 'Each letter is shifted forward by +1: E→F, X→Y, A→B, M→N.'
  },
  {
    id: 'ga-5',
    section: 'General Aptitude',
    type: 'MCQ',
    marks: 1,
    negative: 1 / 3,
    question: 'A fair six-sided die is rolled once. What is the probability of getting a prime number?',
    options: ['1/2', '1/3', '2/3', '1/6'],
    answer: '1/2',
    explanation: 'Prime faces on a die are {2, 3, 5}. Probability = 3/6 = 1/2.'
  },
  {
    id: 'ga-6',
    section: 'General Aptitude',
    type: 'NAT',
    marks: 2,
    negative: 0,
    question: 'A train 150 m long passes a pole in 15 seconds and another train of the same length travelling in the opposite direction in 12 seconds. What is the speed of the second train in km/h?',
    answer: '54',
    explanation: 'Speed of 1st train = 10 m/s. Combined = 300/12 = 25 m/s. 2nd train = 15 m/s = 54 km/h.'
  },
  {
    id: 'ga-7',
    section: 'General Aptitude',
    type: 'MCQ',
    marks: 2,
    negative: 2 / 3,
    question: 'In a class of 60 students, 40% are girls. The average weight of the boys is 62 kg and that of the girls is 52 kg. What is the average weight of the whole class?',
    options: ['58 kg', '57 kg', '56.5 kg', '59 kg'],
    answer: '58 kg',
    explanation: '(24×52 + 36×62) / 60 = 3480 / 60 = 58 kg.'
  },
  {
    id: 'ga-8',
    section: 'General Aptitude',
    type: 'MSQ',
    marks: 2,
    negative: 0,
    question: 'Which of the following statements is/are ALWAYS true for any real numbers x and y?',
    options: ['|x + y| ≤ |x| + |y|', '|x − y| ≥ ||x| − |y||', '(x + y)² ≥ x² + y²', 'x² + y² ≥ 2xy'],
    answer: ['|x + y| ≤ |x| + |y|', '|x − y| ≥ ||x| − |y||', 'x² + y² ≥ 2xy'],
    explanation: 'Triangle inequality and (x−y)² ≥ 0 always hold; (x+y)² ≥ x²+y² fails when xy < 0.'
  },
  {
    id: 'ga-9',
    section: 'General Aptitude',
    type: 'NAT',
    marks: 2,
    negative: 0,
    question: 'A shopkeeper marks an article 40% above cost price and offers a 20% discount. What is the percentage profit earned?',
    answer: '12',
    explanation: 'SP = 1.40 × 0.80 × CP = 1.12 × CP → 12% profit.'
  },
  {
    id: 'ga-10',
    section: 'General Aptitude',
    type: 'MCQ',
    marks: 2,
    negative: 2 / 3,
    question: 'If log₁₀(2) = 0.3010, how many digits are there in 2¹⁰⁰?',
    options: ['31', '30', '32', '29'],
    answer: '31',
    explanation: 'Digits = floor(100 × 0.3010) + 1 = 30 + 1 = 31.'
  }
];

const BRANCH_CORE_SEED = {
  CS: [
    {
      type: 'MCQ', marks: 1, negative: 1 / 3,
      question: 'What is the worst-case time complexity of inserting n elements into an initially empty binary min-heap one by one?',
      options: ['O(n log n)', 'O(n)', 'O(log n)', 'O(n²)'], answer: 'O(n log n)',
      explanation: 'Each insertion takes O(log n); n insertions take O(n log n).'
    },
    {
      type: 'NAT', marks: 2, negative: 0,
      question: 'A system has 32-bit virtual addresses and a page size of 4 KB. If each page table entry is 4 bytes, what is the size of a single-level page table (in MB)?',
      answer: '4',
      explanation: 'Pages = 2³² / 2¹² = 2²⁰. Size = 2²⁰ × 4 B = 4 MB.'
    },
    {
      type: 'MSQ', marks: 2, negative: 0,
      question: 'Which of the following problems are decidable for Context-Free Grammars (CFGs)?',
      options: ['Emptiness', 'Finiteness', 'Membership', 'Equivalence of two CFGs'],
      answer: ['Emptiness', 'Finiteness', 'Membership'],
      explanation: 'Emptiness, Finiteness, and Membership are decidable; Equivalence is undecidable.'
    },
    {
      type: 'MCQ', marks: 2, negative: 2 / 3,
      question: 'In TCP, if cwnd = 16 KB, ssthresh = 32 KB, and a timeout occurs (MSS = 1 KB), what are the new ssthresh and cwnd?',
      options: ['ssthresh = 8 KB, cwnd = 1 KB', 'ssthresh = 16 KB, cwnd = 8 KB', 'ssthresh = 8 KB, cwnd = 8 KB', 'ssthresh = 32 KB, cwnd = 1 KB'],
      answer: 'ssthresh = 8 KB, cwnd = 1 KB',
      explanation: 'On timeout, ssthresh = cwnd/2 = 8 KB and cwnd resets to 1 MSS = 1 KB.'
    },
    {
      type: 'NAT', marks: 1, negative: 0,
      question: 'How many minimum 2-input NAND gates are required to implement F = A + B·C?',
      answer: '3',
      explanation: 'F = ((A)\' · (BC)\')\' requires 3 NAND gates.'
    }
  ],
  EC: [
    {
      type: 'MCQ', marks: 1, negative: 1 / 3,
      question: 'In an intrinsic semiconductor at T = 300 K, the Fermi level lies:',
      options: ['Near the middle of the band gap', 'Inside the conduction band', 'Inside the valence band', 'At the valence band edge'],
      answer: 'Near the middle of the band gap',
      explanation: 'For intrinsic semiconductors, E_F lies near mid-gap.'
    },
    {
      type: 'NAT', marks: 2, negative: 0,
      question: 'An ideal op-amp inverting amplifier has R_in = 2 kΩ and R_f = 10 kΩ. If V_in = 0.5 V, what is |V_out| in Volts?',
      answer: '2.5',
      explanation: '|V_out| = (10/2) × 0.5 = 2.5 V.'
    },
    {
      type: 'MSQ', marks: 2, negative: 0,
      question: 'Which of the following modulation schemes have constant amplitude envelope?',
      options: ['BPSK', 'BFSK', 'MSK', '16-QAM'],
      answer: ['BFSK', 'MSK'],
      explanation: 'BFSK and MSK maintain constant envelope.'
    }
  ],
  EE: [
    {
      type: 'MCQ', marks: 1, negative: 1 / 3,
      question: 'A 4-pole, 50 Hz induction motor runs at 1440 rpm. What is its percentage slip?',
      options: ['4%', '5%', '3%', '2%'], answer: '4%',
      explanation: 'N_s = 1500 rpm. Slip = (1500 − 1440)/1500 = 4%.'
    },
    {
      type: 'NAT', marks: 2, negative: 0,
      question: 'A series RLC circuit has R = 10 Ω, L = 0.1 H, C = 100 µF. What is the resonant frequency ω₀ in rad/s?',
      answer: '316.2',
      explanation: 'ω₀ = 1/√(0.1 × 10⁻⁴) ≈ 316.23 rad/s.'
    },
    {
      type: 'MSQ', marks: 2, negative: 0,
      question: 'Which of the following methods are used for power system load flow analysis?',
      options: ['Gauss-Seidel', 'Newton-Raphson', 'Fast Decoupled', 'Runge-Kutta'],
      answer: ['Gauss-Seidel', 'Newton-Raphson', 'Fast Decoupled'],
      explanation: 'Runge-Kutta is for transient stability ODEs, not static load flow.'
    }
  ],
  ME: [
    {
      type: 'MCQ', marks: 1, negative: 1 / 3,
      question: 'For an ideal Otto cycle with compression ratio r = 8 and γ = 1.4, the thermal efficiency is approximately:',
      options: ['56.5%', '48.2%', '62.1%', '42.0%'], answer: '56.5%',
      explanation: 'η = 1 − 8^(-0.4) ≈ 56.5%.'
    },
    {
      type: 'NAT', marks: 2, negative: 0,
      question: 'A simply supported beam of span 4 m carries a central point load of 10 kN. What is the maximum bending moment (in kN·m)?',
      answer: '10',
      explanation: 'M_max = WL/4 = (10 × 4)/4 = 10 kN·m.'
    },
    {
      type: 'MSQ', marks: 2, negative: 0,
      question: 'Which of the following are intensive thermodynamic properties?',
      options: ['Temperature', 'Pressure', 'Density', 'Enthalpy'],
      answer: ['Temperature', 'Pressure', 'Density'],
      explanation: 'Enthalpy depends on mass (extensive); the rest are intensive.'
    }
  ],
  CE: [
    {
      type: 'MCQ', marks: 1, negative: 1 / 3,
      question: 'As per IS 456:2000, what is the minimum grade of reinforced concrete for moderate exposure condition?',
      options: ['M25', 'M20', 'M15', 'M30'], answer: 'M25',
      explanation: 'IS 456 specifies M25 for moderate exposure.'
    },
    {
      type: 'NAT', marks: 2, negative: 0,
      question: 'A soil sample has void ratio e = 0.60 and specific gravity G = 2.70. What is its dry unit weight γ_d (kN/m³, γ_w = 9.81)?',
      answer: '16.55',
      explanation: 'γ_d = (2.70 × 9.81)/1.60 = 16.55 kN/m³.'
    }
  ],
  AE: [
    {
      type: 'MCQ', marks: 1, negative: 1 / 3,
      question: 'In steady, inviscid, incompressible flow along a streamline, Bernoulli’s equation states that:',
      options: ['p + ½ρV² + ρgz = constant', 'p + ρV² = constant', 'p − ½ρV² = constant', 'ρV + p = constant'],
      answer: 'p + ½ρV² + ρgz = constant',
      explanation: 'Standard Bernoulli equation along a streamline.'
    },
    {
      type: 'NAT', marks: 2, negative: 0,
      question: 'An aircraft wing of area 20 m² flies at 100 m/s at sea level (ρ = 1.225 kg/m²) with C_L = 0.4. What is the lift force in kN?',
      answer: '49',
      explanation: 'L = ½ ρ V² S C_L = 0.5 × 1.225 × 10000 × 20 × 0.4 = 49,000 N = 49 kN.'
    },
    {
      type: 'MCQ', marks: 2, negative: 2 / 3,
      question: 'For an ideal Brayton cycle, thermal efficiency depends primarily on:',
      options: ['Pressure ratio', 'Mass flow rate', 'Turbine inlet temperature only', 'Ambient humidity'],
      answer: 'Pressure ratio',
      explanation: 'η = 1 − (1 / r_p^((γ−1)/γ)), depending on pressure ratio r_p.'
    }
  ]
};

// Generate mathematically verified Engineering Mathematics & Core Analytical questions to reach exact 55 subject questions (25 x 1M + 30 x 2M = 85 Marks)
function buildMathAndCoreQuestion(idx, code, marks) {
  const neg = marks === 1 ? 1 / 3 : 2 / 3;
  const n = (idx % 9) + 2;
  const m = ((idx * 3) % 7) + 2;
  const kind = idx % 8;

  if (kind === 0) {
    // Eigenvalue trace
    const trace = n + m;
    return {
      id: `${code}-gen-${idx}`,
      section: 'Core & Engg. Maths',
      type: 'NAT',
      marks,
      negative: 0,
      question: `If a 2×2 matrix A = [[${n}, 1], [3, ${m}]], what is the sum of the eigenvalues of matrix A?`,
      answer: String(trace),
      explanation: `Sum of eigenvalues equals Trace(A) = ${n} + ${m} = ${trace}.`
    };
  }
  if (kind === 1) {
    // Determinant
    const det = n * m - 2;
    return {
      id: `${code}-gen-${idx}`,
      section: 'Core & Engg. Maths',
      type: 'MCQ',
      marks,
      negative: neg,
      question: `What is the determinant of the matrix [[${n}, 2], [1, ${m}]]?`,
      options: [String(det), String(det + 2), String(det - 2), String(n + m)],
      answer: String(det),
      explanation: `det = (${n} × ${m}) − (2 × 1) = ${det}.`
    };
  }
  if (kind === 2) {
    // Limit
    const a = n + 1;
    const b = m;
    return {
      id: `${code}-gen-${idx}`,
      section: 'Core & Engg. Maths',
      type: 'MCQ',
      marks,
      negative: neg,
      question: `Evaluate lim(x→0) [sin(${a}x) / (${b}x)].`,
      options: [`${a}/${b}`, `${b}/${a}`, '1', '0'],
      answer: `${a}/${b}`,
      explanation: `Using lim(x→0) sin(kx)/(kx) = 1, the limit equals ${a}/${b}.`
    };
  }
  if (kind === 3) {
    // Definite integral
    const k = n;
    const val = (k * 8) / 3;
    const ans = Number.isInteger(val) ? String(val) : val.toFixed(2);
    return {
      id: `${code}-gen-${idx}`,
      section: 'Core & Engg. Maths',
      type: 'NAT',
      marks,
      negative: 0,
      question: `Evaluate the definite integral ∫₀² (${k}x²) dx.`,
      answer: ans,
      explanation: `∫₀² ${k}x² dx = [${k}x³/3]₀² = ${k}×8/3 = ${ans}.`
    };
  }
  if (kind === 4) {
    // Probability
    const p = n;
    const tot = n + m;
    return {
      id: `${code}-gen-${idx}`,
      section: 'Core & Engg. Maths',
      type: 'MCQ',
      marks,
      negative: neg,
      question: `A bag contains ${p} red balls and ${m} blue balls. If one ball is drawn at random, what is the probability that it is red?`,
      options: [`${p}/${tot}`, `${m}/${tot}`, `1/${tot}`, `${p}/${m}`],
      answer: `${p}/${tot}`,
      explanation: `Favorable = ${p}, Total = ${tot}, so P(red) = ${p}/${tot}.`
    };
  }
  if (kind === 5) {
    // Vector dot product
    const dot = n * 2 + m * 3 - 1;
    return {
      id: `${code}-gen-${idx}`,
      section: 'Core & Engg. Maths',
      type: 'NAT',
      marks,
      negative: 0,
      question: `Find the dot product a · b for vectors a = (${n}i + ${m}j + k) and b = (2i + 3j − k).`,
      answer: String(dot),
      explanation: `a · b = (${n}×2) + (${m}×3) + (1×−1) = ${dot}.`
    };
  }
  if (kind === 6) {
    // MSQ properties
    return {
      id: `${code}-gen-${idx}`,
      section: 'Core & Engg. Maths',
      type: 'MSQ',
      marks,
      negative: 0,
      question: `For any real symmetric matrix M (Set #${idx}), which of the following statements are ALWAYS true?`,
      options: [
        'All eigenvalues of M are real',
        'Eigenvectors corresponding to distinct eigenvalues are orthogonal',
        'M is always invertible',
        'Mᵀ = M'
      ],
      answer: [
        'All eigenvalues of M are real',
        'Eigenvectors corresponding to distinct eigenvalues are orthogonal',
        'Mᵀ = M'
      ],
      explanation: 'A real symmetric matrix has Mᵀ=M, real eigenvalues, and orthogonal eigenvectors for distinct eigenvalues; it need not be invertible (0 can be an eigenvalue).'
    };
  }
  // Complex modulus
  const sq = n * n + m * m;
  return {
    id: `${code}-gen-${idx}`,
    section: 'Core & Engg. Maths',
    type: 'NAT',
    marks,
    negative: 0,
    question: `If z = ${n} + ${m}i, what is the value of |z|²?`,
    answer: String(sq),
    explanation: `|z|² = ${n}² + ${m}² = ${n * n} + ${m * m} = ${sq}.`
  };
}

export function buildFull65GatePaper(code) {
  const seed =
    BRANCH_CORE_SEED[code] ||
    (code === 'DA'
      ? BRANCH_CORE_SEED.CS
      : code === 'IN'
      ? BRANCH_CORE_SEED.EC
      : code === 'PI' || code === 'RA'
      ? BRANCH_CORE_SEED.ME
      : BRANCH_CORE_SEED.AE);

  const coreSeedTagged = seed.map((q, i) => ({
    ...q,
    id: `${code}-seed-${i}`,
    section: 'Core & Engg. Maths'
  }));

  // Official GATE subject distribution: 25 questions of 1 mark + 30 questions of 2 marks = 55 questions (85 marks)
  const oneMarkPool = coreSeedTagged.filter((q) => q.marks === 1);
  const twoMarkPool = coreSeedTagged.filter((q) => q.marks === 2);

  let genIdx = 1;
  while (oneMarkPool.length < 25) {
    oneMarkPool.push(buildMathAndCoreQuestion(genIdx++, code, 1));
  }
  while (twoMarkPool.length < 30) {
    twoMarkPool.push(buildMathAndCoreQuestion(genIdx++, code, 2));
  }

  const subject55 = [...oneMarkPool.slice(0, 25), ...twoMarkPool.slice(0, 30)];
  return [...GA_10_QUESTIONS, ...subject55];
}
