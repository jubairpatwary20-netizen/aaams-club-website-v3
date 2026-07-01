/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { 
  Users, 
  FlameKindling, 
  UserCheck, 
  Mail, 
  Building, 
  Clock, 
  Sparkles, 
  GraduationCap, 
  Quote 
} from "lucide-react";
import { ExecutiveMember, FounderProfile, AdvisorMember } from "../types";

interface PagePeopleProps {
  mode: "executives" | "founders" | "advisors";
  executives: ExecutiveMember[];
  founders: FounderProfile[];
  advisors: AdvisorMember[];
}

export default function PagePeople({
  mode,
  executives,
  founders,
  advisors
}: PagePeopleProps) {
  return (
    <div className="space-y-12 pb-16 text-left animate-in fade-in duration-200">
      
      {/* HEADER HERO PLATE */}
      <div className="bg-brand-blue-950 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800 math-grid">
        <div className="max-w-7xl mx-auto space-y-3">
          <span className="text-[10px] font-extrabold text-brand-green-500 uppercase tracking-widest bg-slate-900 border border-slate-800 px-2.5 py-0.5 rounded">
            {mode === "executives" ? "Student Governing Council" : 
             mode === "founders" ? "Honorary Life Members" : "Academic Council & Advisors"}
          </span>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-none text-white font-display">
            {mode === "executives" ? "Executive Committee (EC)" : 
             mode === "founders" ? "The Founders' Council" : "The Advisory Board"}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl font-light">
            {mode === "executives" ? "Meet the active student leaders managing budgets, organizing weekly workshops, and scheduling events." : 
             mode === "founders" ? "The founding board behind the inception of AAAM&S Club, guiding the scientific legacy forward." : "Our administrative pillars, academic evaluators, and mathematics/science faculty mentors."}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* ======================================= */}
        {/* EXECUTIVE COMMITTEE PANEL */}
        {/* ======================================= */}
        {mode === "executives" && (
          <div className="space-y-10">
            {/* Lead Executive grid (President & VP side-by-side) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {executives.filter(ex => ex.position === "President" || ex.position === "Vice President").map(ex => (
                <div 
                  key={ex.id} 
                  id={`exec-card-lead-${ex.id}`}
                  className="bg-white rounded border border-slate-150 p-6 sm:p-8 hover:border-slate-250 transition-all flex flex-col sm:flex-row gap-6"
                >
                  <img 
                    src={ex.photoUrl} 
                    alt={ex.name} 
                    className="w-24 h-24 sm:w-28 sm:h-28 rounded object-cover shrink-0 mx-auto border border-slate-100" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="space-y-3 flex-1 text-center sm:text-left">
                    <span className="inline-block px-2.5 py-0.5 rounded bg-brand-blue-950 text-brand-green-500 text-[9px] font-extrabold uppercase tracking-wider">
                      {ex.position}
                    </span>
                    <div>
                      <h3 className="text-base font-black text-slate-900 tracking-tight leading-none">{ex.name}</h3>
                      <p className="text-[11px] text-brand-green-600 font-bold uppercase mt-1">{ex.academicYear} &bull; {ex.department}</p>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed font-light">{ex.shortBio}</p>
                    {ex.email && (
                      <p className="text-[11px] text-slate-400 font-medium">✉️ {ex.email}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* General Officers grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {executives.filter(ex => ex.position !== "President" && ex.position !== "Vice President").map(ex => (
                <div 
                  key={ex.id} 
                  id={`exec-card-officer-${ex.id}`}
                  className="bg-white rounded border border-slate-150 p-5 hover:border-slate-250 transition-all text-center space-y-4"
                >
                  <img 
                    src={ex.photoUrl} 
                    alt={ex.name} 
                    className="w-20 h-20 rounded-full object-cover mx-auto border border-slate-100" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="space-y-2">
                    <span className="inline-block px-2 py-0.5 rounded bg-blue-50 text-brand-blue-800 text-[9px] font-extrabold uppercase">
                      {ex.position}
                    </span>
                    <h4 className="text-xs sm:text-sm font-black text-slate-800 tracking-tight leading-tight">{ex.name}</h4>
                    <p className="text-[10px] text-slate-400 font-bold">{ex.academicYear} &bull; {ex.department}</p>
                  </div>
                  <p className="text-xs text-slate-500 font-light leading-relaxed line-clamp-3">{ex.shortBio}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ======================================= */}
        {/* FOUNDERS' COUNCIL PANEL */}
        {/* ======================================= */}
        {mode === "founders" && (
          <div className="space-y-16">
            
            {/* Founders' personal quote logs */}
            <div className="space-y-10">
              {founders.map((fnd) => (
                <div 
                  key={fnd.id} 
                  id={`founder-card-${fnd.id}`}
                  className="bg-white rounded border border-slate-150 p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row gap-8 items-start hover:border-brand-green-500/40 transition-all text-left relative"
                >
                  <div className="shrink-0 mx-auto lg:mx-0 w-32 h-32 rounded overflow-hidden border border-slate-100 relative">
                    <img src={fnd.photoUrl} alt={fnd.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>

                  <div className="space-y-4 flex-1">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 border-b border-slate-100 pb-3">
                      <div>
                        <h3 className="text-lg font-black text-brand-blue-950 tracking-tight font-display">{fnd.name}</h3>
                        <p className="text-xs text-brand-green-600 font-bold uppercase">{fnd.designation}</p>
                      </div>
                      <span className="text-[9px] font-extrabold px-2 py-0.5 rounded bg-emerald-50 text-brand-green-600 border border-emerald-100 uppercase">
                        Founder Member
                      </span>
                    </div>

                    {/* Quotation Plate */}
                    <div className="p-4 bg-slate-50 border border-slate-200/60 rounded italic text-xs sm:text-sm text-slate-700 font-medium leading-relaxed font-light">
                      &ldquo;{fnd.quote}&rdquo;
                    </div>

                    <div className="space-y-2">
                      <p className="text-xs font-bold uppercase text-slate-400 tracking-wider">Message to the Scholars:</p>
                      <p className="text-xs sm:text-sm text-slate-600 font-light leading-relaxed whitespace-pre-line">
                        {fnd.message}
                      </p>
                    </div>

                    <div className="p-4 bg-slate-50 rounded border border-slate-150 space-y-1">
                      <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Core Contributions:</p>
                      <p className="text-xs text-slate-600 leading-relaxed font-light italic">
                        {fnd.contribution}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Inception Legacy Timeline */}
            <div className="border-t border-slate-200 pt-12 space-y-8">
              <div className="text-center space-y-2">
                <FlameKindling className="w-8 h-8 text-brand-green-600 mx-auto" />
                <h3 className="text-lg sm:text-2xl font-black text-brand-blue-950 tracking-tight">Our Club Founding Inception Timeline</h3>
                <p className="text-xs text-slate-500 max-w-lg mx-auto font-light">From early concept mapping to official school registration.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                  { date: "August 2023", title: "Original Concept Drafts", desc: "Founders الشيخ মোঃ নাঈম and জুবায়ের হোসেন discuss drafting an active math modeling sandbox at Al-Amin Academy." },
                  { date: "November 2024", title: "Institutional Proposals", desc: "Founders Md. Golam Kibria and Mushfiqul Alam join forces to design Arduino hardware labs and seek principal permissions." },
                  { date: "31 August 2025", title: "Official Launch ESTD", desc: "The club is officially established. The principal cuts the launch ribbon, appointing initial advisors and registering the first 120 members." }
                ].map((item, idx) => (
                  <div key={idx} className="p-5 bg-white border border-slate-150 rounded relative text-center space-y-3">
                    <span className="w-8 h-8 rounded-full bg-slate-900 text-brand-green-500 flex items-center justify-center font-bold text-xs mx-auto border border-slate-800">
                      {idx+1}
                    </span>
                    <p className="text-xs font-black text-brand-green-600 uppercase">{item.date}</p>
                    <h4 className="text-xs sm:text-sm font-extrabold text-slate-800">{item.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed font-light">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ======================================= */}
        {/* ADVISORY BOARD PANEL */}
        {/* ======================================= */}
        {mode === "advisors" && (
          <div className="space-y-12">
            
            {/* Principal and Vice Principal key quotes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {advisors.filter(adv => adv.position === "Principal" || adv.position === "Vice Principal").map(adv => (
                <div 
                  key={adv.id} 
                  id={`advisor-card-${adv.id}`}
                  className="bg-white rounded border border-slate-150 p-6 sm:p-8 flex flex-col justify-between hover:border-slate-250 transition-all text-left shadow-xs"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <img src={adv.photoUrl} alt="" className="w-14 h-14 rounded-full object-cover shrink-0 border border-slate-100" referrerPolicy="no-referrer" />
                      <div>
                        <h3 className="text-base font-black text-slate-800 tracking-tight leading-tight">{adv.name}</h3>
                        <p className="text-xs text-brand-green-600 font-extrabold uppercase mt-0.5">{adv.position} &bull; Al-Amin Academy</p>
                      </div>
                    </div>
                    {adv.message && (
                      <div className="text-xs sm:text-sm text-slate-500 leading-relaxed font-light italic relative pt-2">
                        <Quote className="w-8 h-8 text-slate-100 absolute -top-1 -left-2 rotate-180 pointer-events-none" />
                        <span className="relative z-10 pl-6 block">
                          &ldquo;{adv.message}&rdquo;
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-6 pt-3 border-t border-slate-50">
                    Governing Advisory Board Member
                  </div>
                </div>
              ))}
            </div>

            {/* Other Teachers / Advisors Grid */}
            <div className="space-y-6 pt-6">
              <h3 className="text-xs font-extrabold uppercase text-slate-400 tracking-wider text-center">Faculty Advisors & Subject Mentors</h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {advisors.filter(adv => adv.position !== "Principal" && adv.position !== "Vice Principal").map(adv => (
                  <div 
                    key={adv.id} 
                    id={`advisor-faculty-${adv.id}`}
                    className="p-5 bg-white border border-slate-150 rounded text-center space-y-3"
                  >
                    <img src={adv.photoUrl} alt="" className="w-14 h-14 rounded-full object-cover mx-auto border border-slate-100" referrerPolicy="no-referrer" />
                    <div>
                      <h4 className="text-xs sm:text-sm font-black text-slate-800 leading-tight">{adv.name}</h4>
                      <p className="text-[11px] text-brand-green-600 font-extrabold uppercase mt-1">{adv.position}</p>
                      <p className="text-[10px] text-slate-400 font-medium mt-0.5">{adv.department}</p>
                    </div>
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
