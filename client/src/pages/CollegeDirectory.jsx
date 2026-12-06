import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Building2, Search, MapPin, Target, CheckCircle, ChevronRight, Globe, Layers } from 'lucide-react';
import { collegeData } from '../data/collegeData';
import SEO from '../components/SEO';
import Footer from '../components/Footer';

export default function CollegeDirectory() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredColleges, setFilteredColleges] = useState([]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const term = searchTerm.toLowerCase();
    const result = Object.entries(collegeData).filter(([slug, college]) => {
      return (
        college.name.toLowerCase().includes(term) ||
        college.shortName.toLowerCase().includes(term) ||
        college.location.toLowerCase().includes(term) ||
        (college.district && college.district.toLowerCase().includes(term)) ||
        slug.includes(term)
      );
    });
    setFilteredColleges(result);
  }, [searchTerm]);

  const seoSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "name": "All 38 Bihar Government Engineering Colleges | Apna College Bihar",
    "description": "Complete directory of all 38 government engineering colleges in Bihar under BEU. Find cutoffs, placements, fees, and admission details.",
    "url": "https://www.apnacollegebihar.online/colleges"
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] md:bg-transparent md:text-white font-['Inter'] relative overflow-hidden">
      <SEO 
        title="38+ Bihar Government Engineering Colleges | BEU List | Apna College Bihar"
        description="Complete list of all 38 government engineering colleges in Bihar. View UGEAC cutoffs, fees, placements, and campus details for MIT, BCE, GCE and all GECs."
        keywords="Bihar engineering colleges list, top 10 engineering colleges in bihar, BEU colleges, GEC bihar, MIT Muzaffarpur, UGEAC colleges list"
        schema={[seoSchema]}
      />

      <section className="bg-slate-900 md:bg-black/40 border-b border-transparent md:border-white/10 pt-24 pb-20 px-6 md:px-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('/grid.svg')] bg-center opacity-10"></div>
        <div className="container mx-auto max-w-6xl relative z-10 text-center">
          <span className="px-4 py-1.5 bg-blue-500/20 text-blue-400 border border-blue-500/30 rounded-full text-[10px] font-black uppercase tracking-widest inline-flex items-center gap-2 mb-6">
            <Building2 size={14} /> 38+ Institutions
          </span>
          <h1 className="text-3xl md:text-5xl font-[1000] text-white uppercase tracking-tighter mb-4">
            Engineering Colleges of Bihar
          </h1>
          <p className="text-slate-400 font-medium text-sm md:text-base max-w-2xl mx-auto">
            Explore all government engineering colleges affiliated with Bihar Engineering University (BEU). 
            Find detailed insights on admission, cutoffs, placements, and infrastructure.
          </p>
          
          <div className="max-w-2xl mx-auto mt-10 relative">
            <input 
              type="text" 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by college name, city or district..." 
              className="w-full bg-slate-800/80 border border-slate-700/80 text-white rounded-2xl py-4 pl-14 pr-6 placeholder:text-slate-500 focus:outline-none focus:border-blue-500/50 backdrop-blur-md"
            />
            <Search className="absolute left-5 top-1/2 transform -translate-y-1/2 text-slate-500" size={20} />
          </div>
        </div>
      </section>

      <section className="py-16 px-6 md:px-16">
        <div className="container mx-auto max-w-6xl">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-lg font-[1000] text-slate-900 md:text-white uppercase tracking-tighter">
              Showing {filteredColleges.length} Colleges
            </h2>
          </div>

          {filteredColleges.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredColleges.map(([slug, college]) => (
                <Link to={`/college/${slug}`} key={slug} className="group bg-white md:bg-black/35 rounded-[2rem] border border-slate-200 md:border-white/15 hover:border-blue-500/50 md:hover:border-cyan-400/60 hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col">
                  <div className="h-48 overflow-hidden relative">
                    <img 
                      src={college.gallery?.[0] || '/logo-acb.png'} 
                      alt={college.shortName} 
                      onError={(e) => { e.currentTarget.onerror = null; e.currentTarget.src = '/logo-acb.png'; }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent"></div>
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                       <span className="px-2.5 py-1 bg-white/20 backdrop-blur-md text-white border border-white/20 rounded-lg text-[9px] font-black uppercase tracking-widest flex items-center gap-1">
                         <Target size={10} /> {college.type}
                       </span>
                    </div>
                  </div>
                  
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-100 flex-shrink-0 p-1">
                        <img 
                          src={college.logo} 
                          alt="Logo" 
                          className="w-full h-full rounded-lg object-contain" 
                          onError={(e) => { e.target.onerror = null; e.target.src = college.fallbackLogo; }}
                        />
                      </div>
                      <div>
                        <h3 className="font-[900] text-slate-900 md:text-white uppercase tracking-tight text-[15px] leading-tight group-hover:text-blue-600 md:group-hover:text-cyan-300 transition-colors line-clamp-2">
                          {college.name}
                        </h3>
                      </div>
                    </div>

                    <div className="space-y-2 mb-6">
                       <div className="flex items-center gap-2 text-xs font-bold text-slate-500 md:text-slate-300">
                         <MapPin size={14} className="text-rose-500"/> {college.location}
                       </div>
                       <div className="flex items-center gap-2 text-xs font-bold text-slate-500 md:text-slate-300">
                         <Layers size={14} className="text-blue-500 md:text-cyan-400"/> {college.branches?.length || 4} B.Tech Branches
                       </div>
                       <div className="flex items-center gap-2 text-xs font-bold text-slate-500 md:text-slate-300">
                         <CheckCircle size={14} className="text-emerald-500 md:text-emerald-400"/> {college.approval}
                       </div>
                    </div>

                    <div className="mt-auto pt-4 border-t border-slate-100 md:border-white/10 flex items-center justify-between text-blue-600 md:text-cyan-300">
                      <span className="text-[10px] font-black uppercase tracking-widest">View Profile</span>
                      <div className="w-8 h-8 rounded-full bg-blue-50 md:bg-white/10 flex items-center justify-center group-hover:bg-blue-600 md:group-hover:bg-cyan-500 group-hover:text-white transition-colors">
                        <ChevronRight size={16} />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-white md:bg-black/35 rounded-3xl border border-slate-200 md:border-white/15">
              <Building2 size={48} className="text-slate-300 md:text-slate-500 mx-auto mb-4" />
              <h3 className="text-xl font-[1000] text-slate-900 md:text-white uppercase tracking-tight">No Colleges Found</h3>
              <p className="text-slate-500 md:text-slate-300 text-sm font-medium mt-2">Try adjusting your search keywords.</p>
            </div>
          )}
        </div>
      </section>

      {/* ── Educational SEO Content ── */}
      <section className="py-16 px-6 md:px-12 bg-white md:bg-black/35 border-t border-slate-200 md:border-white/15">
        <div className="container mx-auto max-w-5xl prose prose-slate md:prose-invert max-w-none text-left">
          <h2 className="text-2xl md:text-3xl font-black text-slate-900 md:text-white uppercase tracking-tighter mb-4">Complete Directory of Bihar Engineering Colleges</h2>
          <p>
            Welcome to the most comprehensive and updated directory of <strong>Engineering Colleges under Bihar Engineering University (BEU)</strong>. Whether you are a JEE Main aspirant preparing for UGEAC Counselling or a parent looking for the best technical institutions in Bihar, this directory provides detailed, verified profiles of all 38+ Government Engineering Colleges (GECs) and private institutes affiliated with BEU and approved by AICTE.
          </p>

          <h3 className="text-xl font-bold mt-8 mb-4">How to Choose the Best Engineering College in Bihar?</h3>
          <p>
            Choosing the right college is the first step toward a successful B.Tech career. The colleges in Bihar range from highly established institutions like <strong>BCE Bhagalpur</strong> and <strong>MIT Muzaffarpur</strong> to newly established but rapidly growing colleges like NCE Chandi and GEC Vaishali. Our directory helps you make an informed decision by providing crucial data points:
          </p>
          <ul>
            <li><strong>Available Branches:</strong> Check if your preferred branch (CSE, Civil, Mechanical, EEE) is offered.</li>
            <li><strong>Placement Statistics:</strong> Real, student-verified placement records and average package details.</li>
            <li><strong>Campus Facilities:</strong> Information about hostels, labs, libraries, and coding clubs.</li>
            <li><strong>UGEAC Cutoffs:</strong> Previous year closing ranks to help you predict your admission chances.</li>
          </ul>

          <h3 className="text-xl font-bold mt-8 mb-4">The Admission Process (UGEAC & BCECE)</h3>
          <p>
            Admissions to B.Tech programs in Bihar Engineering University are primarily conducted through the <strong>Under Graduate Engineering Admission Counselling (UGEAC)</strong> organized by BCECEB. The counselling is strictly based on your JEE Main scores. Click on any college profile above to view their historical cutoff trends, fee structure, and a direct map link to their campus. Empower your UGEAC choice-filling process with Apna College Bihar!
          </p>
        </div>
      </section>
    </div>
  );
}
