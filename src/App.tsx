/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import PageHome from "./components/PageHome";
import PageAbout from "./components/PageAbout";
import PageAcademics from "./components/PageAcademics";
import PagePeople from "./components/PagePeople";
import PageGalleryContact from "./components/PageGalleryContact";
import AdminPanel from "./components/AdminPanel";
import OfficialLogo from "./components/OfficialLogo";

import { 
  initialStats, 
  initialHistory, 
  initialSettings, 
  initialAnnouncements, 
  initialEvents, 
  initialPublications, 
  initialProjects, 
  initialExecutives, 
  initialFounders, 
  initialAdvisors, 
  initialAwards, 
  initialGallery, 
  initialConstitution, 
  initialAdminUsers, 
  initialTransferLogs 
} from "./initialData";

import { 
  ClubSettings, 
  Announcement, 
  ClubEvent, 
  Publication, 
  Project, 
  ExecutiveMember, 
  FounderProfile, 
  AdvisorMember, 
  AwardItem, 
  GalleryItem, 
  ConstitutionArticle, 
  AdminUser, 
  TransferLog,
  Role
} from "./types";

import { 
  isLiveSupabase,
  getSettings, updateSettings,
  getAnnouncements, createAnnouncement, updateAnnouncement, deleteAnnouncement,
  getEvents, createEvent, updateEvent, deleteEvent,
  getPublications, createPublication, updatePublication, deletePublication,
  getProjects, createProject, updateProject, deleteProject,
  getExecutives, createExecutive, updateExecutive, deleteExecutive,
  getFounders, createFounder, updateFounder, deleteFounder,
  getAdvisors, createAdvisor, updateAdvisor, deleteAdvisor,
  getAwards, createAward, updateAward, deleteAward,
  getGallery, createGalleryItem, updateGalleryItem, deleteGalleryItem,
  getConstitution, createConstitutionArticle, updateConstitutionArticle, deleteConstitutionArticle,
  getAdminUsers, createAdminUser, updateAdminUser, deleteAdminUser,
  getTransferLogs, logTransfer
} from "./lib/supabase";

import { motion, AnimatePresence } from "motion/react";

