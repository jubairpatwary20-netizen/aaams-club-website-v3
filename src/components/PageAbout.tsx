/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { 
  Building, 
  Target, 
  Eye, 
  ShieldCheck, 
  Search, 
  ChevronDown, 
  ChevronUp, 
  Download, 
  BookOpen, 
  Clock, 
  Heart, 
  Compass, 
  FlameKindling,
  Terminal,
  FileSpreadsheet
} from "lucide-react";
import { ClubHistorySection, ConstitutionArticle } from "../types";

interface PageAboutProps {
  history: ClubHistorySection[];
  constitution: ConstitutionArticle[];
  isConstitutionOnly?: boolean;
}

export default function PageAbout({ history, constitution, isConstitutionOnly = false }: PageAboutProps) {
  // Search state for constitution
  const [searchQuery, setSearchQuery] = useState("");
  // Accordion active chapters state (map of chapter title to isExpanded)
  const [expandedArticles, setExpandedArticles] = useState<Record<string, boolean>>({});

  const toggleArticle = (id: string) => {
    setExpandedArticles(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleDownloadConstitution = () => {
    alert("📥 Simulated PDF Download:\n\nAl_Amin_Academy_Math_Science_Club_Constitution_ESTD_2025.pdf is ready! Downloading has initiated in your browser.");
  };

  // Filter constitution based on search query
  const filteredConstitution = useMemo(() => {
    if (!searchQuery.trim()) return constitution;
    const lower = searchQuery.toLowerCase();
    return constitution.filter(
      art => 
        art.title.toLowerCase().includes(lower) || 
        art.content.toLowerCase().includes(lower) || 
        art.chapter.toLowerCase().includes(lower) || 
        art.articleNumber.toLowerCase().includes(lower)
    );
  }, [constitution, searchQuery]);

  // Group constitution articles by Chapter for accordion display
  const groupedConstitution = useMemo(() => {
    const groups: Record<string, ConstitutionArticle[]> = {};
    filteredConstitution.forEach(art => {
      if (!groups[art.chapter]) {
        groups[art.chapter] = [];
      }
      groups[art.chapter].push(art);
    });
    return groups;
  }, [filteredConstitution]);

  return (
    <div className="space-y-16 pb-16 text-left">
      
      {!isConstitutionOnly ? (
        <>
          {/* ABOUT GENERAL SECTION */}
          
          {/* Header Banner */}
          <div className="bg-brand-blue-950 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800 math-grid">
            <div className="max-w-7xl mx-auto space-y-3">
              <span className="text-[10px] font-extrabold text-brand-green-500 uppercase tracking-widest bg-slate-900 border border-slate-800 px-2.5 py-0.5 rounded">
                FOUNDED 31 AUGUST 2025
              </span>
              <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-none text-white">
                Our Legacy, Mission & Vision
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 max-w-2xl font-light">
                Discover the timeline, institutional values, and educational objectives that drive Al-Amin Academy Math & Science Club.
              </p>
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 pt-8">
            {/* Left side: History & values (8 cols) */}
            <div className="lg:col-span-8 space-y-12">
              
              {/* Club History */}
              <div className="space-y-6">
                <h2 className="text-xl sm:text-2xl font-black text-brand-blue-950 tracking-tight flex items-center gap-2">
                  <Building className="w-5.5 h-5.5 text-brand-green-600" />
                  <span>The Legacy & Chronology</span>
                </h2>
                
                <div className="relative border-l border-slate-200 pl-6 ml-3 space-y-8 pt-2">
                  {history.map((hist) => (
                    <div key={hist.id} className="relative">
                      {/* Chronology dot */}
                      <span className="absolute -left-[31px] top-1 w-3.5 h-3.5 rounded-full bg-brand-green-600 border-4 border-white shadow-xs"></span>
                      
                      <div className="space-y-2">
                        <span className="text-[10px] font-extrabold text-brand-green-600 bg-teal-50 border border-teal-100/30 px-2 py-0.5 rounded">
                          {hist.year}
                        </span>
                        <h3 className="text-sm sm:text-base font-extrabold text-slate-800 tracking-tight">{hist.title}</h3>
                        <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-light">
                          {hist.content}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mission & Vision */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4">
                <div className="p-6 bg-white rounded border border-slate-150 space-y-4">
                  <div className="w-10 h-10 rounded bg-slate-900 flex items-center justify-center text-white">
                    <Target className="w-5 h-5 text-brand-green-500" />
                  </div>
                  <h3 className="text-sm font-extrabold text-slate-900">Our Strategic Mission</h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-light">
                    To eliminate routine memorization by engaging students in practical experimentation. We build logic models, debug custom applications, and program Arduino microcontrollers to cultivate real-world competence.
                  </p>
                </div>

                <div className="p-6 bg-white rounded border border-slate-150 space-y-4">
                  <div className="w-10 h-10 rounded bg-slate-900 flex items-center justify-center text-white">
                    <Eye className="w-5 h-5 text-brand-green-500" />
                  </div>
                  <h3 className="text-sm font-extrabold text-slate-900">Our Shared Vision</h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-light">
                    To establish Al-Amin Academy as a premier national powerhouse for high school innovation, sending delegates to International Olympiads and cultivating future engineers, software architects, and researchers.
                  </p>
                </div>
              </div>

              {/* Core Values */}
              <div className="space-y-4">
                <h3 className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">Our Governing Core Values</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {[
                    { title: "Logical Rigor", desc: "Placing proof, accuracy, and systemic reasoning at the forefront of mathematics." },
                    { title: "Empirical Truth", desc: "Validating theories via real lab tests, sensor nodes, and computational analysis." },
                    { title: "Social Progress", desc: "Directing projects to resolve local challenges, environmental erosion, and campus automation." }
                  ].map((val, idx) => (
                    <div key={idx} className="p-4 bg-white border border-slate-150 rounded">
                      <h4 className="text-xs font-bold text-slate-800">{val.title}</h4>
                      <p className="text-[11px] text-slate-400 mt-1 leading-relaxed font-light">{val.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Right side: Key Objectives & Highlights (4 cols) */}
            <div className="lg:col-span-4 space-y-8">
              
              <div className="p-6 bg-brand-blue-950 text-slate-300 rounded space-y-6 shadow-sm border border-slate-800">
                <h3 className="text-white text-xs font-bold tracking-wider uppercase pb-2 border-b border-slate-800">
                  Core Objectives
                </h3>
                
                <ul className="space-y-3.5 text-xs font-light leading-relaxed">
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-slate-900 text-brand-green-500 flex items-center justify-center text-[10px] font-black shrink-0 border border-slate-800">1</span>
                    <span>Train junior scholars for Division and National Mathematical and Science Olympiads.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-slate-900 text-brand-green-500 flex items-center justify-center text-[10px] font-black shrink-0 border border-slate-800">2</span>
                    <span>Host the grand annual Science Carnival featuring project showcases.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-slate-900 text-brand-green-500 flex items-center justify-center text-[10px] font-black shrink-0 border border-slate-800">3</span>
                    <span>Publish scientific review letters and peer high-school project newsletters.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-slate-900 text-brand-green-500 flex items-center justify-center text-[10px] font-black shrink-0 border border-slate-800">4</span>
                    <span>Nurture female participation in STEM programs across the school campus.</span>
                  </li>
                </ul>
              </div>

              <div className="p-6 border border-slate-150 rounded space-y-4 text-center bg-white">
                <Compass className="w-8 h-8 text-brand-green-600 mx-auto" />
                <h3 className="text-xs font-extrabold uppercase text-brand-blue-950 tracking-wider">Constitutional Rules</h3>
                <p className="text-xs text-slate-500 leading-relaxed font-light">
                  Our activities are guided by an official administrative charter. Search constitutional clauses directly in our interactive archive.
                </p>
                <button
                  id="go-constitution-btn"
                  onClick={() => {
                    const el = document.getElementById("constitution-title-anchor");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="w-full py-2 bg-brand-blue-950 text-white rounded text-xs font-bold hover:bg-slate-900 transition-colors cursor-pointer"
                >
                  Search Constitution Clauses
                </button>
              </div>

            </div>
          </div>
        </>
      ) : null}

      {/* CONSTITUTION ACTIVE SECTION */}
      <section id="constitution-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div id="constitution-title-anchor" className="p-6 bg-white border border-slate-150 rounded flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div>
            <h2 className="text-xl sm:text-2xl font-black text-brand-blue-950 tracking-tight flex items-center gap-2">
              <FileSpreadsheet className="w-6 h-6 text-brand-green-600" />
              <span>Official Charter & Constitution</span>
            </h2>
            <p className="text-xs text-slate-500 mt-1 font-light">
              Search and explore the regulatory articles detailing committee codes, membership conditions, and the ownership handover policy.
            </p>
          </div>
          <button
            id="download-const-pdf"
            onClick={handleDownloadConstitution}
            className="flex items-center justify-center gap-1.5 px-4 py-2 border border-slate-200 hover:border-brand-green-500 hover:bg-teal-50/20 hover:text-brand-green-600 rounded text-xs font-bold text-slate-700 transition-all cursor-pointer bg-white"
          >
            <Download className="w-4 h-4 shrink-0" />
            <span>Download PDF Constitution</span>
          </button>
        </div>

        {/* Dynamic Search Box */}
        <div className="relative mb-8 max-w-xl">
          <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
            <Search className="w-4 h-4" />
          </div>
          <input
            type="text"
            id="constitution-search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search clauses (e.g. 'President', 'Ownership', 'Article 1.2')..."
            className="w-full text-xs sm:text-sm p-3.5 pl-10 border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-brand-green-500 focus:border-transparent transition-all shadow-inner bg-white"
          />
          {searchQuery && (
            <button
              id="clear-const-search"
              onClick={() => setSearchQuery("")}
              className="absolute right-3.5 top-3.5 text-xs text-slate-400 hover:text-slate-600 font-semibold"
            >
              Clear
            </button>
          )}
        </div>

        {/* Accordion List grouped by Chapters */}
        <div className="space-y-6">
          {Object.keys(groupedConstitution).length === 0 ? (
            <div className="p-8 bg-white border border-slate-150 rounded text-center space-y-2">
              <p className="text-sm font-extrabold text-slate-600">No matching articles found</p>
              <p className="text-xs text-slate-400 font-light">Try searching for other key terms like &apos;Membership&apos;, &apos;Super Admin&apos;, or &apos;Tenure&apos;.</p>
            </div>
          ) : (
            Object.keys(groupedConstitution).map((chapterTitle) => (
              <div 
                key={chapterTitle} 
                id={`chapter-card-${chapterTitle.replace(/\s+/g, '-').toLowerCase()}`}
                className="bg-white rounded border border-slate-150 overflow-hidden shadow-xs"
              >
                <div className="bg-brand-blue-950 text-white px-5 py-3">
                  <h3 className="text-xs sm:text-sm font-extrabold tracking-tight uppercase text-brand-green-500">
                    {chapterTitle}
                  </h3>
                </div>

                <div className="divide-y divide-slate-100">
                  {groupedConstitution[chapterTitle].map((art) => {
                    const isExpanded = !!expandedArticles[art.id];
                    return (
                      <div key={art.id} id={`article-${art.id}`} className="p-4 sm:p-5 text-left">
                        <button
                          id={`article-btn-${art.id}`}
                          onClick={() => toggleArticle(art.id)}
                          className="w-full flex justify-between items-start gap-4 text-left font-bold text-slate-800 hover:text-brand-green-600 transition-colors focus:outline-none"
                        >
                          <div className="space-y-1">
                            <span className="text-[10px] font-extrabold text-brand-green-600 uppercase">
                              {art.articleNumber}
                            </span>
                            <h4 className="text-xs sm:text-sm font-black text-slate-800 leading-tight">
                              {art.title}
                            </h4>
                          </div>
                          <span className="p-1 rounded bg-slate-50 hover:bg-slate-100 text-slate-400">
                            {isExpanded ? <ChevronUp className="w-4.5 h-4.5" /> : <ChevronDown className="w-4.5 h-4.5" />}
                          </span>
                        </button>

                        {isExpanded && (
                          <div className="mt-4 text-xs sm:text-sm text-slate-500 leading-relaxed font-light pl-1 pt-1.5 border-t border-slate-50 animate-in fade-in duration-150">
                            {art.content}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>

      </section>

    </div>
  );
}
