/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { 
  Upload, 
  Trash2, 
  RotateCcw, 
  Eye, 
  Check, 
  X, 
  UserCheck, 
  Users, 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  PieChart, 
  FileText, 
  AlertCircle, 
  ArrowRightLeft, 
  Shield, 
  Plus, 
  Search,
  Download
} from "lucide-react";
import { 
  getLogos, 
  addLogo, 
  setActiveLogo, 
  deleteLogo, 
  uploadFileToStorage,
  getMemberships,
  registerMembership,
  updateMembershipStatus,
  deleteMembership,
  getFinancialRecords,
  addFinancialRecord,
  deleteFinancialRecord,
  getTransferLogs,
  logTransfer,
  MembershipRecord,
  FinancialRecord,
  LogoHistoryRecord
} from "../lib/supabase";
import { ClubSettings, AdminUser, TransferLog } from "../types";
import OfficialLogo from "./OfficialLogo";

// ==================================================
// MODULE A: SUPER ADMIN LOGO MANAGEMENT
// ==================================================
interface LogoManagementProps {
  settings: ClubSettings;
  onLogoChange: (newLogoUrl: string) => void;
  currentUser: AdminUser | null;
}

export function LogoManagement({ settings, onLogoChange, currentUser }: LogoManagementProps) {
  const [logoList, setLogoList] = useState<LogoHistoryRecord[]>([]);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [previewFile, setPreviewFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [logoName, setLogoName] = useState("");

  const isSuperAdmin = currentUser?.role === "Super Admin";

  useEffect(() => {
    loadLogos();
  }, []);

  const loadLogos = async () => {
    const list = await getLogos();
    setLogoList(list);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError("");
    const file = e.target.files?.[0];
    if (file) {
      if (!file.type.startsWith("image/")) {
        setError("Only image files (PNG, JPG, SVG) are allowed.");
        return;
      }
      setPreviewFile(file);
      setPreviewUrl(URL.createObjectURL(file));
      setLogoName(file.name.split(".")[0]);
    }
  };

  const handlePublishPreview = async () => {
    if (!previewFile) return;
    setUploading(true);
    try {
      const publicUrl = await uploadFileToStorage(previewFile, "club-logos");
      const record = await addLogo(logoName || "Uploaded Logo", publicUrl);
      await setActiveLogo(record.id);
      onLogoChange(publicUrl);
      setPreviewFile(null);
      setPreviewUrl("");
      setLogoName("");
      await loadLogos();
    } catch (err: any) {
      setError(err.message || "Failed to publish logo.");
    } finally {
      setUploading(false);
    }
  };

  const handleRestore = async (logo: LogoHistoryRecord) => {
    await setActiveLogo(logo.id);
    onLogoChange(logo.url);
    await loadLogos();
  };

  const handleDelete = async (id: string) => {
    await deleteLogo(id);
    await loadLogos();
  };

  return (
    <div className="bg-white rounded border border-slate-150 p-6 space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-150">
        <div>
          <h3 className="text-base font-black text-brand-blue-950">Super Admin Logo Management</h3>
          <p className="text-xs text-slate-500 font-light">Replace, upload, preview, and restore the official academy club branding.</p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] bg-brand-blue-950 text-brand-green-500 font-bold px-2.5 py-1 rounded">
            Super Admin Access Only
          </span>
        </div>
      </div>

      {!isSuperAdmin ? (
        <div className="p-4 bg-amber-50 border border-amber-200 text-amber-800 rounded flex items-center gap-3 text-xs">
          <AlertCircle className="w-4 h-4 flex-shrink-0" />
          <span>You do not have Super Admin permissions. Only the current Super Admin can upload, edit, or swap official logos.</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Upload and Preview Form (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Publish New Logo</h4>
            
            <div className="border border-dashed border-slate-200 rounded p-6 flex flex-col items-center justify-center bg-slate-50 relative group">
              {previewUrl ? (
                <div className="text-center space-y-4">
                  <img src={previewUrl} alt="Preview logo" className="w-24 h-24 object-contain mx-auto border border-slate-200 p-2 bg-white rounded" />
                  <div className="text-xs text-slate-500 font-medium truncate max-w-xs">{logoName}</div>
                  <div className="flex items-center justify-center gap-2">
                    <button 
                      onClick={() => { setPreviewFile(null); setPreviewUrl(""); }}
                      className="px-2.5 py-1 text-[10px] font-bold border border-slate-200 rounded text-red-600 hover:bg-red-50 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button 
                      onClick={handlePublishPreview}
                      disabled={uploading}
                      className="px-2.5 py-1 text-[10px] font-bold bg-brand-blue-950 text-white rounded hover:bg-slate-900 flex items-center gap-1 cursor-pointer"
                    >
                      {uploading ? "Uploading..." : "Publish & Update Site"}
                    </button>
                  </div>
                </div>
              ) : (
                <label className="cursor-pointer text-center space-y-2">
                  <Upload className="w-8 h-8 text-slate-400 mx-auto group-hover:text-brand-green-500 transition-colors" />
                  <span className="block text-xs font-semibold text-brand-blue-950">Click to upload logo file</span>
                  <span className="block text-[10px] text-slate-400">PNG, SVG, or JPEG. Min 200x200px recommended.</span>
                  <input type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                </label>
              )}
            </div>

            {error && (
              <p className="text-[10px] text-red-600 font-medium">{error}</p>
            )}

            {/* Current Active Brand Panel */}
            <div className="border border-slate-150 rounded p-4 bg-slate-50/50 space-y-3">
              <span className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">Active Logo Rendered on Site</span>
              <div className="flex items-center gap-3 bg-white p-3 rounded border border-slate-150">
                <OfficialLogo className="h-10 w-10" customUrl={settings.logoUrl} size="md" />
                <div>
                  <h5 className="text-xs font-black text-brand-blue-950">AAAM&S Club Brand Logo</h5>
                  <p className="text-[10px] text-slate-500 font-light truncate max-w-[200px]">
                    {settings.logoUrl || "Default Vector SVG"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: History Timeline / Logo Archive (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Logo History and Rollbacks</h4>
            
            <div className="space-y-3 max-h-[360px] overflow-y-auto pr-1">
              {logoList.map((logo) => (
                <div 
                  key={logo.id} 
                  className={`flex items-center justify-between p-3.5 rounded border transition-all ${
                    logo.is_active || (logo.id === "logo-default" && !settings.logoUrl)
                      ? "border-emerald-200 bg-emerald-50/20 shadow-xs" 
                      : "border-slate-150 bg-white"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded border border-slate-150 bg-slate-50 p-1 flex items-center justify-center">
                      <OfficialLogo size="sm" customUrl={logo.url} />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-brand-blue-950">{logo.name}</span>
                        {(logo.is_active || (logo.id === "logo-default" && !settings.logoUrl)) && (
                          <span className="text-[9px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded">Active</span>
                        )}
                      </div>
                      <span className="block text-[10px] text-slate-400">Published: {new Date(logo.created_at).toLocaleString()}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    {!(logo.is_active || (logo.id === "logo-default" && !settings.logoUrl)) && (
                      <>
                        <button 
                          onClick={() => handleRestore(logo)}
                          className="p-1.5 bg-slate-50 hover:bg-slate-100 rounded text-brand-blue-950 border border-slate-200 text-[10px] font-bold flex items-center gap-1 cursor-pointer"
                          title="Restore this logo"
                        >
                          <RotateCcw className="w-3 h-3" />
                          <span>Activate</span>
                        </button>
                        {logo.id !== "logo-default" && (
                          <button 
                            onClick={() => handleDelete(logo.id)}
                            className="p-1.5 hover:bg-red-50 rounded text-red-600 border border-red-100 cursor-pointer"
                            title="Delete logo record"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ==================================================
// MODULE B: MEMBERSHIP SYSTEM WITH WORKFLOW & DASHBOARD
// ==================================================
export function MembershipWorkflow({ currentUser }: { currentUser: AdminUser | null }) {
  const [members, setMembers] = useState<MembershipRecord[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  // Application form (General sign up)
  const [regName, setRegName] = useState("");
  const [regEmail, setRegEmail] = useState("");
  const [regPhone, setRegPhone] = useState("");
  const [regCategory, setRegCategory] = useState<any>("General Member");
  const [regInstitutionId, setRegInstitutionId] = useState("");
  const [regDept, setRegDept] = useState("");
  const [regBio, setRegBio] = useState("");
  const [regSuccess, setRegSuccess] = useState(false);

  // Members login dashboard simulation
  const [loginEmail, setLoginEmail] = useState("");
  const [memberSession, setMemberSession] = useState<MembershipRecord | null>(null);
  const [memberLoginError, setMemberLoginError] = useState("");

  const isAdmin = currentUser && ["Super Admin", "Admin", "Editor"].includes(currentUser.role);

  useEffect(() => {
    loadMembers();
  }, []);

  const loadMembers = async () => {
    setLoading(true);
    const data = await getMemberships();
    setMembers(data);
    setLoading(false);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!regName || !regEmail || !regPhone) return;
    try {
      await registerMembership({
        name: regName,
        email: regEmail,
        phone: regPhone,
        category: regCategory,
        institution_id: regInstitutionId,
        department: regDept,
        bio: regBio
      });
      setRegSuccess(true);
      setTimeout(() => {
        setRegSuccess(false);
        setRegName("");
        setRegEmail("");
        setRegPhone("");
        setRegInstitutionId("");
        setRegDept("");
        setRegBio("");
      }, 5000);
      await loadMembers();
    } catch (err) {
      console.error(err);
    }
  };

  const handleStatusChange = async (id: string, status: "Approved" | "Declined") => {
    await updateMembershipStatus(id, status);
    await loadMembers();
    if (memberSession && memberSession.id === id) {
      setMemberSession(prev => prev ? { ...prev, status } : null);
    }
  };

  const handleDeleteMember = async (id: string) => {
    if (confirm("Are you sure you want to remove this member profile?")) {
      await deleteMembership(id);
      await loadMembers();
    }
  };

  const handleMemberLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setMemberLoginError("");
    const found = members.find(m => m.email.toLowerCase() === loginEmail.trim().toLowerCase());
    if (found) {
      setMemberSession(found);
    } else {
      setMemberLoginError("No member application found with this email. Please register below first.");
    }
  };

  const filteredMembers = members.filter(m => {
    const matchesSearch = m.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          m.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          m.phone.includes(searchTerm);
    const matchesCategory = categoryFilter === "all" || m.category === categoryFilter;
    const matchesStatus = statusFilter === "all" || m.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  return (
    <div className="space-y-8">
      {/* 1. Member Dashboard and Registration portals for public visitors */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: Registration Form (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded border border-slate-150 p-6 space-y-4">
          <div>
            <h3 className="text-sm font-black text-brand-blue-950 uppercase tracking-wide">Science & Math Club Membership Application</h3>
            <p className="text-xs text-slate-500 font-light">Join the most prestigious student STEM research society in Chandpur.</p>
          </div>

          {regSuccess ? (
            <div className="p-6 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded text-center space-y-3">
              <UserCheck className="w-10 h-10 text-brand-green-600 mx-auto" />
              <h4 className="text-sm font-bold text-brand-blue-950">Application Dispatched Successfully!</h4>
              <p className="text-xs text-slate-600 max-w-md mx-auto">
                Thank you, your membership registration has been sent to the Al-Amin Academy general committee. You can check your application status dynamically in the Member Portal on the right using your email.
              </p>
            </div>
          ) : (
            <form onSubmit={handleRegister} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Full Name</label>
                  <input required type="text" value={regName} onChange={(e) => setRegName(e.target.value)} placeholder="e.g. Abdullah Al Noman" className="w-full p-2.5 border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-brand-green-500" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Email Address</label>
                  <input required type="email" value={regEmail} onChange={(e) => setRegEmail(e.target.value)} placeholder="e.g. noman@gmail.com" className="w-full p-2.5 border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-brand-green-500" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Phone Number</label>
                  <input required type="text" value={regPhone} onChange={(e) => setRegPhone(e.target.value)} placeholder="e.g. +880 1712-345678" className="w-full p-2.5 border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-brand-green-500" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Desired Membership Tier</label>
                  <select value={regCategory} onChange={(e) => setRegCategory(e.target.value as any)} className="w-full p-2.5 border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-brand-green-500 bg-white">
                    <option value="General Member">General Member</option>
                    <option value="Active Member">Active Member</option>
                    <option value="Executive Member">Executive Member</option>
                    <option value="Permanent Member">Permanent Member</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Academy Roll / ID</label>
                  <input type="text" value={regInstitutionId} onChange={(e) => setRegInstitutionId(e.target.value)} placeholder="e.g. AA-2026-451" className="w-full p-2.5 border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-brand-green-500" />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Class / Department</label>
                  <input required type="text" value={regDept} onChange={(e) => setRegDept(e.target.value)} placeholder="e.g. Science Class 10 / Mathematics" className="w-full p-2.5 border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-brand-green-500" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Research Interests / Scientific Bio</label>
                <textarea rows={3} value={regBio} onChange={(e) => setRegBio(e.target.value)} placeholder="Explain briefly why you are interested in physics, mathematics, coding, or astronomy..." className="w-full p-2.5 border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-brand-green-500"></textarea>
              </div>

              <button type="submit" className="w-full py-2.5 bg-brand-blue-950 text-white font-bold rounded hover:bg-slate-900 cursor-pointer text-xs transition-colors">
                Submit Application Profile
              </button>
            </form>
          )}
        </div>

        {/* Right: Personal Member Status & Dashboard (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded border border-slate-150 p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-black text-brand-blue-950 uppercase tracking-wide">Interactive Member Portal</h3>
            <p className="text-xs text-slate-500 font-light mb-4">Log in to view your official digital badge and active club statistics.</p>
            
            {!memberSession ? (
              <form onSubmit={handleMemberLogin} className="space-y-4">
                <div className="text-xs">
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Your Registered Email</label>
                  <input 
                    required 
                    type="email" 
                    value={loginEmail} 
                    onChange={(e) => setLoginEmail(e.target.value)} 
                    placeholder="e.g. sabbir@gmail.com" 
                    className="w-full p-2.5 border border-slate-200 rounded text-xs focus:outline-none focus:ring-1 focus:ring-brand-green-500" 
                  />
                </div>
                {memberLoginError && (
                  <p className="text-[10px] text-red-600 font-semibold">{memberLoginError}</p>
                )}
                <button type="submit" className="w-full py-2 bg-slate-900 text-white font-bold text-xs rounded hover:bg-slate-800 cursor-pointer">
                  Query Status & Load Dashboard
                </button>
              </form>
            ) : (
              <div className="space-y-4">
                {/* Simulated Digital Membership Card */}
                <div className="relative bg-brand-blue-950 text-white rounded p-5 border border-slate-800 overflow-hidden shadow">
                  <div className="absolute right-0 bottom-0 w-24 h-24 bg-brand-green-500/10 rounded-full blur-xl"></div>
                  
                  <div className="flex justify-between items-start pb-4 border-b border-slate-800">
                    <div>
                      <h4 className="text-[10px] text-brand-green-500 font-bold tracking-wider uppercase">AAAM&S Club Member Card</h4>
                      <p className="text-xs font-black truncate max-w-[200px]">{memberSession.name}</p>
                    </div>
                    <div className="bg-white/10 px-2 py-0.5 rounded text-[8px] font-bold text-slate-300">
                      ID: {memberSession.institution_id || "PENDING"}
                    </div>
                  </div>

                  <div className="pt-4 grid grid-cols-2 gap-3 text-[10px]">
                    <div>
                      <span className="text-slate-400 block font-light">Tiers Rank</span>
                      <span className="font-semibold text-brand-green-500">{memberSession.category}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block font-light">Affiliation</span>
                      <span className="font-semibold truncate block">{memberSession.department}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block font-light">Status</span>
                      <span className={`font-bold inline-block px-1.5 py-0.2 rounded ${
                        memberSession.status === "Approved" ? "bg-emerald-500/20 text-emerald-400" :
                        memberSession.status === "Pending" ? "bg-yellow-500/20 text-yellow-400" :
                        "bg-red-500/20 text-red-400"
                      }`}>{memberSession.status}</span>
                    </div>
                    <div>
                      <span className="text-slate-400 block font-light">Since</span>
                      <span className="font-semibold">{memberSession.joined_date}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button onClick={() => setMemberSession(null)} className="w-full text-center py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded cursor-pointer">
                    Log Out Portal
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-slate-100 text-[10px] text-slate-400 font-light leading-relaxed">
            *Memberships must be approved by an administrator before member status becomes Active on public registers.
          </div>
        </div>
      </div>

      {/* 2. Admin Membership Review panel (Approval workflow) */}
      {isAdmin && (
        <div className="bg-white rounded border border-slate-150 p-6 space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-slate-150">
            <div>
              <h3 className="text-base font-black text-brand-blue-950">Administrative Membership Approval Workflow</h3>
              <p className="text-xs text-slate-500 font-light">Verify academic transcripts, roll numbers, and grant club permissions.</p>
            </div>
            
            {/* Filter Tools */}
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <div className="relative">
                <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-400" />
                <input 
                  type="text" 
                  value={searchTerm} 
                  onChange={(e) => setSearchTerm(e.target.value)} 
                  placeholder="Search applicants..." 
                  className="pl-8 pr-2.5 py-1.5 border border-slate-200 rounded text-xs focus:outline-none focus:ring-1 focus:ring-brand-green-500 bg-white" 
                />
              </div>

              <select value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)} className="p-1.5 border border-slate-200 rounded text-xs bg-white">
                <option value="all">All Tiers</option>
                <option value="General Member">General</option>
                <option value="Active Member">Active</option>
                <option value="Executive Member">Executive</option>
                <option value="Permanent Member">Permanent</option>
              </select>

              <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)} className="p-1.5 border border-slate-200 rounded text-xs bg-white">
                <option value="all">All Statuses</option>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Declined">Declined</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="text-center py-8 text-xs text-slate-400">Loading registrations...</div>
          ) : filteredMembers.length === 0 ? (
            <div className="text-center py-8 text-xs text-slate-400 font-light">No membership applications found matching criteria.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-150 text-slate-600 font-bold text-[10px] uppercase tracking-wider">
                    <th className="p-3">Applicant Name</th>
                    <th className="p-3">Contact</th>
                    <th className="p-3">Tier Requested</th>
                    <th className="p-3">Department & Roll</th>
                    <th className="p-3">Status</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredMembers.map((m) => (
                    <tr key={m.id} className="hover:bg-slate-50/50">
                      <td className="p-3 font-semibold text-brand-blue-950">
                        {m.name}
                        {m.bio && <p className="text-[10px] text-slate-400 font-normal mt-0.5 max-w-sm">{m.bio}</p>}
                      </td>
                      <td className="p-3 font-light text-slate-600">
                        <span className="block">{m.email}</span>
                        <span className="block text-[10px] text-slate-400">{m.phone}</span>
                      </td>
                      <td className="p-3 font-semibold text-brand-green-600">{m.category}</td>
                      <td className="p-3 font-light text-slate-500">
                        <span className="block">{m.department}</span>
                        <span className="block text-[10px] text-slate-400">Roll: {m.institution_id || "N/A"}</span>
                      </td>
                      <td className="p-3">
                        <span className={`inline-block px-2 py-0.5 rounded text-[9px] font-bold ${
                          m.status === "Approved" ? "bg-emerald-100 text-emerald-800" :
                          m.status === "Pending" ? "bg-yellow-100 text-yellow-800" :
                          "bg-red-100 text-red-800"
                        }`}>{m.status}</span>
                      </td>
                      <td className="p-3 text-right space-x-1">
                        {m.status === "Pending" && (
                          <>
                            <button 
                              onClick={() => handleStatusChange(m.id, "Approved")}
                              className="p-1 text-emerald-600 hover:bg-emerald-50 rounded border border-emerald-100 cursor-pointer"
                              title="Approve Member"
                            >
                              <Check className="w-3.5 h-3.5" />
                            </button>
                            <button 
                              onClick={() => handleStatusChange(m.id, "Declined")}
                              className="p-1 text-red-600 hover:bg-red-50 rounded border border-red-100 cursor-pointer"
                              title="Decline Member"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}
                        <button 
                          onClick={() => handleDeleteMember(m.id)}
                          className="p-1 text-slate-400 hover:text-red-600 hover:bg-slate-100 rounded border border-slate-150 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ==================================================
// MODULE C: FINANCIAL TRANSPARENCY & FUND ALLOCATIONS
// ==================================================
export function FinancialTransparency({ currentUser }: { currentUser: AdminUser | null }) {
  const [records, setRecords] = useState<FinancialRecord[]>([]);
  const [title, setTitle] = useState("");
  const [type, setType] = useState<"Income" | "Expense">("Income");
  const [category, setCategory] = useState<any>("Membership Fees");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [auditNote, setAuditNote] = useState("");
  const [error, setError] = useState("");

  const isAdmin = currentUser && ["Super Admin", "Admin", "Editor"].includes(currentUser.role);

  useEffect(() => {
    loadFinances();
  }, []);

  const loadFinances = async () => {
    const data = await getFinancialRecords();
    setRecords(data);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    const amt = parseFloat(amount);
    if (!title || isNaN(amt) || amt <= 0 || !date) {
      setError("Please complete all financial inputs correctly.");
      return;
    }
    await addFinancialRecord({
      title,
      type,
      category,
      amount: amt,
      date,
      recorded_by: currentUser?.name || "Admin Officer",
      audit_note: auditNote
    });
    setTitle("");
    setAmount("");
    setAuditNote("");
    await loadFinances();
  };

  const handleDelete = async (id: string) => {
    if (confirm("Delete this financial record permanently from the ledger?")) {
      await deleteFinancialRecord(id);
      await loadFinances();
    }
  };

  // Calculations
  const totalIncome = records.filter(r => r.type === "Income").reduce((sum, r) => sum + r.amount, 0);
  const totalExpense = records.filter(r => r.type === "Expense").reduce((sum, r) => sum + r.amount, 0);
  const netReserve = totalIncome - totalExpense;

  // allocations:
  // Operational Fund: 40%
  // Project Fund: 30%
  // Emergency Fund: 20%
  // Legacy Fund: 10%
  const activeReserve = netReserve > 0 ? netReserve : 0;
  const allocationOperational = activeReserve * 0.4;
  const allocationProject = activeReserve * 0.3;
  const allocationEmergency = activeReserve * 0.2;
  const allocationLegacy = activeReserve * 0.1;

  return (
    <div className="space-y-8">
      {/* 1. Header & Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded border border-slate-150 p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Total Gross Revenue</span>
            <TrendingUp className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-xl font-black text-brand-blue-950">৳{totalIncome.toLocaleString()}</span>
            <span className="text-[10px] text-slate-400">BDT</span>
          </div>
        </div>

        <div className="bg-white rounded border border-slate-150 p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Disbursed Expenditures</span>
            <TrendingDown className="w-4 h-4 text-red-500" />
          </div>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-xl font-black text-brand-blue-950">৳{totalExpense.toLocaleString()}</span>
            <span className="text-[10px] text-slate-400">BDT</span>
          </div>
        </div>

        <div className="bg-white rounded border border-slate-150 p-4 shadow-xs">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Net Reserve Balance</span>
            <DollarSign className="w-4 h-4 text-brand-green-600" />
          </div>
          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-xl font-black text-brand-blue-950">৳{netReserve.toLocaleString()}</span>
            <span className="text-[10px] text-slate-400">BDT</span>
          </div>
        </div>

        <div className="bg-brand-blue-950 text-white rounded p-4 border border-slate-800 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-300 uppercase tracking-wider">Transparency Standard</span>
            <Shield className="w-4 h-4 text-brand-green-500" />
          </div>
          <div className="text-[10px] text-slate-400 font-light leading-snug">
            Real-time public audits matching NDSC Standards.
          </div>
        </div>
      </div>

      {/* 2. Mandatory Allocation Distribution Visualizer */}
      <div className="bg-white rounded border border-slate-150 p-6 space-y-4">
        <div>
          <h3 className="text-sm font-black text-brand-blue-950 uppercase tracking-wide">Dynamic Reserve Allocation Distribution</h3>
          <p className="text-xs text-slate-500 font-light">As per Chapter 4, Article 4.3 of the club constitution, net reserves are automatically allocated instantly:</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="p-4 rounded border border-slate-150 bg-slate-50/50">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold text-slate-500">Operational Fund</span>
              <span className="text-[10px] bg-slate-200 text-slate-700 px-1.5 py-0.2 rounded font-black">40%</span>
            </div>
            <p className="mt-2 text-base font-black text-brand-blue-950">৳{allocationOperational.toLocaleString()}</p>
            <span className="block text-[9px] text-slate-400 font-light mt-1">Utility & maintenance</span>
          </div>

          <div className="p-4 rounded border border-slate-150 bg-slate-50/50">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold text-slate-500">Project Fund</span>
              <span className="text-[10px] bg-brand-green-500/20 text-brand-green-700 px-1.5 py-0.2 rounded font-black">30%</span>
            </div>
            <p className="mt-2 text-base font-black text-brand-blue-950">৳{allocationProject.toLocaleString()}</p>
            <span className="block text-[9px] text-slate-400 font-light mt-1">Robotics & software design</span>
          </div>

          <div className="p-4 rounded border border-slate-150 bg-slate-50/50">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold text-slate-500">Emergency Fund</span>
              <span className="text-[10px] bg-blue-100 text-blue-700 px-1.5 py-0.2 rounded font-black">20%</span>
            </div>
            <p className="mt-2 text-base font-black text-brand-blue-950">৳{allocationEmergency.toLocaleString()}</p>
            <span className="block text-[9px] text-slate-400 font-light mt-1">Olympiad tours & grants</span>
          </div>

          <div className="p-4 rounded border border-slate-150 bg-slate-50/50">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold text-slate-500">Legacy Fund</span>
              <span className="text-[10px] bg-yellow-100 text-yellow-700 px-1.5 py-0.2 rounded font-black">10%</span>
            </div>
            <p className="mt-2 text-base font-black text-brand-blue-950">৳{allocationLegacy.toLocaleString()}</p>
            <span className="block text-[9px] text-slate-400 font-light mt-1">Scholarships & alumni logs</span>
          </div>
        </div>

        {/* Dynamic Multi-color Stacked Bar Chart */}
        <div className="w-full h-3 rounded bg-slate-150 overflow-hidden flex">
          <div style={{ width: "40%" }} className="bg-slate-400" title="Operational: 40%"></div>
          <div style={{ width: "30%" }} className="bg-brand-green-500" title="Project: 30%"></div>
          <div style={{ width: "20%" }} className="bg-blue-500" title="Emergency: 20%"></div>
          <div style={{ width: "10%" }} className="bg-yellow-500" title="Legacy: 10%"></div>
        </div>
      </div>

      {/* 3. Transaction Logs and Add Record wizard */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left: General Public Transaction Logs (7 cols) */}
        <div className="lg:col-span-7 bg-white rounded border border-slate-150 p-6 space-y-4">
          <div>
            <h3 className="text-sm font-black text-brand-blue-950 uppercase tracking-wide">Public Auditing Ledger</h3>
            <p className="text-xs text-slate-500 font-light">All revenues, grants, membership receipts, and maintenance costs are logged dynamically.</p>
          </div>

          <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
            {records.map((r) => (
              <div key={r.id} className="flex items-center justify-between p-3 border border-slate-100 rounded bg-slate-50/50 text-xs hover:bg-slate-50">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-brand-blue-950">{r.title}</span>
                    <span className={`px-1.5 py-0.2 rounded text-[8px] font-black uppercase ${
                      r.type === "Income" ? "bg-emerald-100 text-emerald-800" : "bg-red-100 text-red-800"
                    }`}>{r.category}</span>
                  </div>
                  {r.audit_note && <p className="text-[10px] text-slate-500 font-light italic">{r.audit_note}</p>}
                  <span className="block text-[9px] text-slate-400">Recorded: {r.date} &bull; Audited by: {r.recorded_by}</span>
                </div>

                <div className="flex items-center gap-3">
                  <span className={`font-black text-sm ${
                    r.type === "Income" ? "text-emerald-600" : "text-red-600"
                  }`}>
                    {r.type === "Income" ? "+" : "-"}৳{r.amount.toLocaleString()}
                  </span>
                  {isAdmin && (
                    <button onClick={() => handleDelete(r.id)} className="text-slate-300 hover:text-red-600 cursor-pointer">
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Add New Transaction (For Admins) (5 cols) */}
        <div className="lg:col-span-5 bg-white rounded border border-slate-150 p-6 space-y-4">
          <div>
            <h3 className="text-sm font-black text-brand-blue-950 uppercase tracking-wide">Record Financial Transaction</h3>
            <p className="text-xs text-slate-500 font-light">Publish financial inflows and operational bills instantly to the audit ledger.</p>
          </div>

          {!isAdmin ? (
            <div className="p-4 bg-slate-50 border border-slate-200 rounded text-[11px] text-slate-500 leading-normal">
              Only executive committee treasurers and logged-in admins are authorized to append records to this digital science ledger.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3 text-xs">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Transaction Title</label>
                <input required type="text" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Purchase of 5 Arduino UNOs" className="w-full p-2 border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-brand-green-500" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Inflow/Outflow</label>
                  <select value={type} onChange={(e) => {
                    const t = e.target.value as any;
                    setType(t);
                    setCategory(t === "Income" ? "Membership Fees" : "Operations");
                  }} className="w-full p-2 border border-slate-200 rounded bg-white">
                    <option value="Income">Income (+)</option>
                    <option value="Expense">Expense (-)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Amount (BDT)</label>
                  <input required type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="e.g. 5000" className="w-full p-2 border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-brand-green-500" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Category</label>
                  <select value={category} onChange={(e) => setCategory(e.target.value as any)} className="w-full p-2 border border-slate-200 rounded bg-white">
                    {type === "Income" ? (
                      <>
                        <option value="Membership Fees">Membership Fees</option>
                        <option value="Donations">Donations</option>
                        <option value="Sponsorships">Sponsorships</option>
                        <option value="Event Income">Event Income</option>
                        <option value="Project Income">Project Income</option>
                      </>
                    ) : (
                      <>
                        <option value="Operations">Operations</option>
                        <option value="Events">Events</option>
                        <option value="Projects">Projects</option>
                        <option value="Emergency">Emergency</option>
                        <option value="Other">Other</option>
                      </>
                    )}
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Record Date</label>
                  <input required type="date" value={date} onChange={(e) => setDate(e.target.value)} className="w-full p-2 border border-slate-200 rounded" />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Internal Audit / Verification Note</label>
                <input type="text" value={auditNote} onChange={(e) => setAuditNote(e.target.value)} placeholder="e.g. Verified by Mrs. Shahnaz Begum (Vice Principal)" className="w-full p-2 border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-brand-green-500" />
              </div>

              {error && <p className="text-[10px] text-red-600 font-semibold">{error}</p>}

              <button type="submit" className="w-full py-2 bg-brand-blue-950 text-white font-bold rounded hover:bg-slate-900 cursor-pointer text-xs">
                Publish Ledger Entry
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

// ==================================================
// MODULE D: SUPER ADMIN OWNERSHIP TRANSFER SYSTEM
// ==================================================
interface OwnershipTransferProps {
  currentUser: AdminUser | null;
  adminUsers: AdminUser[];
  onOwnershipTransferred: (newSuperAdminEmail: string) => void;
}

export function OwnershipTransfer({ currentUser, adminUsers, onOwnershipTransferred }: OwnershipTransferProps) {
  const [logs, setLogs] = useState<TransferLog[]>([]);
  const [selectedEmail, setSelectedEmail] = useState("");
  const [confirmText, setConfirmText] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const isSuperAdmin = currentUser?.role === "Super Admin";

  useEffect(() => {
    loadLogs();
  }, []);

  const loadLogs = async () => {
    const list = await getTransferLogs();
    setLogs(list);
  };

  const handleTransfer = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess(false);

    if (!selectedEmail) {
      setError("Please select a target Administrator profile.");
      return;
    }

    if (confirmText !== "TRANSFER OWNERSHIP") {
      setError("Please type 'TRANSFER OWNERSHIP' in all capitals to confirm this absolute action.");
      return;
    }

    const matchedTarget = adminUsers.find(u => u.email === selectedEmail);
    if (!matchedTarget) {
      setError("Target administrator profile not found.");
      return;
    }

    try {
      // Record Transfer Log permanently
      await logTransfer({
        fromEmail: currentUser?.email || "system@aaamsc.org",
        toEmail: selectedEmail,
        date: new Date().toLocaleString(),
        notes: notes || "System executive committee handover."
      });

      // Execute handover
      onOwnershipTransferred(selectedEmail);
      setSuccess(true);
      setConfirmText("");
      setNotes("");
      setSelectedEmail("");
      await loadLogs();
    } catch (err: any) {
      setError(err.message || "Ownership transfer failed.");
    }
  };

  return (
    <div className="bg-white rounded border border-slate-150 p-6 space-y-6">
      <div className="flex items-center justify-between pb-4 border-b border-slate-150">
        <div>
          <h3 className="text-base font-black text-brand-blue-950">Administrative Handover & Ownership Transfer</h3>
          <p className="text-xs text-slate-500 font-light font-light">Transfer global database clearance and master-keys to the incoming Squad President.</p>
        </div>
        <span className="text-[10px] bg-red-100 text-red-800 font-bold px-2.5 py-1 rounded">
          Executive Master Key Section
        </span>
      </div>

      {!isSuperAdmin ? (
        <div className="p-4 bg-red-50 border border-red-150 text-red-800 rounded flex items-center gap-3 text-xs">
          <AlertCircle className="w-4.5 h-4.5 flex-shrink-0" />
          <span>Master transfer protocol is restricted. Only the active Super Admin <strong>({currentUser?.name})</strong> can authorize ownership transitions.</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-xs">
          {/* Left Handover Wizard Form */}
          <div className="lg:col-span-5 space-y-4">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Execute Handover Protocol</h4>
            
            {success ? (
              <div className="p-5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded text-center space-y-3">
                <Check className="w-10 h-10 text-emerald-600 mx-auto" />
                <h5 className="font-bold text-brand-blue-950">Master-key Transferred Successfully!</h5>
                <p className="text-[11px] leading-relaxed text-slate-600">
                  Ownership has been passed. You have been demoted to a regular Admin. The selected profile now holds Super Admin status.
                </p>
              </div>
            ) : (
              <form onSubmit={handleTransfer} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Select Incoming Super Admin</label>
                  <select 
                    value={selectedEmail} 
                    onChange={(e) => setSelectedEmail(e.target.value)}
                    className="w-full p-2.5 border border-slate-200 rounded bg-white"
                  >
                    <option value="">-- Choose verified administrator --</option>
                    {adminUsers
                      .filter(u => u.email !== currentUser?.email)
                      .map(u => (
                        <option key={u.id} value={u.email}>{u.name} ({u.role} - {u.email})</option>
                      ))
                    }
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Transfer Audit Notes / Memorandums</label>
                  <textarea 
                    rows={2} 
                    value={notes} 
                    onChange={(e) => setNotes(e.target.value)} 
                    placeholder="Provide handover details as per executive committee decree..." 
                    className="w-full p-2.5 border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-red-500"
                  />
                </div>

                <div className="p-3 bg-red-50/50 border border-red-100 rounded text-[11px] text-red-800 space-y-1.5">
                  <p className="font-bold flex items-center gap-1">
                    <Shield className="w-3.5 h-3.5" />
                    <span>WARNING: THIS IS IRREVERSIBLE</span>
                  </p>
                  <p className="font-light leading-normal">
                    This will grant the selected administrator absolute command. Your clearance level will immediately be demoted to <strong>Admin</strong>.
                  </p>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Confirm with Verification Phrase</label>
                  <input 
                    required 
                    type="text" 
                    value={confirmText} 
                    onChange={(e) => setConfirmText(e.target.value)} 
                    placeholder="Type TRANSFER OWNERSHIP in capitals" 
                    className="w-full p-2.5 border border-slate-200 rounded text-xs focus:outline-none focus:ring-1 focus:ring-red-500"
                  />
                </div>

                {error && <p className="text-[10px] text-red-600 font-bold">{error}</p>}

                <button type="submit" className="w-full py-2.5 bg-red-600 text-white font-bold rounded hover:bg-red-700 cursor-pointer flex items-center justify-center gap-1.5">
                  <ArrowRightLeft className="w-3.5 h-3.5" />
                  <span>Execute Global Transfer</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Permanent Audit Trails */}
          <div className="lg:col-span-7 space-y-4">
            <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">Permanent Ownership Handover History</h4>
            
            <div className="space-y-3 max-h-[350px] overflow-y-auto pr-1">
              {logs.map((log) => (
                <div key={log.id} className="p-3 border border-slate-100 rounded bg-slate-50/30 space-y-1.5 relative">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-brand-blue-950">Audit log: {log.id}</span>
                    <span className="text-[9px] bg-slate-200 text-slate-700 px-1.5 py-0.2 rounded font-mono font-bold">DECREE</span>
                  </div>
                  <p className="text-[11px] text-slate-600 font-light leading-relaxed">{log.notes}</p>
                  <div className="grid grid-cols-2 gap-4 text-[10px] text-slate-400 font-light">
                    <div>
                      <span>From:</span> <strong className="text-slate-500 block truncate">{log.fromEmail}</strong>
                    </div>
                    <div>
                      <span>To:</span> <strong className="text-slate-500 block truncate">{log.toEmail}</strong>
                    </div>
                  </div>
                  <span className="block text-[9px] text-slate-400 font-mono text-right border-t border-slate-100 pt-1 mt-1">HANDOVER COMPLETE: {log.date}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