export default function App() {
  const [currentPage, setCurrentPage] = useState<string>("home");
  const [loading, setLoading] = useState(true);

  // Core CRM States
  const [settings, setSettings] = useState<ClubSettings>(initialSettings);
  const [announcements, setAnnouncements] = useState<Announcement[]>(initialAnnouncements);
  const [events, setEvents] = useState<ClubEvent[]>(initialEvents);
  const [publications, setPublications] = useState<Publication[]>(initialPublications);
  const [projects, setProjects] = useState<Project[]>(initialProjects);
  const [executives, setExecutives] = useState<ExecutiveMember[]>(initialExecutives);
  const [founders, setFounders] = useState<FounderProfile[]>(initialFounders);
  const [advisors, setAdvisors] = useState<AdvisorMember[]>(initialAdvisors);
  const [awards, setAwards] = useState<AwardItem[]>(initialAwards);
  const [gallery, setGallery] = useState<GalleryItem[]>(initialGallery);
  const [constitution, setConstitution] = useState<ConstitutionArticle[]>(initialConstitution);
  const [adminUsers, setAdminUsers] = useState<AdminUser[]>(initialAdminUsers);
  const [transferLogs, setTransferLogs] = useState<TransferLog[]>(initialTransferLogs);
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(null);

  // 1. Initial Load from Supabase (or fallback local state)
  useEffect(() => {
    async function loadData() {
      try {
        const s = await getSettings();
        const a = await getAnnouncements();
        const e = await getEvents();
        const p = await getPublications();
        const prj = await getProjects();
        const ex = await getExecutives();
        const f = await getFounders();
        const adv = await getAdvisors();
        const awd = await getAwards();
        const g = await getGallery();
        const c = await getConstitution();
        const adm = await getAdminUsers();
        const t = await getTransferLogs();

        setSettings(s);
        setAnnouncements(a);
        setEvents(e);
        setPublications(p);
        setProjects(prj);
        setExecutives(ex);
        setFounders(f);
        setAdvisors(adv);
        setAwards(awd);
        setGallery(g);
        setConstitution(c);
        setAdminUsers(adm);
        setTransferLogs(t);

        // Load active session from sessionStorage (safe and non-localstorage cache)
        const session = sessionStorage.getItem("aaamsc_session_user");
        if (session) {
          const parsed = JSON.parse(session);
          // Confirm still in admin list
          const stillAdmin = adm.find(u => u.email.toLowerCase() === parsed.email.toLowerCase());
          if (stillAdmin) {
            setCurrentUser(stillAdmin);
          }
        }
      } catch (err) {
        console.error("Backend load error: ", err);
      } finally {
        // Slow down slightly for visual experience of loading screen
        setTimeout(() => setLoading(false), 800);
      }
    }
    loadData();
  }, []);

  // 1b. DYNAMIC BROWSER BRANDING SYNCHRONIZER (Favicon, Document Title, Social Sharing OG Meta)
  useEffect(() => {
    if (!settings) return;
    
    // Update Document Title
    document.title = settings.clubName || "AL-AMIN ACADEMY MATH & SCIENCE CLUB";

    // Update Favicon dynamically
    const link: HTMLLinkElement | null = document.querySelector("link[rel*='icon']");
    if (link) {
      link.href = settings.logoUrl || "/favicon.ico";
    } else {
      const newLink = document.createElement("link");
      newLink.rel = "icon";
      newLink.href = settings.logoUrl || "/favicon.ico";
      document.head.appendChild(newLink);
    }

    // Update Open Graph (Social Meta Tags)
    const updateMetaTag = (property: string, value: string) => {
      let meta = document.querySelector(`meta[property='${property}']`);
      if (!meta) {
        meta = document.createElement("meta");
        meta.setAttribute("property", property);
        document.head.appendChild(meta);
      }
      meta.setAttribute("content", value);
    };

    updateMetaTag("og:title", settings.clubName);
    updateMetaTag("og:description", settings.mottoEnglish);
    updateMetaTag("og:image", settings.logoUrl || "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?q=80&w=2940");
    updateMetaTag("twitter:title", settings.clubName);
    updateMetaTag("twitter:image", settings.logoUrl || "https://images.unsplash.com/photo-1614064641938-3bbee52942c7?q=80&w=2940");
  }, [settings]);

  // 2. DELTA-DETECTION STATE INTERCEPTORS FOR BACKEND WRITES
  const setSettingsWrapper = async (val: React.SetStateAction<ClubSettings>) => {
    const nextVal = typeof val === "function" ? val(settings) : val;
    setSettings(nextVal);
    await updateSettings(nextVal);
  };

  const setAnnouncementsWrapper = async (val: React.SetStateAction<Announcement[]>) => {
    const nextVal = typeof val === "function" ? val(announcements) : val;
    setAnnouncements(nextVal);
    if (nextVal.length < announcements.length) {
      const deleted = announcements.find(a => !nextVal.some(n => n.id === a.id));
      if (deleted) await deleteAnnouncement(deleted.id);
    } else if (nextVal.length > announcements.length) {
      const added = nextVal.find(n => !announcements.some(a => a.id === n.id));
      if (added) await createAnnouncement(added);
    } else {
      const edited = nextVal.find(n => {
        const orig = announcements.find(a => a.id === n.id);
        return orig && JSON.stringify(orig) !== JSON.stringify(n);
      });
      if (edited) await updateAnnouncement(edited);
    }
  };

  const setEventsWrapper = async (val: React.SetStateAction<ClubEvent[]>) => {
    const nextVal = typeof val === "function" ? val(events) : val;
    setEvents(nextVal);
    if (nextVal.length < events.length) {
      const deleted = events.find(e => !nextVal.some(n => n.id === e.id));
      if (deleted) await deleteEvent(deleted.id);
    } else if (nextVal.length > events.length) {
      const added = nextVal.find(n => !events.some(e => e.id === n.id));
      if (added) await createEvent(added);
    } else {
      const edited = nextVal.find(n => {
        const orig = events.find(e => e.id === n.id);
        return orig && JSON.stringify(orig) !== JSON.stringify(n);
      });
      if (edited) await updateEvent(edited);
    }
  };

  const setPublicationsWrapper = async (val: React.SetStateAction<Publication[]>) => {
    const nextVal = typeof val === "function" ? val(publications) : val;
    setPublications(nextVal);
    if (nextVal.length < publications.length) {
      const deleted = publications.find(p => !nextVal.some(n => n.id === p.id));
      if (deleted) await deletePublication(deleted.id);
    } else if (nextVal.length > publications.length) {
      const added = nextVal.find(n => !publications.some(p => p.id === n.id));
      if (added) await createPublication(added);
    } else {
      const edited = nextVal.find(n => {
        const orig = publications.find(p => p.id === n.id);
        return orig && JSON.stringify(orig) !== JSON.stringify(n);
      });
      if (edited) await updatePublication(edited);
    }
  };

  const setProjectsWrapper = async (val: React.SetStateAction<Project[]>) => {
    const nextVal = typeof val === "function" ? val(projects) : val;
    setProjects(nextVal);
    if (nextVal.length < projects.length) {
      const deleted = projects.find(p => !nextVal.some(n => n.id === p.id));
      if (deleted) await deleteProject(deleted.id);
    } else if (nextVal.length > projects.length) {
      const added = nextVal.find(n => !projects.some(p => p.id === n.id));
      if (added) await createProject(added);
    } else {
      const edited = nextVal.find(n => {
        const orig = projects.find(p => p.id === n.id);
        return orig && JSON.stringify(orig) !== JSON.stringify(n);
      });
      if (edited) await updateProject(edited);
    }
  };

  const setExecutivesWrapper = async (val: React.SetStateAction<ExecutiveMember[]>) => {
    const nextVal = typeof val === "function" ? val(executives) : val;
    setExecutives(nextVal);
    if (nextVal.length < executives.length) {
      const deleted = executives.find(e => !nextVal.some(n => n.id === e.id));
      if (deleted) await deleteExecutive(deleted.id);
    } else if (nextVal.length > executives.length) {
      const added = nextVal.find(n => !executives.some(e => e.id === n.id));
      if (added) await createExecutive(added);
    } else {
      const edited = nextVal.find(n => {
        const orig = executives.find(e => e.id === n.id);
        return orig && JSON.stringify(orig) !== JSON.stringify(n);
      });
      if (edited) await updateExecutive(edited);
    }
  };

  const setFoundersWrapper = async (val: React.SetStateAction<FounderProfile[]>) => {
    const nextVal = typeof val === "function" ? val(founders) : val;
    setFounders(nextVal);
    if (nextVal.length < founders.length) {
      const deleted = founders.find(f => !nextVal.some(n => n.id === f.id));
      if (deleted) await deleteFounder(deleted.id);
    } else if (nextVal.length > founders.length) {
      const added = nextVal.find(n => !founders.some(f => f.id === n.id));
      if (added) await createFounder(added);
    } else {
      const edited = nextVal.find(n => {
        const orig = founders.find(f => f.id === n.id);
        return orig && JSON.stringify(orig) !== JSON.stringify(n);
      });
      if (edited) await updateFounder(edited);
    }
  };

  const setAdvisorsWrapper = async (val: React.SetStateAction<AdvisorMember[]>) => {
    const nextVal = typeof val === "function" ? val(advisors) : val;
    setAdvisors(nextVal);
    if (nextVal.length < advisors.length) {
      const deleted = advisors.find(a => !nextVal.some(n => n.id === a.id));
      if (deleted) await deleteAdvisor(deleted.id);
    } else if (nextVal.length > advisors.length) {
      const added = nextVal.find(n => !advisors.some(a => a.id === n.id));
      if (added) await createAdvisor(added);
    } else {
      const edited = nextVal.find(n => {
        const orig = advisors.find(a => a.id === n.id);
        return orig && JSON.stringify(orig) !== JSON.stringify(n);
      });
      if (edited) await updateAdvisor(edited);
    }
  };

  const setAwardsWrapper = async (val: React.SetStateAction<AwardItem[]>) => {
    const nextVal = typeof val === "function" ? val(awards) : val;
    setAwards(nextVal);
    if (nextVal.length < awards.length) {
      const deleted = awards.find(a => !nextVal.some(n => n.id === a.id));
      if (deleted) await deleteAward(deleted.id);
    } else if (nextVal.length > awards.length) {
      const added = nextVal.find(n => !awards.some(a => a.id === n.id));
      if (added) await createAward(added);
    } else {
      const edited = nextVal.find(n => {
        const orig = awards.find(a => a.id === n.id);
        return orig && JSON.stringify(orig) !== JSON.stringify(n);
      });
      if (edited) await updateAward(edited);
    }
  };

  const setGalleryWrapper = async (val: React.SetStateAction<GalleryItem[]>) => {
    const nextVal = typeof val === "function" ? val(gallery) : val;
    setGallery(nextVal);
    if (nextVal.length < gallery.length) {
      const deleted = gallery.find(g => !nextVal.some(n => n.id === g.id));
      if (deleted) await deleteGalleryItem(deleted.id);
    } else if (nextVal.length > gallery.length) {
      const added = nextVal.find(n => !gallery.some(g => g.id === n.id));
      if (added) await createGalleryItem(added);
    } else {
      const edited = nextVal.find(n => {
        const orig = gallery.find(g => g.id === n.id);
        return orig && JSON.stringify(orig) !== JSON.stringify(n);
      });
      if (edited) await updateGalleryItem(edited);
    }
  };

  const setConstitutionWrapper = async (val: React.SetStateAction<ConstitutionArticle[]>) => {
    const nextVal = typeof val === "function" ? val(constitution) : val;
    setConstitution(nextVal);
    if (nextVal.length < constitution.length) {
      const deleted = constitution.find(c => !nextVal.some(n => n.id === c.id));
      if (deleted) await deleteConstitutionArticle(deleted.id);
    } else if (nextVal.length > constitution.length) {
      const added = nextVal.find(n => !constitution.some(c => c.id === n.id));
      if (added) await createConstitutionArticle(added);
    } else {
      const edited = nextVal.find(n => {
        const orig = constitution.find(c => c.id === n.id);
        return orig && JSON.stringify(orig) !== JSON.stringify(n);
      });
      if (edited) await updateConstitutionArticle(edited);
    }
  };

  const setAdminUsersWrapper = async (val: React.SetStateAction<AdminUser[]>) => {
    const nextVal = typeof val === "function" ? val(adminUsers) : val;
    setAdminUsers(nextVal);
    if (nextVal.length < adminUsers.length) {
      const deleted = adminUsers.find(u => !nextVal.some(n => n.id === u.id));
      if (deleted) await deleteAdminUser(deleted.id);
    } else if (nextVal.length > adminUsers.length) {
      const added = nextVal.find(n => !adminUsers.some(u => u.id === n.id));
      if (added) await createAdminUser(added);
    } else {
      const edited = nextVal.find(n => {
        const orig = adminUsers.find(u => u.id === n.id);
        return orig && JSON.stringify(orig) !== JSON.stringify(n);
      });
      if (edited) await updateAdminUser(edited);
    }
  };

  const setTransferLogsWrapper = async (val: React.SetStateAction<TransferLog[]>) => {
    const nextVal = typeof val === "function" ? val(transferLogs) : val;
    setTransferLogs(nextVal);
    const added = nextVal.find(n => !transferLogs.some(l => l.id === n.id));
    if (added) await logTransfer(added);
  };

  const handleSetCurrentUser = (user: AdminUser | null) => {
    setCurrentUser(user);
    if (user) {
      sessionStorage.setItem("aaamsc_session_user", JSON.stringify(user));
    } else {
      sessionStorage.removeItem("aaamsc_session_user");
    }
  };

  const handleLogout = () => {
    handleSetCurrentUser(null);
    setCurrentPage("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Screen router mapper
  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return (
          <PageHome 
            settings={settings}
            stats={initialStats}
            announcements={announcements}
            events={events}
            projects={projects}
            awards={awards}
            setCurrentPage={setCurrentPage}
          />
        );
      
      case "about":
        return (
          <PageAbout 
            history={initialHistory}
            constitution={constitution}
            isConstitutionOnly={false}
          />
        );

      case "constitution":
        return (
          <PageAbout 
            history={initialHistory}
            constitution={constitution}
            isConstitutionOnly={true}
          />
        );

      case "announcements":
        return (
          <PageAcademics 
            mode="announcements"
            announcements={announcements}
            events={events}
            publications={publications}
            setPublications={setPublicationsWrapper}
            projects={projects}
            awards={awards}
          />
        );

      case "activities":
        return (
          <PageAcademics 
            mode="activities"
            announcements={announcements}
            events={events}
            publications={publications}
            setPublications={setPublicationsWrapper}
            projects={projects}
            awards={awards}
          />
        );

      case "publications":
        return (
          <PageAcademics 
            mode="publications"
            announcements={announcements}
            events={events}
            publications={publications}
            setPublications={setPublicationsWrapper}
            projects={projects}
            awards={awards}
          />
        );

      case "projects":
        return (
          <PageAcademics 
            mode="projects"
            announcements={announcements}
            events={events}
            publications={publications}
            setPublications={setPublicationsWrapper}
            projects={projects}
            awards={awards}
          />
        );

      case "executives":
        return (
          <PagePeople 
            mode="executives"
            executives={executives}
            founders={founders}
            advisors={advisors}
          />
        );

      case "founders":
        return (
          <PagePeople 
            mode="founders"
            executives={executives}
            founders={founders}
            advisors={advisors}
          />
        );

      case "advisors":
        return (
          <PagePeople 
            mode="advisors"
            executives={executives}
            founders={founders}
            advisors={advisors}
          />
        );

      case "awards":
        return (
          <PageAcademics 
            mode="awards"
            announcements={announcements}
            events={events}
            publications={publications}
            setPublications={setPublicationsWrapper}
            projects={projects}
            awards={awards}
          />
        );

      case "gallery":
        return (
          <PageGalleryContact 
            mode="gallery"
            gallery={gallery}
            settings={settings}
          />
        );

      case "contact":
        return (
          <PageGalleryContact 
            mode="contact"
            gallery={gallery}
            settings={settings}
          />
        );

      case "admin":
        return (
          <AdminPanel 
            settings={settings}
            setSettings={setSettingsWrapper}
            announcements={announcements}
            setAnnouncements={setAnnouncementsWrapper}
            events={events}
            setEvents={setEventsWrapper}
            publications={publications}
            setPublications={setPublicationsWrapper}
            projects={projects}
            setProjects={setProjectsWrapper}
            executives={executives}
            setExecutives={setExecutivesWrapper}
            founders={founders}
            setFounders={setFoundersWrapper}
            advisors={advisors}
            setAdvisors={setAdvisorsWrapper}
            awards={awards}
            setAwards={setAwardsWrapper}
            gallery={gallery}
            setGallery={setGalleryWrapper}
            constitution={constitution}
            setConstitution={setConstitutionWrapper}
            adminUsers={adminUsers}
            setAdminUsers={setAdminUsersWrapper}
            transferLogs={transferLogs}
            setTransferLogs={setTransferLogsWrapper}
            currentUser={currentUser}
            setCurrentUser={handleSetCurrentUser}
          />
        );

      default:
        return (
          <div className="py-20 text-center font-bold text-slate-500">
            Page Not Found
          </div>
        );
    }
  };

  return (
    <AnimatePresence mode="wait">
      {loading ? (
        /* PREMIUM BRANDED LOADING SCREEN */
        <motion.div 
          key="loading"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          className="fixed inset-0 bg-brand-blue-950 flex flex-col items-center justify-center text-white z-50 p-4"
        >
          <div className="space-y-6 text-center max-w-sm">
            {/* Spinning Atoms Logo */}
            <div className="relative flex justify-center items-center">
              <motion.div 
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                className="w-24 h-24 rounded-full border border-dashed border-brand-green-500/40 flex items-center justify-center"
              >
                <motion.div 
                  animate={{ rotate: -360 }}
                  transition={{ repeat: Infinity, duration: 8, ease: "linear" }}
                  className="w-16 h-16 rounded-full border border-brand-green-500/20"
                />
              </motion.div>
              <div className="absolute">
                <OfficialLogo size="lg" customUrl={settings.logoUrl} className="animate-pulse" />
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-sm font-black tracking-widest text-brand-green-400 uppercase">
                {settings.clubName || "AAAM&S CLUB"}
              </h2>
              <p className="text-[10px] text-slate-400 tracking-wider">
                {settings.institution || "Al-Amin Academy School & College"}
              </p>
            </div>

            <div className="pt-4 border-t border-slate-800 space-y-1">
              <p className="text-xs font-serif italic text-brand-green-500">
                &ldquo;{settings.mottoBangla || "ज्ञानइ आलो, आलोकेइ पथ"}&rdquo;
              </p>
              <p className="text-[9px] text-slate-500 uppercase tracking-widest">
                {settings.mottoEnglish || "Knowledge is Light"}
              </p>
            </div>
          </div>
        </motion.div>
      ) : (
        /* ENTIRE PRODUCTION-READY APPLICATION */
        <motion.div 
          key="app"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col min-h-screen bg-slate-50 text-slate-800 selection:bg-brand-green-500 selection:text-brand-blue-950"
        >
          {/* Connection Mode Indicator */}
          {!isLiveSupabase && (
            <div className="bg-brand-blue-950 text-[10px] text-slate-400 py-1 px-4 flex items-center justify-between border-b border-slate-800">
              <span className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-yellow-500 animate-ping"></span>
                <span>Sandbox Offline Mode: Simulated reactive in-memory PostgreSQL engine active</span>
              </span>
              <span className="font-bold text-slate-300">Copy schema: /supabase-schema.sql</span>
            </div>
          )}

          <Navbar 
            currentPage={currentPage}
            setCurrentPage={setCurrentPage}
            settings={settings}
            currentUser={currentUser}
            onLogout={handleLogout}
          />

          <main className="flex-grow">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentPage}
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.18, ease: "easeInOut" }}
              >
                {renderPage()}
              </motion.div>
            </AnimatePresence>
          </main>

          <Footer 
            setCurrentPage={setCurrentPage}
            settings={settings}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
