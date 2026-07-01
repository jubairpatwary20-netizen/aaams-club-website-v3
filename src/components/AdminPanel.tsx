/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  ShieldAlert, 
  UserPlus, 
  Edit, 
  Trash2, 
  Plus, 
  Save, 
  CheckCircle, 
  Lock, 
  Key, 
  RefreshCw, 
  History, 
  FileText, 
  Radio, 
  Calendar, 
  BookOpen, 
  FlaskConical, 
  Users, 
  Award, 
  Image as ImageIcon,
  Building,
  ArrowRight,
  Info
} from "lucide-react";
import { LogoManagement, MembershipWorkflow, FinancialTransparency, OwnershipTransfer } from "./AdminModules";
import OfficialLogo from "./OfficialLogo";
import { 
  Role, 
  AdminUser, 
  TransferLog, 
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
  ConstitutionArticle 
} from "../types";

interface AdminPanelProps {
  settings: ClubSettings;
  setSettings: React.Dispatch<React.SetStateAction<ClubSettings>>;
  announcements: Announcement[];
  setAnnouncements: React.Dispatch<React.SetStateAction<Announcement[]>>;
  events: ClubEvent[];
  setEvents: React.Dispatch<React.SetStateAction<ClubEvent[]>>;
  publications: Publication[];
  setPublications: React.Dispatch<React.SetStateAction<Publication[]>>;
  projects: Project[];
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  executives: ExecutiveMember[];
  setExecutives: React.Dispatch<React.SetStateAction<ExecutiveMember[]>>;
  founders: FounderProfile[];
  setFounders: React.Dispatch<React.SetStateAction<FounderProfile[]>>;
  advisors: AdvisorMember[];
  setAdvisors: React.Dispatch<React.SetStateAction<AdvisorMember[]>>;
  awards: AwardItem[];
  setAwards: React.Dispatch<React.SetStateAction<AwardItem[]>>;
  gallery: GalleryItem[];
  setGallery: React.Dispatch<React.SetStateAction<GalleryItem[]>>;
  constitution: ConstitutionArticle[];
  setConstitution: React.Dispatch<React.SetStateAction<ConstitutionArticle[]>>;
  
  adminUsers: AdminUser[];
  setAdminUsers: React.Dispatch<React.SetStateAction<AdminUser[]>>;
  transferLogs: TransferLog[];
  setTransferLogs: React.Dispatch<React.SetStateAction<TransferLog[]>>;
  
  currentUser: AdminUser | null;
  setCurrentUser: (user: AdminUser | null) => void;
}

