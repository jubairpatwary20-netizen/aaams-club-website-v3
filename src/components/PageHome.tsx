/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  ArrowRight, 
  Users, 
  Calendar, 
  Lightbulb, 
  Trophy, 
  Award, 
  Radio, 
  MapPin, 
  Clock, 
  ChevronRight,
  BookOpen,
  Mail,
  Zap,
  Sparkles,
  Heart,
  CheckCircle2
} from "lucide-react";
import { ClubSettings, Announcement, ClubEvent, Project, HomeStat, AwardItem } from "../types";
import { motion, AnimatePresence } from "motion/react";
import OfficialLogo from "./OfficialLogo";

interface PageHomeProps {
  settings: ClubSettings;
  stats: HomeStat[];
  announcements: Announcement[];
  events: ClubEvent[];
  projects: Project[];
  awards: AwardItem[];
  setCurrentPage: (page: string) => void;
}

export default function PageHome({
  settings,
  stats,
  announcements,
  events,
  projects,
  awards,
  setCurrentPage
}: PageHomeProps) {
  const [showJoinModal, setShowJoinModal] = useState(false);
  const [joinFormName, setJoinFormName] = useState("");
  const [joinFormClass, setJoinFormClass] = useState("Class 9");
  const [joinFormPref, setJoinFormPref] = useState("Mathematics");
  const [joinSuccess, setJoinSuccess] = useState(false);

  // Get newest items
  const featuredAnnouncement = announcements.find(a => a.isFeatured) || announcements[0];
  const secondaryNotices = announcements.filter(a => a.id !== featuredAnnouncement?.id).slice(0, 2);
  
  const upcomingEvents = events.filter(e => e.status === "Upcoming" || e.status === "Ongoing").slice(0, 3);
  const featuredProj = projects.find(p => p.isFeatured) || projects[0];
  const recentAwards = awards.slice(0, 2);

  const handleJoinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!joinFormName.trim()) return;
    setJoinSuccess(true);
    setTimeout(() => {
      setJoinSuccess(false);
      setShowJoinModal(false);
      setJoinFormName("");
    }, 4000);
  };

  const getStatIcon = (name: string) => {
    switch(name) {
      case "Users": return <Users className="w-6 h-6 text-emerald-400" />;
      case "Calendar": return <Calendar className="w-6 h-6 text-blue-400" />;
      case "Lightbulb": return <Lightbulb className="w-6 h-6 text-amber-400" />;
      case "Trophy": return <Trophy className="w-6 h-6 text-rose-400" />;
      default: return <Sparkles className="w-6 h-6 text-emerald-400" />;
    }
  };

  return (
    <div className="space-y-16 pb-16">
      
      {/* 1. HERO SECTION */}
      <section className="relative bg-brand-blue-950 text-white overflow-hidden py-16 lg:py-24 science-grid border-b border-slate-800">
        <div className="absolute inset-0 bg-radial-gradient from-brand-blue-900/25 via-transparent to-brand-blue-950/80 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Text & CTA */}
            <div className="lg:col-span-7 space-y-5 text-left animate-in fade-in slide-in-from-left-6 duration-300">
              <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded bg-slate-900/60 border border-slate-800 text-brand-green-500 text-[10px] font-bold tracking-wider uppercase">
                <Sparkles className="w-3 h-3 text-brand-green-500" />
                <span>AL-AMIN ACADEMY MATH & SCIENCE CLUB</span>
              </span>
              
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-none text-white font-display">
                Where Logical Mind <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-green-500 to-teal-400">
                  Meets Scientific Grace
                </span>
              </h1>
              
              <p className="text-xs sm:text-sm text-slate-400 max-w-xl font-light leading-relaxed">
                Empowering the students of Al-Amin Academy School & College to untangle mathematical wonders, solve programming puzzles, build robotics nodes, and conduct high-school scientific reviews.
              </p>

              {/* Bangla Motto Plate */}
              <div className="p-4 bg-slate-900/40 border border-slate-800 rounded max-w-lg">
                <p className="text-base sm:text-lg font-bold tracking-wide text-brand-green-500 font-display">
                  &ldquo;{settings.mottoBangla}&rdquo;
                </p>
                <p className="text-[11px] text-slate-400 italic mt-0.5">
                  &ldquo;{settings.mottoEnglish}&rdquo;
                </p>
              </div>

              {/* Actions */}
              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  id="hero-join-btn"
                  onClick={() => setShowJoinModal(true)}
                  className="px-5 py-3 bg-brand-green-600 hover:bg-brand-green-500 text-white font-bold rounded text-xs sm:text-sm transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
                >
                  <span>Apply for Membership</span>
                  <ArrowRight className="w-4 h-4 text-white" />
                </button>
                <button
                  id="hero-explore-btn"
                  onClick={() => {
                    setCurrentPage("about");
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="px-5 py-3 bg-slate-900 hover:bg-slate-800 text-slate-300 rounded text-xs sm:text-sm font-semibold border border-slate-800 hover:border-slate-700 transition-all cursor-pointer"
                >
                  Learn History
                </button>
              </div>
            </div>

            {/* Right Column: Visual Academic Graphic Card */}
            <div className="lg:col-span-5 flex justify-center animate-in fade-in slide-in-from-right-6 duration-300">
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-full border border-slate-800 p-6 flex items-center justify-center bg-slate-900/40 shadow-lg relative">
                {/* Orbital mathematical circles */}
                <div className="absolute inset-0 border border-brand-green-500/10 rounded-full animate-pulse"></div>
                <div className="absolute inset-8 border border-brand-blue-700/10 rounded-full animate-ping [animation-duration:5s]"></div>
                
                {/* Inner Core */}
                <div className="text-center space-y-4">
                  <div className="flex justify-center mx-auto">
                    <OfficialLogo size="xl" customUrl={settings.logoUrl} className="transition-all duration-300 hover:scale-105" />
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black tracking-widest text-slate-400 uppercase">Est. 31 August 2025</h4>
                    <p className="text-xs font-black text-brand-green-500 uppercase mt-0.5">Al-Amin Academy</p>
                  </div>
                  <div className="text-[10px] font-mono text-slate-400 bg-slate-900/80 px-2.5 py-1 rounded border border-slate-800 max-w-[180px] mx-auto">
                    f(x) = &int; &sigma; &middot; dx
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 2. CORE STATISTICS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {stats.map((stat) => (
            <div 
              key={stat.id} 
              id={`stat-card-${stat.id}`}
              className="bg-white rounded-xl border border-slate-150 p-5 shadow-sm hover:shadow-md transition-shadow text-center space-y-2 flex flex-col items-center"
            >
              <div className="w-12 h-12 rounded-full bg-slate-50 flex items-center justify-center border border-slate-100">
                {getStatIcon(stat.iconName)}
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-black text-brand-blue-950 tracking-tight">{stat.value}</p>
                <p className="text-xs text-slate-500 font-medium">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. LATEST NOTICES & BULLETINS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Column A: Featured Notice (7 cols) */}
          <div className="lg:col-span-7 space-y-4 text-left">
            <div className="flex justify-between items-baseline">
              <h2 className="text-xl sm:text-2xl font-black text-brand-blue-950 tracking-tight flex items-center gap-2">
                <Radio className="w-5 h-5 text-brand-green-600 animate-pulse" />
                <span>Featured Announcement</span>
              </h2>
              <button 
                id="view-all-notices-btn"
                onClick={() => setCurrentPage("announcements")} 
                className="text-xs text-brand-blue-600 font-bold hover:underline flex items-center"
              >
                <span>View Notice Board</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {featuredAnnouncement && (
              <div className="bg-white rounded-2xl border border-slate-150 shadow-sm overflow-hidden hover:border-slate-300 transition-all">
                {featuredAnnouncement.imageUrl && (
                  <img 
                    src={featuredAnnouncement.imageUrl} 
                    alt={featuredAnnouncement.title} 
                    className="w-full h-48 sm:h-56 object-cover" 
                    referrerPolicy="no-referrer"
                  />
                )}
                <div className="p-6 space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="px-2.5 py-1 bg-red-50 text-red-600 border border-red-100 rounded font-bold uppercase text-[10px] tracking-wide">
                      {featuredAnnouncement.category}
                    </span>
                    <span className="text-slate-400 font-medium">{featuredAnnouncement.date}</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-black text-slate-900 tracking-tight leading-tight">
                    {featuredAnnouncement.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 leading-relaxed">
                    {featuredAnnouncement.description}
                  </p>
                  
                  <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100">
                    <p className="text-xs text-slate-400">Issued by: <strong>{featuredAnnouncement.author}</strong></p>
                    {featuredAnnouncement.externalUrl && (
                      <a 
                        id="featured-notice-url"
                        href={featuredAnnouncement.externalUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 bg-brand-blue-950 text-white text-xs font-bold px-3 py-1.5 rounded hover:bg-brand-blue-900 transition-colors"
                      >
                        <span>Register Here</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Column B: Recent Secondary Notices (5 cols) */}
          <div className="lg:col-span-5 space-y-4 text-left">
            <h2 className="text-xl font-black text-brand-blue-950 tracking-tight">Recent Notices</h2>
            
            <div className="space-y-4">
              {secondaryNotices.map((notice) => (
                <div 
                  key={notice.id} 
                  id={`recent-notice-card-${notice.id}`}
                  className="bg-white rounded-xl border border-slate-150 p-5 shadow-sm hover:border-slate-300 transition-all space-y-3"
                >
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] font-extrabold bg-blue-50 text-brand-blue-800 px-2 py-0.5 rounded uppercase">
                      {notice.category}
                    </span>
                    <span className="text-[11px] text-slate-400 font-medium">{notice.date}</span>
                  </div>
                  <h3 className="text-xs sm:text-sm font-extrabold text-slate-800 leading-snug">
                    {notice.title}
                  </h3>
                  <p className="text-xs text-slate-500 line-clamp-2">
                    {notice.description}
                  </p>
                  <button
                    id={`read-notice-${notice.id}`}
                    onClick={() => setCurrentPage("announcements")}
                    className="text-[11px] text-brand-blue-600 hover:text-brand-blue-800 font-bold flex items-center gap-0.5"
                  >
                    <span>Read Full Document</span>
                    <ChevronRight className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 4. UPCOMING CURRICULUMS & EVENT SPOTLIGHT */}
      <section className="bg-slate-50 py-16 border-t border-b border-slate-200/60 text-left">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-brand-blue-950 tracking-tight">
                Upcoming Workshops & Seminars
              </h2>
              <p className="text-xs text-slate-500 mt-0.5">Participate in hands-on STEM sessions scheduled on campus.</p>
            </div>
            <button 
              id="view-all-events-btn"
              onClick={() => setCurrentPage("activities")} 
              className="text-xs text-brand-blue-600 font-bold hover:underline flex items-center shrink-0"
            >
              <span>View Academic Calendar</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {upcomingEvents.map((evt) => (
              <div 
                key={evt.id} 
                id={`upcoming-evt-card-${evt.id}`}
                className="bg-white rounded-xl border border-slate-150 shadow-sm overflow-hidden hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  {evt.imageUrl && (
                    <img 
                      src={evt.imageUrl} 
                      alt="" 
                      className="w-full h-36 object-cover" 
                      referrerPolicy="no-referrer"
                    />
                  )}
                  <div className="p-5 space-y-3">
                    <span className="inline-block text-[10px] font-extrabold bg-emerald-50 text-brand-green-600 border border-emerald-100 px-2.5 py-0.5 rounded uppercase">
                      {evt.type}
                    </span>
                    <h3 className="text-sm font-extrabold text-slate-800 leading-tight">
                      {evt.title}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-3">
                      {evt.description}
                    </p>
                  </div>
                </div>

                <div className="p-5 pt-0 space-y-2 border-t border-slate-50 mt-4">
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{evt.date} &bull; {evt.time || "TBD"}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-400">
                    <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                    <span className="truncate">{evt.location}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED INNOVATION SHIELD */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-left">
        <div className="bg-brand-blue-950 text-white rounded-xl p-8 sm:p-12 relative overflow-hidden flex flex-col lg:flex-row gap-8 lg:gap-12 items-center">
          <div className="absolute right-0 bottom-0 w-64 h-64 bg-brand-green-500/5 rounded-full blur-3xl"></div>
          
          <div className="space-y-5 lg:w-2/3">
            <span className="px-2.5 py-0.5 bg-slate-900 border border-slate-800 text-brand-green-500 rounded text-[10px] uppercase tracking-wider">
              Innovation Spotlight
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              {featuredProj?.title || "Developing Future Software & Hardware Platforms"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-light">
              {featuredProj?.description || "High school members collaborate under senior founders to script web helpers, program environmental sensors, and run carbon footprint nodes."}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 bg-slate-900/40 border border-slate-800 rounded">
                <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Lead Innovators</p>
                <p className="text-xs font-bold text-white mt-0.5">{featuredProj?.innovators || "Student Research Panel"}</p>
              </div>
              <div className="p-4 bg-slate-900/40 border border-slate-800 rounded">
                <p className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider">Scientific Discipline</p>
                <p className="text-xs font-bold text-brand-green-500 mt-0.5">{featuredProj?.category || "Applied Robotics"}</p>
              </div>
            </div>

            <button
              id="cta-innovations-btn"
              onClick={() => {
                setCurrentPage("projects");
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="inline-flex items-center gap-1 text-xs font-bold text-brand-green-400 hover:text-brand-green-300 transition-colors cursor-pointer"
            >
              <span>Explore All Innovations & Repositories</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="lg:w-1/3 flex justify-center">
            <div className="p-6 bg-slate-900/30 rounded border border-slate-800 max-w-sm text-center space-y-3">
              <div className="w-10 h-10 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-brand-green-500 mx-auto">
                <Award className="w-5 h-5" />
              </div>
              <h3 className="text-xs font-bold text-slate-300 uppercase">Recognition Record</h3>
              <p className="text-[11px] text-slate-400 leading-relaxed">
                Our innovation cells have received outstanding accolades from local governmental committees and district school events.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CALL TO ACTION & MEMBERSHIP CARD */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="p-8 sm:p-12 bg-white rounded-xl border border-slate-150 shadow-sm text-center space-y-5 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-32 h-32 bg-slate-50 rounded-full blur-2xl pointer-events-none"></div>
          <div className="absolute bottom-0 right-0 w-32 h-32 bg-slate-50 rounded-full blur-2xl pointer-events-none"></div>

          <h2 className="text-xl sm:text-2xl font-black text-brand-blue-950 tracking-tight relative z-10">
            Join the Al-Amin Academy Scientific Elite
          </h2>
          <p className="text-xs text-slate-500 max-w-xl mx-auto relative z-10 leading-relaxed font-light">
            Apply today to connect with founders শেখ মোঃ নাঈম, মোঃ গোলাম কিবরিয়া, মুশফিকুল আলম, and জুবায়ের হোসেন. Gain access to physics laboratories, competitive coding brackets, and scholarship advisories.
          </p>

          <button
            id="footer-join-trigger"
            onClick={() => setShowJoinModal(true)}
            className="px-5 py-2.5 bg-brand-blue-950 text-white font-bold rounded hover:bg-slate-900 transition-all cursor-pointer relative z-10 text-xs sm:text-sm tracking-tight"
          >
            Apply for Club Membership
          </button>
        </div>
      </section>

      {/* 7. STUDENT REGISTRATION POPUP MODAL */}
      <AnimatePresence>
        {showJoinModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              id="modal-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowJoinModal(false)}
              className="absolute inset-0 bg-brand-blue-950/60 backdrop-filter blur-sm"
            ></motion.div>

            {/* Content Container */}
            <motion.div 
              id="modal-content"
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.15 }}
              className="bg-white w-full max-w-md rounded-2xl shadow-2xl border border-slate-100 p-6 sm:p-8 relative z-10"
            >
              {joinSuccess ? (
                /* Success Notification screen */
                <div className="text-center space-y-4 py-8">
                  <div className="w-14 h-14 bg-emerald-100 rounded-full flex items-center justify-center text-brand-green-600 mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-black text-brand-blue-950">Application Pending review!</h3>
                  <p className="text-xs text-slate-500 leading-relaxed max-w-xs mx-auto">
                    Excellent! <strong>{joinFormName}</strong>, your application to the <strong>{joinFormPref}</strong> branch has been submitted to General Secretary Sajidul Islam and the Founders&apos; Council.
                  </p>
                  <p className="text-[10px] text-brand-green-600 font-extrabold uppercase">ESTD AUGUST 31, 2025</p>
                </div>
              ) : (
                /* Application details Form */
                <div className="space-y-5 text-left">
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-brand-blue-950 tracking-tight">Membership Application</h3>
                    <p className="text-xs text-slate-500 mt-0.5">Enroll into Al-Amin Academy Math & Science Club.</p>
                  </div>

                  <form onSubmit={handleJoinSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Full Name</label>
                      <input
                        type="text"
                        id="join-name-input"
                        required
                        value={joinFormName}
                        onChange={(e) => setJoinFormName(e.target.value)}
                        placeholder="e.g. Abdullah Al Mamun"
                        className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-blue-600"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Class/Grade</label>
                        <select
                          id="join-class-input"
                          value={joinFormClass}
                          onChange={(e) => setJoinFormClass(e.target.value)}
                          className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded-lg bg-white"
                        >
                          <option value="Class 8">Class 8</option>
                          <option value="Class 9">Class 9</option>
                          <option value="Class 10">Class 10</option>
                          <option value="Class 11">Class 11 (HSC)</option>
                          <option value="Class 12">Class 12 (HSC)</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Preferred Core</label>
                        <select
                          id="join-pref-input"
                          value={joinFormPref}
                          onChange={(e) => setJoinFormPref(e.target.value)}
                          className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded-lg bg-white"
                        >
                          <option value="Mathematics">Mathematics</option>
                          <option value="Physics">Physics & Astro</option>
                          <option value="Robotics">Applied Robotics</option>
                          <option value="Software">Computer Science</option>
                          <option value="Biology">Bio-Chemical</option>
                        </select>
                      </div>
                    </div>

                    <p className="text-[10px] text-slate-400 italic leading-relaxed">
                      *By submitting, you agree to follow the club constitution rules and directives of the Advisory Board of Al-Amin Academy.
                    </p>

                    <div className="flex gap-2.5 pt-2">
                      <button
                        type="submit"
                        id="join-submit"
                        className="flex-1 px-4 py-2.5 bg-brand-blue-950 text-white rounded-lg text-xs sm:text-sm font-bold text-center cursor-pointer hover:bg-brand-blue-900"
                      >
                        Submit Application
                      </button>
                      <button
                        type="button"
                        id="join-cancel"
                        onClick={() => setShowJoinModal(false)}
                        className="px-4 py-2.5 bg-slate-100 text-slate-600 rounded-lg text-xs sm:text-sm font-bold hover:bg-slate-200 cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
