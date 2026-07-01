/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { 
  Search, 
  Radio, 
  Download, 
  ExternalLink, 
  Github, 
  Award, 
  Calendar, 
  MapPin, 
  User, 
  ArrowUpRight, 
  Layers, 
  Sparkles,
  BookOpen,
  FlaskConical,
  Clock,
  Play
} from "lucide-react";
import { Announcement, ClubEvent, Publication, Project, AwardItem } from "../types";

interface PageAcademicsProps {
  mode: "announcements" | "activities" | "publications" | "projects" | "awards";
  announcements: Announcement[];
  events: ClubEvent[];
  publications: Publication[];
  setPublications: React.Dispatch<React.SetStateAction<Publication[]>>;
  projects: Project[];
  awards: AwardItem[];
}

export default function PageAcademics({
  mode,
  announcements,
  events,
  publications,
  setPublications,
  projects,
  awards
}: PageAcademicsProps) {
  // Common search states
  const [searchQuery, setSearchQuery] = useState("");
  // Filter states
  const [activeCategory, setActiveCategory] = useState("All");

  const handleSimulatedDownload = (pubId: string) => {
    // Increment the download count locally for that publication to simulate a live database increment!
    setPublications(prev => 
      prev.map(p => p.id === pubId ? { ...p, downloadCount: p.downloadCount + 1 } : p)
    );
    alert("📥 Simulated File Download Initiated:\n\nYour PDF paper/newsletter has been compiled dynamically and the server download metrics have been updated successfully!");
  };

  // 1. ANNOUNCEMENTS COMPUTED STATE
  const filteredAnnouncements = useMemo(() => {
    return announcements.filter(ann => {
      const matchesSearch = ann.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            ann.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === "All" || ann.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [announcements, searchQuery, activeCategory]);

  // 2. EVENTS COMPUTED STATE
  const filteredEvents = useMemo(() => {
    return events.filter(evt => {
      const matchesSearch = evt.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            evt.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            (evt.speakerOrOrganizer && evt.speakerOrOrganizer.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesCategory = activeCategory === "All" || evt.type === activeCategory || evt.status === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [events, searchQuery, activeCategory]);

  // 3. PUBLICATIONS COMPUTED STATE
  const filteredPublications = useMemo(() => {
    return publications.filter(pub => {
      const matchesSearch = pub.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            pub.abstract.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            pub.authors.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === "All" || pub.type === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [publications, searchQuery, activeCategory]);

  // 4. PROJECTS COMPUTED STATE
  const filteredProjects = useMemo(() => {
    return projects.filter(proj => {
      const matchesSearch = proj.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            proj.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            proj.innovators.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === "All" || proj.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [projects, searchQuery, activeCategory]);

  // 5. AWARDS COMPUTED STATE
  const filteredAwards = useMemo(() => {
    return awards.filter(awd => {
      const matchesSearch = awd.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            awd.recipientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            awd.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = activeCategory === "All" || awd.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [awards, searchQuery, activeCategory]);


  return (
    <div className="space-y-12 pb-16 text-left">
      
      {/* HEADER HERO PLATE */}
      <div className="bg-brand-blue-950 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800 math-grid">
        <div className="max-w-7xl mx-auto space-y-3">
          <span className="text-[10px] font-extrabold text-brand-green-500 uppercase tracking-widest bg-slate-900 border border-slate-800 px-2.5 py-0.5 rounded">
            {mode === "announcements" ? "AAAM&S Bulletins" : 
             mode === "activities" ? "Scientific Calendar" : 
             mode === "publications" ? "Academic Repository" : 
             mode === "projects" ? "Student Innovation Lab" : "Laurels & Accolades"}
          </span>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-none text-white font-display">
            {mode === "announcements" ? "Official Notices & Bulletins" : 
             mode === "activities" ? "Workshops, Olympiads & Fairs" : 
             mode === "publications" ? "Articles, Journals & Reviews" : 
             mode === "projects" ? "Engineering Showcase & Prototypes" : "Awards & Honors Showcase"}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl font-light">
            {mode === "announcements" ? "Archive of official notifications, administrative briefs, and competition alerts." : 
             mode === "activities" ? "Chronological registry of STEM classes, robotic bootcamps, and observation nights." : 
             mode === "publications" ? "Authentic research newsletters and High-School science papers co-authored by members." : 
             mode === "projects" ? "Hardware displays, math applets, and real code bases created by students." : "Celebrating our students' district, regional, and national milestones."}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* FILTERS & SEARCH MODULE */}
        <div className="p-4 bg-white border border-slate-150 rounded flex flex-col lg:flex-row gap-4 items-center justify-between">
          {/* Search Input */}
          <div className="relative w-full lg:max-w-md shrink-0">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-slate-400">
              <Search className="w-4 h-4" />
            </div>
            <input
              type="text"
              id="academic-search-input"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by keywords..."
              className="w-full text-xs sm:text-sm p-2.5 pl-10 border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-brand-green-500 bg-white"
            />
          </div>

          {/* Category Badges / Tags (Horizontal Scrollable) */}
          <div className="w-full overflow-x-auto no-scrollbar flex gap-1.5 py-1 justify-start lg:justify-end">
            <button
              id="filter-tag-all"
              onClick={() => setActiveCategory("All")}
              className={`px-3 py-1.5 rounded text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                activeCategory === "All" 
                  ? "bg-brand-blue-950 text-white" 
                  : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
              }`}
            >
              All Items
            </button>

            {/* Categorization options specific to page modes */}
            {mode === "announcements" && [
              "General Notice", "Event Announcement", "Competition Notice", 
              "Meeting Notice", "Membership Notice", "Emergency Notice"
            ].map(cat => (
              <button
                key={cat}
                id={`filter-tag-${cat.replace(/\s+/g, '-').toLowerCase()}`}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  activeCategory === cat 
                    ? "bg-brand-blue-950 text-white" 
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                {cat}
              </button>
            ))}

            {mode === "activities" && [
              "Workshop", "Olympiad", "Science Fair", "Seminar", "Upcoming", "Completed"
            ].map(cat => (
              <button
                key={cat}
                id={`filter-tag-${cat.toLowerCase()}`}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  activeCategory === cat 
                    ? "bg-brand-blue-950 text-white" 
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                {cat}
              </button>
            ))}

            {mode === "publications" && [
              "Article", "Journal", "Newsletter", "Research Paper"
            ].map(cat => (
              <button
                key={cat}
                id={`filter-tag-${cat.replace(/\s+/g, '-').toLowerCase()}`}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  activeCategory === cat 
                    ? "bg-brand-blue-950 text-white" 
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                {cat}
              </button>
            ))}

            {mode === "projects" && [
              "Mathematics", "Robotics", "Computer Science", "Biology", "Environmental"
            ].map(cat => (
              <button
                key={cat}
                id={`filter-tag-${cat.replace(/\s+/g, '-').toLowerCase()}`}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  activeCategory === cat 
                    ? "bg-brand-blue-950 text-white" 
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                {cat}
              </button>
            ))}

            {mode === "awards" && [
              "Best Member Award", "Best Project Award", "Best Innovator Award", "Leadership Award"
            ].map(cat => (
              <button
                key={cat}
                id={`filter-tag-${cat.replace(/\s+/g, '-').toLowerCase()}`}
                onClick={() => setActiveCategory(cat)}
                className={`px-3 py-1.5 rounded text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  activeCategory === cat 
                    ? "bg-brand-blue-950 text-white" 
                    : "bg-white text-slate-600 border border-slate-200 hover:bg-slate-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* ======================================= */}
        {/* GRID DISPLAY BY PAGE MODE */}
        {/* ======================================= */}

        {/* A. ANNOUNCEMENTS MODE */}
        {mode === "announcements" && (
          <div className="space-y-6">
            {filteredAnnouncements.length === 0 ? (
              <div className="p-12 text-center text-slate-400 font-light border border-dashed rounded-2xl">
                No notices match the selected criteria.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredAnnouncements.map((ann) => (
                  <div 
                    key={ann.id} 
                    id={`ann-archive-card-${ann.id}`}
                    className="bg-white rounded border border-slate-150 overflow-hidden shadow-sm hover:border-slate-250 transition-all flex flex-col justify-between"
                  >
                    <div>
                      {ann.imageUrl && (
                        <img src={ann.imageUrl} alt="" className="w-full h-44 object-cover" referrerPolicy="no-referrer" />
                      )}
                      <div className="p-6 space-y-3.5">
                        <div className="flex justify-between items-center">
                          <span className="px-2.5 py-0.5 rounded text-[9px] font-extrabold uppercase bg-red-50 text-red-600 border border-red-100">
                            {ann.category}
                          </span>
                          <span className="text-[11px] text-slate-400 font-semibold">{ann.date}</span>
                        </div>
                        <h3 className="text-sm sm:text-base font-black text-slate-800 leading-tight">
                          {ann.title}
                        </h3>
                        <p className="text-xs text-slate-500 leading-relaxed font-light">
                          {ann.description}
                        </p>
                      </div>
                    </div>

                    <div className="p-6 pt-0 mt-4 flex items-center justify-between border-t border-slate-50">
                      <p className="text-[10px] text-slate-400 font-bold">BY: {ann.author.toUpperCase()}</p>
                      {ann.externalUrl && (
                        <a 
                          id={`ann-link-btn-${ann.id}`}
                          href={ann.externalUrl} 
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-bold text-brand-blue-600 hover:underline"
                        >
                          <span>Action Portal</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* B. ACTIVITIES & EVENTS MODE */}
        {mode === "activities" && (
          <div className="space-y-6">
            {filteredEvents.length === 0 ? (
              <div className="p-12 text-center text-slate-400 font-light border border-dashed rounded-2xl">
                No events scheduled under this domain yet.
              </div>
            ) : (
              <div className="space-y-6">
                {filteredEvents.map((evt) => (
                  <div 
                    key={evt.id} 
                    id={`evt-archive-card-${evt.id}`}
                    className="bg-white rounded border border-slate-150 overflow-hidden shadow-sm hover:border-slate-250 transition-all p-5 sm:p-6 flex flex-col md:flex-row gap-6 justify-between items-start md:items-center"
                  >
                    <div className="space-y-3.5 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded text-[9px] font-extrabold uppercase bg-emerald-50 text-brand-green-600 border border-emerald-100">
                          {evt.type}
                        </span>
                        <span className={`px-2 py-0.5 rounded text-[9px] font-extrabold uppercase ${
                          evt.status === "Upcoming" ? "bg-amber-100 text-amber-800" :
                          evt.status === "Ongoing" ? "bg-blue-100 text-blue-800" : "bg-slate-100 text-slate-700"
                        }`}>
                          {evt.status}
                        </span>
                        <span className="text-xs text-slate-400 font-medium">{evt.date} &bull; {evt.time}</span>
                      </div>
                      
                      <h3 className="text-base sm:text-lg font-black text-slate-800 tracking-tight">
                        {evt.title}
                      </h3>
                      
                      <p className="text-xs sm:text-sm text-slate-500 font-light leading-relaxed">
                        {evt.description}
                      </p>

                      <div className="flex flex-wrap gap-x-6 gap-y-1 pt-2.5 text-xs text-slate-400 border-t border-slate-50">
                        <span className="flex items-center gap-1">📍 <strong>{evt.location}</strong></span>
                        {evt.speakerOrOrganizer && (
                          <span className="flex items-center gap-1">👤 Lead: <strong>{evt.speakerOrOrganizer}</strong></span>
                        )}
                      </div>
                    </div>

                    {evt.status === "Upcoming" && (
                      <button
                        id={`evt-reg-btn-${evt.id}`}
                        onClick={() => alert(`Seat Request submitted for:\n\n"${evt.title}"\n\nInstructions will arrive in your student email.`)}
                        className="w-full md:w-auto px-4 py-2 bg-brand-blue-950 text-white rounded-lg text-xs font-bold cursor-pointer hover:bg-brand-blue-900 shrink-0"
                      >
                        Register for Seat
                      </button>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* C. PUBLICATIONS MODE */}
        {mode === "publications" && (
          <div className="space-y-6">
            {filteredPublications.length === 0 ? (
              <div className="p-12 text-center text-slate-400 font-light border border-dashed rounded-2xl">
                No articles or newsletters matched.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredPublications.map((pub) => (
                  <div 
                    key={pub.id} 
                    id={`pub-archive-card-${pub.id}`}
                    className="p-5 sm:p-6 bg-white border border-slate-150 rounded shadow-xs hover:border-slate-250 flex flex-col justify-between"
                  >
                    <div className="space-y-3.5">
                      <div className="flex justify-between items-baseline">
                        <span className="px-2.5 py-0.5 rounded text-[9px] font-extrabold uppercase bg-blue-50 text-brand-blue-800 border border-blue-100">
                          {pub.type}
                        </span>
                        <span className="text-[11px] text-slate-400 font-semibold">{pub.date}</span>
                      </div>

                      <h3 className="text-sm sm:text-base font-black text-slate-800 leading-tight">
                        {pub.title}
                      </h3>

                      <p className="text-xs text-slate-400 font-semibold italic">By: {pub.authors}</p>
                      
                      <p className="text-xs text-slate-500 leading-relaxed font-light">
                        {pub.abstract}
                      </p>
                    </div>

                    <div className="pt-4 mt-6 border-t border-slate-100 flex justify-between items-center">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                        Downloads: <strong className="text-slate-700">{pub.downloadCount}</strong>
                      </span>
                      
                      <button
                        id={`download-pub-${pub.id}`}
                        onClick={() => handleSimulatedDownload(pub.id)}
                        className="inline-flex items-center gap-1 text-xs font-extrabold text-brand-green-600 hover:text-brand-green-700 hover:underline cursor-pointer"
                      >
                        <Download className="w-3.5 h-3.5 shrink-0" />
                        <span>Download PDF Report</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* D. PROJECTS & INNOVATION MODE */}
        {mode === "projects" && (
          <div className="space-y-6">
            {filteredProjects.length === 0 ? (
              <div className="p-12 text-center text-slate-400 font-light border border-dashed rounded-2xl">
                No innovation nodes found matching details.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredProjects.map((proj) => (
                  <div 
                    key={proj.id} 
                    id={`proj-archive-card-${proj.id}`}
                    className="bg-white rounded border border-slate-150 overflow-hidden shadow-xs hover:border-slate-250 flex flex-col justify-between"
                  >
                    <div>
                      {proj.imageUrl && (
                        <img src={proj.imageUrl} alt="" className="w-full h-40 object-cover" referrerPolicy="no-referrer" />
                      )}
                      <div className="p-6 space-y-3.5 text-left">
                        <div className="flex justify-between items-center">
                          <span className="px-2.5 py-0.5 rounded text-[9px] font-extrabold uppercase bg-emerald-50 text-brand-green-600 border border-emerald-100">
                            {proj.category}
                          </span>
                          <span className="text-[11px] text-slate-400 font-semibold">{proj.date}</span>
                        </div>

                        <h3 className="text-sm sm:text-base font-black text-slate-800 leading-tight">
                          {proj.title}
                        </h3>

                        <p className="text-xs text-slate-400 font-semibold">Engineers: <strong>{proj.innovators}</strong></p>
                        
                        <p className="text-xs text-slate-500 leading-relaxed font-light">
                          {proj.description}
                        </p>
                      </div>
                    </div>

                    {proj.githubUrl && (
                      <div className="p-6 pt-0 mt-4 border-t border-slate-50 flex justify-end">
                        <a
                          id={`proj-repo-link-${proj.id}`}
                          href={proj.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 border border-slate-200 hover:border-brand-blue-600 hover:bg-slate-50 rounded text-xs font-bold text-slate-700 transition-colors"
                        >
                          <Github className="w-3.5 h-3.5 shrink-0" />
                          <span>Inspect Code Repo</span>
                        </a>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* E. AWARDS MODE */}
        {mode === "awards" && (
          <div className="space-y-6">
            {filteredAwards.length === 0 ? (
              <div className="p-12 text-center text-slate-400 font-light border border-dashed rounded-2xl">
                No awards or trophies logged under this query.
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {filteredAwards.map((awd) => (
                  <div 
                    key={awd.id} 
                    id={`award-archive-card-${awd.id}`}
                    className="p-5 sm:p-6 bg-white border border-slate-150 rounded hover:border-brand-green-500/50 transition-all text-left flex flex-col justify-between shadow-xs relative overflow-hidden"
                  >
                    {/* Minimalist left accent bar */}
                    <div className="absolute top-0 left-0 h-full w-1 bg-brand-green-500"></div>
                    
                    <div className="space-y-4">
                      <div className="flex justify-between items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-500 shrink-0">
                          <Award className="w-5.5 h-5.5" />
                        </div>
                        <span className="text-[11px] text-slate-400 font-semibold">{awd.date}</span>
                      </div>

                      <div className="space-y-1.5">
                        <span className="text-[9px] font-extrabold uppercase bg-amber-50 text-amber-800 border border-amber-100 px-2 py-0.5 rounded">
                          {awd.category}
                        </span>
                        <h3 className="text-sm sm:text-base font-black text-slate-800 leading-tight">
                          {awd.title}
                        </h3>
                        <p className="text-xs font-extrabold text-brand-green-600">
                          🏆 Recipient: {awd.recipientName}
                        </p>
                      </div>

                      <p className="text-xs text-slate-500 leading-relaxed font-light">
                        {awd.description}
                      </p>
                    </div>

                    <div className="pt-4 mt-6 border-t border-slate-50 text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                      <span>Al-Amin Academy Roll of Honor</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

      </div>

    </div>
  );
}