export default function AdminPanel({
  settings, setSettings,
  announcements, setAnnouncements,
  events, setEvents,
  publications, setPublications,
  projects, setProjects,
  executives, setExecutives,
  founders, setFounders,
  advisors, setAdvisors,
  awards, setAwards,
  gallery, setGallery,
  constitution, setConstitution,
  adminUsers, setAdminUsers,
  transferLogs, setTransferLogs,
  currentUser, setCurrentUser
}: AdminPanelProps) {
  // Login states
  const [emailInput, setEmailInput] = useState("");
  const [passwordInput, setPasswordInput] = useState("");
  const [loginError, setLoginError] = useState("");

  // CMS view states
  const [activeTab, setActiveTab] = useState<string>("general");
  const [toastMessage, setToastMessage] = useState("");

  // CRUD Editing states
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  // Ownership transfer wizard states
  const [selectedNewSuperAdminEmail, setSelectedNewSuperAdminEmail] = useState("");
  const [transferConfirmText, setTransferConfirmText] = useState("");
  const [transferNotes, setTransferNotes] = useState("");
  const [transferError, setTransferError] = useState("");

  // Form states for adding/editing objects (unified buffers)
  const [announcementForm, setAnnouncementForm] = useState<Partial<Announcement>>({});
  const [eventForm, setEventForm] = useState<Partial<ClubEvent>>({});
  const [publicationForm, setPublicationForm] = useState<Partial<Publication>>({});
  const [projectForm, setProjectForm] = useState<Partial<Project>>({});
  const [executiveForm, setExecutiveForm] = useState<Partial<ExecutiveMember>>({});
  const [constitutionForm, setConstitutionForm] = useState<Partial<ConstitutionArticle>>({});

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 4000);
  };

  const checkPermission = (action: "edit" | "delete" | "super"): boolean => {
    if (!currentUser) return false;
    if (currentUser.role === "Super Admin") return true;
    if (currentUser.role === "Admin") {
      return action !== "super";
    }
    if (currentUser.role === "Editor") {
      return action === "edit"; // Editors can add/edit but not delete items or transfer ownership
    }
    return false;
  };

  // Auth execution
  const handleLogin = (email: string) => {
    const matched = adminUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (matched) {
      setCurrentUser(matched);
      setLoginError("");
      showToast(`Logged in successfully as ${matched.name} (${matched.role})`);
    } else {
      setLoginError("Invalid administrator email address. Please select a pre-seeded profile below.");
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailInput.trim()) {
      setLoginError("Please enter your administrator email.");
      return;
    }
    handleLogin(emailInput);
  };

  // Settings Save
  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    if (!checkPermission("edit")) {
      showToast("❌ Permission Denied: Your role does not allow editing settings.");
      return;
    }
    setSettings({ ...settings });
    showToast("✅ Website Settings and Contacts updated immediately!");
  };

  // CMS ANNOUNCEMENTS CRUD
  const startEditAnnouncement = (ann: Announcement) => {
    setEditingId(ann.id);
    setAnnouncementForm(ann);
    setIsAdding(false);
  };

  const saveAnnouncement = () => {
    if (!checkPermission("edit")) return;
    if (!announcementForm.title || !announcementForm.description) {
      alert("Title and description are required.");
      return;
    }

    if (isAdding) {
      const newAnn: Announcement = {
        id: `ann-${Date.now()}`,
        title: announcementForm.title || "",
        description: announcementForm.description || "",
        author: currentUser?.name || "Editor",
        date: new Date().toISOString().split("T")[0],
        category: announcementForm.category || "General Notice",
        imageUrl: announcementForm.imageUrl,
        pdfUrl: announcementForm.pdfUrl,
        externalUrl: announcementForm.externalUrl,
        isFeatured: !!announcementForm.isFeatured
      };
      setAnnouncements([newAnn, ...announcements]);
      showToast("✅ Added new announcement successfully!");
    } else {
      setAnnouncements(announcements.map(a => a.id === editingId ? { ...a, ...announcementForm as Announcement } : a));
      showToast("✅ Announcement updated successfully!");
    }
    setEditingId(null);
    setIsAdding(false);
    setAnnouncementForm({});
  };

  const deleteAnnouncement = (id: string) => {
    if (!checkPermission("delete")) {
      showToast("❌ Permission Denied: Editors cannot delete items.");
      return;
    }
    if (confirm("Are you sure you want to delete this announcement?")) {
      setAnnouncements(announcements.filter(a => a.id !== id));
      showToast("🗑️ Announcement removed.");
    }
  };

  // CMS EVENTS CRUD
  const startEditEvent = (evt: ClubEvent) => {
    setEditingId(evt.id);
    setEventForm(evt);
    setIsAdding(false);
  };

  const saveEvent = () => {
    if (!checkPermission("edit")) return;
    if (!eventForm.title || !eventForm.location) {
      alert("Title and location are required.");
      return;
    }

    if (isAdding) {
      const newEvt: ClubEvent = {
        id: `evt-${Date.now()}`,
        title: eventForm.title || "",
        type: eventForm.type || "Workshop",
        date: eventForm.date || new Date().toISOString().split("T")[0],
        time: eventForm.time || "10:00 AM",
        location: eventForm.location || "",
        description: eventForm.description || "",
        speakerOrOrganizer: eventForm.speakerOrOrganizer || "",
        imageUrl: eventForm.imageUrl || "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=800&q=80",
        status: eventForm.status || "Upcoming"
      };
      setEvents([newEvt, ...events]);
      showToast("✅ Created new club event!");
    } else {
      setEvents(events.map(e => e.id === editingId ? { ...e, ...eventForm as ClubEvent } : e));
      showToast("✅ Event parameters updated!");
    }
    setEditingId(null);
    setIsAdding(false);
    setEventForm({});
  };

  const deleteEvent = (id: string) => {
    if (!checkPermission("delete")) {
      showToast("❌ Permission Denied: Editors cannot delete events.");
      return;
    }
    if (confirm("Are you sure you want to delete this event?")) {
      setEvents(events.filter(e => e.id !== id));
      showToast("🗑️ Event removed.");
    }
  };

  // CMS PROJECTS CRUD
  const startEditProject = (proj: Project) => {
    setEditingId(proj.id);
    setProjectForm(proj);
    setIsAdding(false);
  };

  const saveProject = () => {
    if (!checkPermission("edit")) return;
    if (!projectForm.title || !projectForm.innovators) {
      alert("Title and Innovators are required.");
      return;
    }

    if (isAdding) {
      const newPrj: Project = {
        id: `prj-${Date.now()}`,
        title: projectForm.title || "",
        innovators: projectForm.innovators || "",
        date: projectForm.date || new Date().toISOString().split("T")[0],
        description: projectForm.description || "",
        category: projectForm.category || "Mathematics",
        imageUrl: projectForm.imageUrl || "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=800&q=80",
        githubUrl: projectForm.githubUrl,
        isFeatured: !!projectForm.isFeatured
      };
      setProjects([newPrj, ...projects]);
      showToast("✅ Added new innovation project!");
    } else {
      setProjects(projects.map(p => p.id === editingId ? { ...p, ...projectForm as Project } : p));
      showToast("✅ Project showcase updated!");
    }
    setEditingId(null);
    setIsAdding(false);
    setProjectForm({});
  };

  const deleteProject = (id: string) => {
    if (!checkPermission("delete")) {
      showToast("❌ Permission Denied: Editors cannot delete projects.");
      return;
    }
    if (confirm("Are you sure you want to delete this project?")) {
      setProjects(projects.filter(p => p.id !== id));
      showToast("🗑️ Project deleted.");
    }
  };

  // CMS CONSTITUTION CRUD
  const startEditConstitution = (art: ConstitutionArticle) => {
    setEditingId(art.id);
    setConstitutionForm(art);
    setIsAdding(false);
  };

  const saveConstitution = () => {
    if (!checkPermission("edit")) return;
    if (!constitutionForm.title || !constitutionForm.content) {
      alert("Title and content are required.");
      return;
    }

    if (isAdding) {
      const newArt: ConstitutionArticle = {
        id: `con-${Date.now()}`,
        chapter: constitutionForm.chapter || "Chapter 1: Name & Status",
        articleNumber: constitutionForm.articleNumber || "Article 1.3",
        title: constitutionForm.title || "",
        content: constitutionForm.content || ""
      };
      setConstitution([...constitution, newArt]);
      showToast("✅ Added constitution article successfully!");
    } else {
      setConstitution(constitution.map(c => c.id === editingId ? { ...c, ...constitutionForm as ConstitutionArticle } : c));
      showToast("✅ Constitution article updated!");
    }
    setEditingId(null);
    setIsAdding(false);
    setConstitutionForm({});
  };

  const deleteConstitution = (id: string) => {
    if (!checkPermission("delete")) {
      showToast("❌ Permission Denied: Editors cannot delete articles.");
      return;
    }
    if (confirm("Are you sure you want to delete this constitution article?")) {
      setConstitution(constitution.filter(c => c.id !== id));
      showToast("🗑️ Constitution article removed.");
    }
  };

  // EXECUTIVES CRUD
  const startEditExecutive = (ex: ExecutiveMember) => {
    setEditingId(ex.id);
    setExecutiveForm(ex);
    setIsAdding(false);
  };

  const saveExecutive = () => {
    if (!checkPermission("edit")) return;
    if (!executiveForm.name || !executiveForm.position) {
      alert("Name and position are required.");
      return;
    }

    if (isAdding) {
      const newEx: ExecutiveMember = {
        id: `exec-${Date.now()}`,
        name: executiveForm.name || "",
        position: executiveForm.position || "Director",
        department: executiveForm.department || "Science Core",
        photoUrl: executiveForm.photoUrl || "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80",
        shortBio: executiveForm.shortBio || "",
        academicYear: executiveForm.academicYear || "Class 11",
        email: executiveForm.email,
        order: executiveForm.order || executives.length + 1
      };
      setExecutives([...executives, newEx].sort((a,b) => a.order - b.order));
      showToast("✅ Executive profile added successfully!");
    } else {
      setExecutives(executives.map(e => e.id === editingId ? { ...e, ...executiveForm as ExecutiveMember } : e).sort((a,b) => a.order - b.order));
      showToast("✅ Executive profile parameters updated!");
    }
    setEditingId(null);
    setIsAdding(false);
    setExecutiveForm({});
  };

  const deleteExecutive = (id: string) => {
    if (!checkPermission("delete")) {
      showToast("❌ Permission Denied.");
      return;
    }
    if (confirm("Are you sure you want to delete this executive profile?")) {
      setExecutives(executives.filter(e => e.id !== id));
      showToast("🗑️ Profile removed.");
    }
  };

  // OWNERSHIP TRANSFER MECHANISM (SUPER ADMIN ONLY)
  const handleTransferOwnership = (e: React.FormEvent) => {
    e.preventDefault();
    setTransferError("");

    if (currentUser?.role !== "Super Admin") {
      setTransferError("Unauthorized. Only the Super Admin can perform ownership transfers.");
      return;
    }

    if (!selectedNewSuperAdminEmail) {
      setTransferError("Please select an administrator to receive full control.");
      return;
    }

    if (transferConfirmText !== "TRANSFER") {
      setTransferError("Please type 'TRANSFER' exactly in the text field to confirm.");
      return;
    }

    const currentSuperAdmin = currentUser;
    const targetAdmin = adminUsers.find(u => u.email === selectedNewSuperAdminEmail);

    if (!targetAdmin) {
      setTransferError("Target administrator not found.");
      return;
    }

    // Process Transfer:
    // 1. Target Admin becomes Super Admin
    // 2. Old Super Admin becomes Admin
    const updatedUsers = adminUsers.map(u => {
      if (u.email.toLowerCase() === currentSuperAdmin.email.toLowerCase()) {
        return { ...u, role: "Admin" as Role };
      }
      if (u.email.toLowerCase() === targetAdmin.email.toLowerCase()) {
        return { ...u, role: "Super Admin" as Role };
      }
      return u;
    });

    // Create Transfer Log Entry
    const newLog: TransferLog = {
      id: `log-${Date.now()}`,
      fromEmail: currentSuperAdmin.email,
      toEmail: targetAdmin.email,
      date: new Date().toLocaleString(),
      notes: transferNotes.trim() || "Routine committee transition & ownership transfer."
    };

    setAdminUsers(updatedUsers);
    setTransferLogs([newLog, ...transferLogs]);

    // Force instant context update for current logged-in user session
    const updatedSelf = updatedUsers.find(u => u.email.toLowerCase() === currentSuperAdmin.email.toLowerCase());
    if (updatedSelf) {
      setCurrentUser(updatedSelf);
    }

    // Reset wizard
    setSelectedNewSuperAdminEmail("");
    setTransferConfirmText("");
    setTransferNotes("");
    
    showToast(`👑 Ownership successfully transferred to ${targetAdmin.name}! You are now an Admin.`);
  };

  // If not logged in, render beautiful Lock/Login Portal
  if (!currentUser) {
    return (
      <div className="max-w-md mx-auto my-16 p-8 bg-white rounded-2xl shadow-xl border border-slate-100 text-center animate-in fade-in zoom-in-95 duration-200">
        <div className="flex justify-center mx-auto mb-6">
          <OfficialLogo size="lg" customUrl={settings.logoUrl} className="transition-transform duration-300 hover:scale-105" />
        </div>
        
        <h2 className="text-2xl font-black text-brand-blue-950 tracking-tight">
          Admin Portal Gate
        </h2>
        <p className="text-xs text-slate-500 mt-2">
          Authorized executive panels of Al-Amin Academy Math & Science Club.
        </p>

        {loginError && (
          <div className="mt-4 p-3 bg-red-50 text-red-700 text-xs rounded-lg border border-red-100 font-medium">
            {loginError}
          </div>
        )}

        {/* Quick select profiles for smooth testing experience */}
        <div className="mt-6 text-left">
          <p className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider mb-2.5">
            Select a Role to Test Actions Instantly:
          </p>
          <div className="space-y-2">
            {adminUsers.map((user) => (
              <button
                key={user.id}
                id={`login-role-${user.id}`}
                onClick={() => handleLogin(user.email)}
                className="w-full flex items-center justify-between p-3 rounded-xl border border-slate-150 hover:border-brand-blue-600 hover:bg-blue-50/30 transition-all text-left"
              >
                <div className="flex items-center gap-2.5">
                  <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full object-cover shrink-0" referrerPolicy="no-referrer" />
                  <div>
                    <h4 className="text-xs font-bold text-slate-800">{user.name}</h4>
                    <p className="text-[10px] text-slate-500 break-all">{user.email}</p>
                  </div>
                </div>
                <span className={`text-[9px] font-extrabold px-2 py-0.5 rounded-full uppercase ${
                  user.role === "Super Admin" ? "bg-purple-100 text-purple-700" :
                  user.role === "Admin" ? "bg-blue-100 text-blue-700" : "bg-emerald-100 text-emerald-700"
                }`}>
                  {user.role}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Divider */}
        <div className="my-6 flex items-center text-slate-300 gap-3 text-xs">
          <div className="h-[1px] bg-slate-200 flex-1"></div>
          <span>OR MANUAL EMAIL LOGIN</span>
          <div className="h-[1px] bg-slate-200 flex-1"></div>
        </div>

        {/* Manual submit form */}
        <form onSubmit={handleManualSubmit} className="space-y-3.5 text-left">
          <div>
            <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">
              Admin Email Address
            </label>
            <input
              type="email"
              id="admin-email-field"
              value={emailInput}
              onChange={(e) => setEmailInput(e.target.value)}
              placeholder="e.g. jubairjbrjbr@gmail.com"
              className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-blue-600 focus:border-transparent transition-all"
            />
          </div>
          <div>
            <div className="flex justify-between items-center mb-1">
              <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider">
                Access Code / Password
              </label>
              <span className="text-[9px] text-slate-400 font-semibold italic">Any password is accepted for testing</span>
            </div>
            <input
              type="password"
              id="admin-password-field"
              value={passwordInput}
              onChange={(e) => setPasswordInput(e.target.value)}
              placeholder="••••••••"
              className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-brand-blue-600 focus:border-transparent transition-all"
            />
          </div>
          <button
            type="submit"
            id="admin-login-submit"
            className="w-full bg-brand-blue-950 text-white font-bold py-2.5 rounded-lg text-xs sm:text-sm hover:bg-brand-blue-900 transition-colors cursor-pointer"
          >
            Authenticate Credentials
          </button>
        </form>
      </div>
    );
  }

  // Active user details
  return (
    <div className="max-w-7xl mx-auto my-8 px-4 sm:px-6 lg:px-8">
      
      {/* Toast Alert */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-2 border border-slate-700 animate-bounce text-xs sm:text-sm">
          <CheckCircle className="w-5 h-5 text-brand-green-500 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Admin Header Panel */}
      <div className="bg-brand-blue-950 text-white rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8 shadow-lg border border-brand-blue-900 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-32 h-32 bg-brand-green-500/10 rounded-full blur-2xl"></div>
        <div className="flex items-center gap-4 relative z-10">
          <div className="w-12 h-12 rounded-full bg-brand-green-500/20 flex items-center justify-center border border-brand-green-500">
            <img src={currentUser.avatar} alt="" className="w-10 h-10 rounded-full object-cover shrink-0" referrerPolicy="no-referrer" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg sm:text-xl font-black tracking-tight">{currentUser.name}</h2>
              <span className={`text-[9px] font-extrabold px-2.5 py-0.5 rounded-full uppercase ${
                currentUser.role === "Super Admin" ? "bg-purple-500 text-white" :
                currentUser.role === "Admin" ? "bg-blue-600 text-white" : "bg-emerald-600 text-white"
              }`}>
                {currentUser.role}
              </span>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">Signed in on {currentUser.joinedDate} &bull; {currentUser.email}</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2.5 relative z-10 shrink-0">
          <button
            id="admin-logout-trigger"
            onClick={() => setCurrentUser(null)}
            className="px-3.5 py-2 bg-red-600/20 hover:bg-red-600 text-red-200 hover:text-white rounded-lg text-xs font-bold transition-all cursor-pointer"
          >
            Exit Admin Control
          </button>
        </div>
      </div>

      {/* Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Side: Category Tabs */}
        <div className="space-y-1 bg-white p-4 rounded-xl border border-slate-100 shadow-sm h-fit">
          <p className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider mb-2.5 px-3">
            Admin CMS Modules
          </p>
          {[
            { id: "general", label: "General & Contacts", icon: Building },
            { id: "announcements", label: "Announcements Panel", icon: Radio },
            { id: "events", label: "Events & Workshops", icon: Calendar },
            { id: "projects", label: "Student Innovations", icon: FlaskConical },
            { id: "executives", label: "Executive profiles", icon: Users },
            { id: "constitution", label: "Constitution Manager", icon: FileText },
            { id: "membership", label: "Membership System 👥", icon: Users },
            { id: "finances", label: "Financial Transparency ৳", icon: Key },
            { id: "logo", label: "Logo Management 🎨", icon: ImageIcon },
            { id: "transfer", label: "Ownership Transfer 👑", icon: ShieldAlert }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                id={`admin-tab-${tab.id}`}
                onClick={() => {
                  setActiveTab(tab.id);
                  setEditingId(null);
                  setIsAdding(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-left text-xs sm:text-sm font-semibold transition-all ${
                  activeTab === tab.id 
                    ? "bg-brand-blue-900 text-white shadow-sm" 
                    : "text-slate-600 hover:bg-slate-50 hover:text-brand-blue-900"
                }`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${activeTab === tab.id ? "text-brand-green-500" : "text-slate-400"}`} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right Side: Tab Panel Content */}
        <div className="lg:col-span-3 bg-white p-6 rounded-xl border border-slate-100 shadow-sm min-h-[500px]">
          
          {/* TAB 1: GENERAL WEBSITE SETTINGS */}
          {activeTab === "general" && (
            <div className="space-y-6">
              <div>
                <h3 className="text-base sm:text-lg font-black text-brand-blue-950 tracking-tight">Website General Settings & Contacts</h3>
                <p className="text-xs text-slate-500">Configure academic details, physical office coordinates, phone lines, and social URLs.</p>
              </div>

              <form onSubmit={handleSaveSettings} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Club Official Name</label>
                    <input
                      type="text"
                      id="set-club-name"
                      value={settings.clubName}
                      onChange={(e) => setSettings({ ...settings, clubName: e.target.value })}
                      disabled={!checkPermission("edit")}
                      className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-blue-600 disabled:bg-slate-50 disabled:text-slate-400"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Affiliated Institution</label>
                    <input
                      type="text"
                      id="set-institution"
                      value={settings.institution}
                      onChange={(e) => setSettings({ ...settings, institution: e.target.value })}
                      disabled={!checkPermission("edit")}
                      className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-blue-600 disabled:bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Motto in Bangla</label>
                    <input
                      type="text"
                      id="set-motto-bangla"
                      value={settings.mottoBangla}
                      onChange={(e) => setSettings({ ...settings, mottoBangla: e.target.value })}
                      disabled={!checkPermission("edit")}
                      className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-blue-600 disabled:bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Motto in English</label>
                    <input
                      type="text"
                      id="set-motto-english"
                      value={settings.mottoEnglish}
                      onChange={(e) => setSettings({ ...settings, mottoEnglish: e.target.value })}
                      disabled={!checkPermission("edit")}
                      className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-blue-600 disabled:bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Campus Email</label>
                    <input
                      type="email"
                      id="set-email"
                      value={settings.email}
                      onChange={(e) => setSettings({ ...settings, email: e.target.value })}
                      disabled={!checkPermission("edit")}
                      className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-blue-600 disabled:bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Contact Phone</label>
                    <input
                      type="text"
                      id="set-phone"
                      value={settings.phone}
                      onChange={(e) => setSettings({ ...settings, phone: e.target.value })}
                      disabled={!checkPermission("edit")}
                      className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-blue-600 disabled:bg-slate-50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Physical Address</label>
                  <textarea
                    id="set-address"
                    value={settings.address}
                    onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                    disabled={!checkPermission("edit")}
                    rows={2}
                    className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-blue-600 disabled:bg-slate-50"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-slate-100 pt-4">
                  <div>
                    <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Facebook URL</label>
                    <input
                      type="text"
                      id="set-fb"
                      value={settings.facebookUrl}
                      onChange={(e) => setSettings({ ...settings, facebookUrl: e.target.value })}
                      disabled={!checkPermission("edit")}
                      className="w-full text-xs p-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-blue-600 disabled:bg-slate-50"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Youtube Channel URL</label>
                    <input
                      type="text"
                      id="set-yt"
                      value={settings.youtubeUrl}
                      onChange={(e) => setSettings({ ...settings, youtubeUrl: e.target.value })}
                      disabled={!checkPermission("edit")}
                      className="w-full text-xs p-2.5 border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-brand-blue-600 disabled:bg-slate-50"
                    />
                  </div>
                </div>

                {checkPermission("edit") && (
                  <button
                    type="submit"
                    id="save-general-settings"
                    className="flex items-center gap-1 px-4 py-2 bg-brand-green-600 hover:bg-brand-green-500 text-white rounded-lg text-xs font-bold transition-all cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    <span>Save Website Information</span>
                  </button>
                )}
              </form>
            </div>
          )}

          {/* TAB 2: ANNOUNCEMENTS MANAGER */}
          {activeTab === "announcements" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-base sm:text-lg font-black text-brand-blue-950 tracking-tight">Official Club Announcements</h3>
                  <p className="text-xs text-slate-500">Add, edit, or archive official club bulletins and meeting notices.</p>
                </div>
                {!editingId && !isAdding && (
                  <button
                    id="add-announcement-btn"
                    onClick={() => {
                      setIsAdding(true);
                      setAnnouncementForm({ category: "General Notice", isFeatured: false });
                    }}
                    className="flex items-center gap-1.5 px-3 py-2 bg-brand-blue-900 hover:bg-brand-blue-800 text-white rounded-lg text-xs font-bold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Announcement</span>
                  </button>
                )}
              </div>

              {/* Edit/Add Form Overlay */}
              {(editingId || isAdding) ? (
                <div className="p-5 bg-slate-50 rounded-xl border border-slate-150 space-y-4 animate-in fade-in duration-150">
                  <h4 className="text-xs font-extrabold uppercase text-brand-blue-950 tracking-wider">
                    {isAdding ? "Create New Notice" : `Editing Notice ID: ${editingId}`}
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Notice Title</label>
                      <input
                        type="text"
                        id="form-ann-title"
                        value={announcementForm.title || ""}
                        onChange={(e) => setAnnouncementForm({ ...announcementForm, title: e.target.value })}
                        className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded-lg bg-white"
                        placeholder="Notice heading"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Bulletin Category</label>
                      <select
                        id="form-ann-category"
                        value={announcementForm.category}
                        onChange={(e) => setAnnouncementForm({ ...announcementForm, category: e.target.value as any })}
                        className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded-lg bg-white"
                      >
                        <option value="General Notice">General Notice</option>
                        <option value="Event Announcement">Event Announcement</option>
                        <option value="Competition Notice">Competition Notice</option>
                        <option value="Meeting Notice">Meeting Notice</option>
                        <option value="Membership Notice">Membership Notice</option>
                        <option value="Executive Notice">Executive Notice</option>
                        <option value="Emergency Notice">Emergency Notice</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Details & Content</label>
                    <textarea
                      id="form-ann-desc"
                      value={announcementForm.description || ""}
                      onChange={(e) => setAnnouncementForm({ ...announcementForm, description: e.target.value })}
                      rows={4}
                      className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded-lg bg-white"
                      placeholder="Write rich paragraph..."
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Simulation Image URL</label>
                      <input
                        type="text"
                        id="form-ann-img"
                        value={announcementForm.imageUrl || ""}
                        onChange={(e) => setAnnouncementForm({ ...announcementForm, imageUrl: e.target.value })}
                        className="w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-white"
                        placeholder="https://..."
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">External Registration Form Link</label>
                      <input
                        type="text"
                        id="form-ann-exturl"
                        value={announcementForm.externalUrl || ""}
                        onChange={(e) => setAnnouncementForm({ ...announcementForm, externalUrl: e.target.value })}
                        className="w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-white"
                        placeholder="https://forms.gle/..."
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="form-ann-featured"
                      checked={!!announcementForm.isFeatured}
                      onChange={(e) => setAnnouncementForm({ ...announcementForm, isFeatured: e.target.checked })}
                      className="w-4 h-4 text-brand-blue-900 border-slate-300 rounded focus:ring-brand-blue-500"
                    />
                    <label htmlFor="form-ann-featured" className="text-xs font-bold text-slate-700">Pin as Featured/Sticky announcement on homepage</label>
                  </div>

                  <div className="flex gap-2.5 pt-2">
                    <button
                      id="ann-save"
                      onClick={saveAnnouncement}
                      className="px-4 py-2 bg-brand-green-600 text-white rounded-lg text-xs font-bold cursor-pointer"
                    >
                      Save Announcement
                    </button>
                    <button
                      id="ann-cancel"
                      onClick={() => {
                        setEditingId(null);
                        setIsAdding(false);
                      }}
                      className="px-4 py-2 bg-slate-300 text-slate-700 rounded-lg text-xs font-bold cursor-pointer hover:bg-slate-200"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {announcements.map((ann) => (
                    <div key={ann.id} id={`admin-ann-row-${ann.id}`} className="p-4 border border-slate-150 rounded-xl hover:border-slate-300 flex justify-between items-start gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-extrabold bg-blue-100 text-brand-blue-800 px-2 py-0.5 rounded uppercase">
                            {ann.category}
                          </span>
                          {ann.isFeatured && (
                            <span className="text-[10px] font-extrabold bg-amber-100 text-amber-800 px-2 py-0.5 rounded uppercase">
                              Pinned
                            </span>
                          )}
                          <span className="text-[10px] text-slate-400 font-medium">{ann.date}</span>
                        </div>
                        <h4 className="text-sm font-black text-slate-800 mt-1.5">{ann.title}</h4>
                        <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{ann.description}</p>
                      </div>
                      <div className="flex gap-1.5 shrink-0">
                        <button
                          id={`edit-ann-${ann.id}`}
                          onClick={() => startEditAnnouncement(ann)}
                          className="p-1.5 bg-blue-50 hover:bg-blue-100 text-brand-blue-700 rounded transition-colors"
                          title="Edit"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          id={`del-ann-${ann.id}`}
                          onClick={() => deleteAnnouncement(ann.id)}
                          className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 3: EVENTS MANAGER */}
          {activeTab === "events" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-base sm:text-lg font-black text-brand-blue-950 tracking-tight">Workshops & Events Manager</h3>
                  <p className="text-xs text-slate-500">Edit schedule cards for live workshops, Olympiad classes, and astronomy nights.</p>
                </div>
                {!editingId && !isAdding && (
                  <button
                    id="add-event-btn"
                    onClick={() => {
                      setIsAdding(true);
                      setEventForm({ type: "Workshop", status: "Upcoming", date: new Date().toISOString().split("T")[0] });
                    }}
                    className="flex items-center gap-1.5 px-3 py-2 bg-brand-blue-900 hover:bg-brand-blue-800 text-white rounded-lg text-xs font-bold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Schedule Event</span>
                  </button>
                )}
              </div>

              {/* Event edit/add form */}
              {(editingId || isAdding) ? (
                <div className="p-5 bg-slate-50 rounded-xl border border-slate-150 space-y-4 animate-in fade-in duration-150">
                  <h4 className="text-xs font-extrabold uppercase text-brand-blue-950 tracking-wider">
                    {isAdding ? "Add New Activity Entry" : `Editing Event ID: ${editingId}`}
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Event Heading</label>
                      <input
                        type="text"
                        id="form-evt-title"
                        value={eventForm.title || ""}
                        onChange={(e) => setEventForm({ ...eventForm, title: e.target.value })}
                        className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded-lg bg-white"
                        placeholder="e.g. Astro Night Sky Observation"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Activity Type</label>
                      <select
                        id="form-evt-type"
                        value={eventForm.type}
                        onChange={(e) => setEventForm({ ...eventForm, type: e.target.value as any })}
                        className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded-lg bg-white"
                      >
                        <option value="Workshop">Workshop</option>
                        <option value="Olympiad">Olympiad</option>
                        <option value="Science Fair">Science Fair</option>
                        <option value="Research Program">Research Program</option>
                        <option value="Competition">Competition</option>
                        <option value="Seminar">Seminar</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Execution Date</label>
                      <input
                        type="date"
                        id="form-evt-date"
                        value={eventForm.date || ""}
                        onChange={(e) => setEventForm({ ...eventForm, date: e.target.value })}
                        className="w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Clock Hours</label>
                      <input
                        type="text"
                        id="form-evt-time"
                        value={eventForm.time || ""}
                        onChange={(e) => setEventForm({ ...eventForm, time: e.target.value })}
                        className="w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-white"
                        placeholder="10:00 AM - 1:00 PM"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">State Status</label>
                      <select
                        id="form-evt-status"
                        value={eventForm.status}
                        onChange={(e) => setEventForm({ ...eventForm, status: e.target.value as any })}
                        className="w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-white"
                      >
                        <option value="Upcoming">Upcoming</option>
                        <option value="Ongoing">Ongoing</option>
                        <option value="Completed">Completed</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Physical Location</label>
                      <input
                        type="text"
                        id="form-evt-loc"
                        value={eventForm.location || ""}
                        onChange={(e) => setEventForm({ ...eventForm, location: e.target.value })}
                        className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded-lg bg-white"
                        placeholder="e.g. Science Lab Floor 2"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Principal Speaker / Organizer</label>
                      <input
                        type="text"
                        id="form-evt-speaker"
                        value={eventForm.speakerOrOrganizer || ""}
                        onChange={(e) => setEventForm({ ...eventForm, speakerOrOrganizer: e.target.value })}
                        className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded-lg bg-white"
                        placeholder="e.g. Ranjit Kumar Das"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Activity Scope & Description</label>
                    <textarea
                      id="form-evt-desc"
                      value={eventForm.description || ""}
                      onChange={(e) => setEventForm({ ...eventForm, description: e.target.value })}
                      rows={3}
                      className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded-lg bg-white"
                      placeholder="Discuss resources, tools, and prerequisites..."
                    />
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      id="evt-save"
                      onClick={saveEvent}
                      className="px-4 py-2 bg-brand-green-600 text-white rounded-lg text-xs font-bold cursor-pointer"
                    >
                      Save Activity
                    </button>
                    <button
                      id="evt-cancel"
                      onClick={() => {
                        setEditingId(null);
                        setIsAdding(false);
                      }}
                      className="px-4 py-2 bg-slate-300 text-slate-700 rounded-lg text-xs font-bold cursor-pointer hover:bg-slate-200"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {events.map((evt) => (
                    <div key={evt.id} id={`admin-evt-row-${evt.id}`} className="p-4 border border-slate-150 rounded-xl hover:border-slate-300 flex justify-between items-center gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-extrabold bg-emerald-50 text-brand-green-600 border border-emerald-200 px-2 py-0.5 rounded">
                            {evt.type}
                          </span>
                          <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded ${
                            evt.status === "Upcoming" ? "bg-amber-100 text-amber-800" :
                            evt.status === "Ongoing" ? "bg-blue-100 text-blue-800" : "bg-slate-100 text-slate-800"
                          }`}>
                            {evt.status}
                          </span>
                          <span className="text-[10px] text-slate-400 font-semibold">{evt.date} &bull; {evt.time}</span>
                        </div>
                        <h4 className="text-sm font-black text-slate-800 mt-1.5">{evt.title}</h4>
                        <p className="text-xs text-slate-400 font-medium">📍 {evt.location} &bull; Speaker: {evt.speakerOrOrganizer || "EC Panel"}</p>
                      </div>
                      <div className="flex gap-1.5 shrink-0">
                        <button
                          id={`edit-evt-${evt.id}`}
                          onClick={() => startEditEvent(evt)}
                          className="p-1.5 bg-blue-50 hover:bg-blue-100 text-brand-blue-700 rounded transition-colors"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          id={`del-evt-${evt.id}`}
                          onClick={() => deleteEvent(evt.id)}
                          className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: PROJECTS MANAGER */}
          {activeTab === "projects" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-base sm:text-lg font-black text-brand-blue-950 tracking-tight">Student Innovation Showcase</h3>
                  <p className="text-xs text-slate-500">Edit code repositories, Arduino schematic links, and award winning models.</p>
                </div>
                {!editingId && !isAdding && (
                  <button
                    id="add-project-btn"
                    onClick={() => {
                      setIsAdding(true);
                      setProjectForm({ category: "Mathematics", isFeatured: false, date: new Date().toISOString().split("T")[0] });
                    }}
                    className="flex items-center gap-1.5 px-3 py-2 bg-brand-blue-900 hover:bg-brand-blue-800 text-white rounded-lg text-xs font-bold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Upload Project</span>
                  </button>
                )}
              </div>

              {/* Project edit form */}
              {(editingId || isAdding) ? (
                <div className="p-5 bg-slate-50 rounded-xl border border-slate-150 space-y-4 animate-in fade-in duration-150">
                  <h4 className="text-xs font-extrabold uppercase text-brand-blue-950 tracking-wider">
                    {isAdding ? "Add Innovation Project" : `Editing Project ID: ${editingId}`}
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Project Name</label>
                      <input
                        type="text"
                        id="form-prj-title"
                        value={projectForm.title || ""}
                        onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })}
                        className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded-lg bg-white"
                        placeholder="e.g. EcoSense IoT"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Student Innovators</label>
                      <input
                        type="text"
                        id="form-prj-innovators"
                        value={projectForm.innovators || ""}
                        onChange={(e) => setProjectForm({ ...projectForm, innovators: e.target.value })}
                        className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded-lg bg-white"
                        placeholder="Mushfiqul Alam, Md. Golam Kibria"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Category Domain</label>
                      <select
                        id="form-prj-category"
                        value={projectForm.category}
                        onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value as any })}
                        className="w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-white"
                      >
                        <option value="Mathematics">Mathematics</option>
                        <option value="Physics">Physics</option>
                        <option value="Chemistry">Chemistry</option>
                        <option value="Biology">Biology</option>
                        <option value="Computer Science">Computer Science</option>
                        <option value="Robotics">Robotics</option>
                        <option value="Environmental">Environmental</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Completion Date</label>
                      <input
                        type="date"
                        id="form-prj-date"
                        value={projectForm.date || ""}
                        onChange={(e) => setProjectForm({ ...projectForm, date: e.target.value })}
                        className="w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">GitHub repository</label>
                      <input
                        type="text"
                        id="form-prj-github"
                        value={projectForm.githubUrl || ""}
                        onChange={(e) => setProjectForm({ ...projectForm, githubUrl: e.target.value })}
                        className="w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-white"
                        placeholder="https://github.com/..."
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Project Summary</label>
                    <textarea
                      id="form-prj-desc"
                      value={projectForm.description || ""}
                      onChange={(e) => setProjectForm({ ...projectForm, description: e.target.value })}
                      rows={3}
                      className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded-lg bg-white"
                    />
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="form-prj-featured"
                      checked={!!projectForm.isFeatured}
                      onChange={(e) => setProjectForm({ ...projectForm, isFeatured: e.target.checked })}
                      className="w-4 h-4 text-brand-blue-900 border-slate-300 rounded"
                    />
                    <label htmlFor="form-prj-featured" className="text-xs font-bold text-slate-700">Display as Featured Innovation on Landing Card</label>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      id="prj-save"
                      onClick={saveProject}
                      className="px-4 py-2 bg-brand-green-600 text-white rounded-lg text-xs font-bold cursor-pointer"
                    >
                      Save Project
                    </button>
                    <button
                      id="prj-cancel"
                      onClick={() => {
                        setEditingId(null);
                        setIsAdding(false);
                      }}
                      className="px-4 py-2 bg-slate-300 text-slate-700 rounded-lg text-xs font-bold cursor-pointer hover:bg-slate-200"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {projects.map((proj) => (
                    <div key={proj.id} id={`admin-prj-row-${proj.id}`} className="p-4 border border-slate-150 rounded-xl hover:border-slate-300 flex justify-between items-center gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-extrabold bg-blue-50 text-brand-blue-700 px-2 py-0.5 rounded">
                            {proj.category}
                          </span>
                          {proj.isFeatured && (
                            <span className="text-[10px] font-extrabold bg-indigo-50 text-indigo-700 border border-indigo-200 px-2 py-0.5 rounded uppercase">
                              Featured Showcase
                            </span>
                          )}
                          <span className="text-[10px] text-slate-400 font-semibold">{proj.date}</span>
                        </div>
                        <h4 className="text-sm font-black text-slate-800 mt-1.5">{proj.title}</h4>
                        <p className="text-xs text-slate-400 font-medium">Engineers: {proj.innovators}</p>
                      </div>
                      <div className="flex gap-1.5 shrink-0">
                        <button
                          id={`edit-prj-${proj.id}`}
                          onClick={() => startEditProject(proj)}
                          className="p-1.5 bg-blue-50 hover:bg-blue-100 text-brand-blue-700 rounded transition-colors"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          id={`del-prj-${proj.id}`}
                          onClick={() => deleteProject(proj.id)}
                          className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 5: EXECUTIVES MANAGER */}
          {activeTab === "executives" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-base sm:text-lg font-black text-brand-blue-950 tracking-tight">Executive Council Setup</h3>
                  <p className="text-xs text-slate-500">Configure profiles for President, GS, Treasurer, and Conveners.</p>
                </div>
                {!editingId && !isAdding && (
                  <button
                    id="add-exec-btn"
                    onClick={() => {
                      setIsAdding(true);
                      setExecutiveForm({ position: "Director", academicYear: "Class 11", order: executives.length + 1 });
                    }}
                    className="flex items-center gap-1.5 px-3 py-2 bg-brand-blue-900 hover:bg-brand-blue-800 text-white rounded-lg text-xs font-bold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Member Card</span>
                  </button>
                )}
              </div>

              {/* Executive edit form */}
              {(editingId || isAdding) ? (
                <div className="p-5 bg-slate-50 rounded-xl border border-slate-150 space-y-4 animate-in fade-in duration-150">
                  <h4 className="text-xs font-extrabold uppercase text-brand-blue-950 tracking-wider">
                    {isAdding ? "Create Executive Profile" : `Editing Executive Profile: ${editingId}`}
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Full Name</label>
                      <input
                        type="text"
                        id="form-ex-name"
                        value={executiveForm.name || ""}
                        onChange={(e) => setExecutiveForm({ ...executiveForm, name: e.target.value })}
                        className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded-lg bg-white"
                        placeholder="e.g. Md. Tanvir Rahman"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Official Position</label>
                      <select
                        id="form-ex-pos"
                        value={executiveForm.position}
                        onChange={(e) => setExecutiveForm({ ...executiveForm, position: e.target.value as any })}
                        className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded-lg bg-white"
                      >
                        <option value="President">President</option>
                        <option value="Vice President">Vice President</option>
                        <option value="General Secretary">General Secretary</option>
                        <option value="Treasurer">Treasurer</option>
                        <option value="Director">Director</option>
                        <option value="Convener">Convener</option>
                        <option value="Assistant Convener">Assistant Convener</option>
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Academic Level</label>
                      <input
                        type="text"
                        id="form-ex-year"
                        value={executiveForm.academicYear || ""}
                        onChange={(e) => setExecutiveForm({ ...executiveForm, academicYear: e.target.value })}
                        className="w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-white"
                        placeholder="Class 12"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Department</label>
                      <input
                        type="text"
                        id="form-ex-dept"
                        value={executiveForm.department || ""}
                        onChange={(e) => setExecutiveForm({ ...executiveForm, department: e.target.value })}
                        className="w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-white"
                        placeholder="e.g. Science Department"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Sort Weight (Order)</label>
                      <input
                        type="number"
                        id="form-ex-order"
                        value={executiveForm.order || 1}
                        onChange={(e) => setExecutiveForm({ ...executiveForm, order: parseInt(e.target.value) || 1 })}
                        className="w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Profile Photo (Unsplash/Simulation Link)</label>
                    <input
                      type="text"
                      id="form-ex-img"
                      value={executiveForm.photoUrl || ""}
                      onChange={(e) => setExecutiveForm({ ...executiveForm, photoUrl: e.target.value })}
                      className="w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-white"
                      placeholder="https://images.unsplash.com/photo-..."
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Executive Summary / Mini Biography</label>
                    <textarea
                      id="form-ex-bio"
                      value={executiveForm.shortBio || ""}
                      onChange={(e) => setExecutiveForm({ ...executiveForm, shortBio: e.target.value })}
                      rows={2.5}
                      className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded-lg bg-white"
                      placeholder="Describe accomplishments..."
                    />
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      id="exec-save"
                      onClick={saveExecutive}
                      className="px-4 py-2 bg-brand-green-600 text-white rounded-lg text-xs font-bold cursor-pointer"
                    >
                      Save Profile
                    </button>
                    <button
                      id="exec-cancel"
                      onClick={() => {
                        setEditingId(null);
                        setIsAdding(false);
                      }}
                      className="px-4 py-2 bg-slate-300 text-slate-700 rounded-lg text-xs font-bold cursor-pointer hover:bg-slate-200"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {executives.map((ex) => (
                    <div key={ex.id} id={`admin-exec-row-${ex.id}`} className="p-4 border border-slate-150 rounded-xl hover:border-slate-300 flex justify-between items-center gap-4 animate-in fade-in">
                      <div className="flex items-center gap-3">
                        <img src={ex.photoUrl} alt="" className="w-10 h-10 rounded-full object-cover shrink-0 border border-slate-100" referrerPolicy="no-referrer" />
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-extrabold bg-slate-900 text-slate-100 px-2 py-0.5 rounded">
                              Order: {ex.order}
                            </span>
                            <span className="text-xs text-brand-green-600 font-extrabold uppercase tracking-wide">{ex.position}</span>
                          </div>
                          <h4 className="text-sm font-black text-slate-800 mt-1">{ex.name}</h4>
                          <p className="text-xs text-slate-400 font-medium">{ex.academicYear} &bull; {ex.department}</p>
                        </div>
                      </div>
                      <div className="flex gap-1.5 shrink-0">
                        <button
                          id={`edit-exec-${ex.id}`}
                          onClick={() => startEditExecutive(ex)}
                          className="p-1.5 bg-blue-50 hover:bg-blue-100 text-brand-blue-700 rounded transition-colors"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          id={`del-exec-${ex.id}`}
                          onClick={() => deleteExecutive(ex.id)}
                          className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 6: CONSTITUTION ARTICLES */}
          {activeTab === "constitution" && (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-base sm:text-lg font-black text-brand-blue-950 tracking-tight">Charter & Constitution Manager</h3>
                  <p className="text-xs text-slate-500">Edit core legislative clauses, guidelines, and governing rules.</p>
                </div>
                {!editingId && !isAdding && (
                  <button
                    id="add-const-btn"
                    onClick={() => {
                      setIsAdding(true);
                      setConstitutionForm({ chapter: "Chapter 1: Name & Status", articleNumber: "Article 1.3" });
                    }}
                    className="flex items-center gap-1.5 px-3 py-2 bg-brand-blue-900 hover:bg-brand-blue-800 text-white rounded-lg text-xs font-bold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Create Article</span>
                  </button>
                )}
              </div>

              {/* Constitution edit form */}
              {(editingId || isAdding) ? (
                <div className="p-5 bg-slate-50 rounded-xl border border-slate-150 space-y-4 animate-in fade-in duration-150">
                  <h4 className="text-xs font-extrabold uppercase text-brand-blue-950 tracking-wider">
                    {isAdding ? "Add New Article Clause" : `Editing Article ID: ${editingId}`}
                  </h4>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Chapter Heading</label>
                      <input
                        type="text"
                        id="form-art-chapter"
                        value={constitutionForm.chapter || ""}
                        onChange={(e) => setConstitutionForm({ ...constitutionForm, chapter: e.target.value })}
                        className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded-lg bg-white"
                        placeholder="Chapter 1: Name & Status"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Article Number</label>
                      <input
                        type="text"
                        id="form-art-num"
                        value={constitutionForm.articleNumber || ""}
                        onChange={(e) => setConstitutionForm({ ...constitutionForm, articleNumber: e.target.value })}
                        className="w-full text-xs p-2.5 border border-slate-200 rounded-lg bg-white"
                        placeholder="Article 1.3"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Article Clause Title</label>
                    <input
                      type="text"
                      id="form-art-title"
                      value={constitutionForm.title || ""}
                      onChange={(e) => setConstitutionForm({ ...constitutionForm, title: e.target.value })}
                      className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded-lg bg-white"
                      placeholder="e.g. Absolute Governing Body veto powers"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-extrabold text-slate-500 uppercase tracking-wider mb-1">Legal Content</label>
                    <textarea
                      id="form-art-content"
                      value={constitutionForm.content || ""}
                      onChange={(e) => setConstitutionForm({ ...constitutionForm, content: e.target.value })}
                      rows={5}
                      className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded-lg bg-white"
                      placeholder="Specify rights, constraints, actions, metrics..."
                    />
                  </div>

                  <div className="flex gap-2 pt-2">
                    <button
                      id="art-save"
                      onClick={saveConstitution}
                      className="px-4 py-2 bg-brand-green-600 text-white rounded-lg text-xs font-bold cursor-pointer"
                    >
                      Save Clause
                    </button>
                    <button
                      id="art-cancel"
                      onClick={() => {
                        setEditingId(null);
                        setIsAdding(false);
                      }}
                      className="px-4 py-2 bg-slate-300 text-slate-700 rounded-lg text-xs font-bold cursor-pointer hover:bg-slate-200"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {constitution.map((art) => (
                    <div key={art.id} id={`admin-art-row-${art.id}`} className="p-4 border border-slate-150 rounded-xl hover:border-slate-300 flex justify-between items-start gap-4">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-extrabold bg-slate-100 text-slate-700 px-2 py-0.5 rounded">
                            {art.chapter}
                          </span>
                          <span className="text-[10px] font-extrabold text-brand-green-600">{art.articleNumber}</span>
                        </div>
                        <h4 className="text-sm font-black text-slate-800 mt-1.5">{art.title}</h4>
                        <p className="text-xs text-slate-500 line-clamp-1 mt-0.5">{art.content}</p>
                      </div>
                      <div className="flex gap-1.5 shrink-0">
                        <button
                          id={`edit-art-${art.id}`}
                          onClick={() => startEditConstitution(art)}
                          className="p-1.5 bg-blue-50 hover:bg-blue-100 text-brand-blue-700 rounded transition-colors"
                        >
                          <Edit className="w-3.5 h-3.5" />
                        </button>
                        <button
                          id={`del-art-${art.id}`}
                          onClick={() => deleteConstitution(art.id)}
                          className="p-1.5 bg-red-50 hover:bg-red-100 text-red-600 rounded transition-colors"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* TAB 7: MEMBERSHIP SYSTEM PANEL */}
          {activeTab === "membership" && (
            <div className="space-y-6">
              <MembershipWorkflow currentUser={currentUser} />
            </div>
          )}

          {/* TAB 8: FINANCIAL TRANSPARENCY PANEL */}
          {activeTab === "finances" && (
            <div className="space-y-6">
              <FinancialTransparency currentUser={currentUser} />
            </div>
          )}

          {/* TAB 9: LOGO MANAGEMENT PANEL */}
          {activeTab === "logo" && (
            <div className="space-y-6">
              <LogoManagement 
                settings={settings} 
                onLogoChange={(url) => setSettings({ ...settings, logoUrl: url })} 
                currentUser={currentUser} 
              />
            </div>
          )}

          {/* TAB 10: OWNERSHIP TRANSFER PANEL */}
          {activeTab === "transfer" && (
            <div className="space-y-6">
              <OwnershipTransfer 
                currentUser={currentUser} 
                adminUsers={adminUsers} 
                onOwnershipTransferred={(newEmail) => {
                  const updatedAdmins = adminUsers.map(user => {
                    if (user.email === newEmail) {
                      return { ...user, role: "Super Admin" as Role };
                    }
                    if (user.role === "Super Admin") {
                      return { ...user, role: "Admin" as Role };
                    }
                    return user;
                  });
                  setAdminUsers(updatedAdmins);
                  const currentSelf = updatedAdmins.find(u => u.email === currentUser?.email);
                  if (currentSelf) {
                    setCurrentUser(currentSelf);
                  }
                  showToast("👑 Ownership Handover Executed! Your role has been demoted to Admin.");
                }} 
              />
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
