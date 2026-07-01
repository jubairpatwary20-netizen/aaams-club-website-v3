/// <reference types="vite/client" />
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createClient } from "@supabase/supabase-js";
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
  TransferLog
} from "../types";

import { 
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
} from "../initialData";

// Get credentials
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || "";
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || "";

export const isLiveSupabase = Boolean(supabaseUrl && supabaseAnonKey && supabaseUrl !== "YOUR_SUPABASE_URL");

// Initialize Supabase client
export const supabase = isLiveSupabase 
  ? createClient(supabaseUrl, supabaseAnonKey) 
  : null;

// ==========================================
// IN-MEMORY FALLBACK DATABASE STATE
// ==========================================
// When Supabase is not configured, we keep state in an in-memory database
// so the visitor and admin panels work dynamically and natively.
// No standard localStorage syncing of CMS parameters.
let memSettings: ClubSettings = { ...initialSettings };
let memAnnouncements: Announcement[] = [ ...initialAnnouncements ];
let memEvents: ClubEvent[] = [ ...initialEvents ];
let memPublications: Publication[] = [ ...initialPublications ];
let memProjects: Project[] = [ ...initialProjects ];
let memExecutives: ExecutiveMember[] = [ ...initialExecutives ];
let memFounders: FounderProfile[] = [ ...initialFounders ];
let memAdvisors: AdvisorMember[] = [ ...initialAdvisors ];
let memAwards: AwardItem[] = [ ...initialAwards ];
let memGallery: GalleryItem[] = [ ...initialGallery ];
let memConstitution: ConstitutionArticle[] = [ ...initialConstitution ];
let memAdminUsers: AdminUser[] = [ ...initialAdminUsers ];
let memTransferLogs: TransferLog[] = [ ...initialTransferLogs ];

// Membership applications
export interface MembershipRecord {
  id: string;
  name: string;
  email: string;
  phone: string;
  category: "General Member" | "Active Member" | "Executive Member" | "Permanent Member";
  status: "Pending" | "Approved" | "Declined";
  institution_id: string;
  department: string;
  joined_date: string;
  bio?: string;
}

let memMemberships: MembershipRecord[] = [
  {
    id: "mem-1",
    name: "Sabbir Ahmed",
    email: "sabbir@gmail.com",
    phone: "+880 1812-345678",
    category: "General Member",
    status: "Approved",
    institution_id: "AA-2026-104",
    department: "Science (Class 10)",
    joined_date: "2026-02-15"
  },
  {
    id: "mem-2",
    name: "Farhana Afrin",
    email: "farhana.afrin@gmail.com",
    phone: "+880 1912-987654",
    category: "Active Member",
    status: "Pending",
    institution_id: "AA-2026-089",
    department: "Math Core (Class 11)",
    joined_date: "2026-06-25"
  }
];

// Financial Records
export interface FinancialRecord {
  id: string;
  title: string;
  type: "Income" | "Expense";
  category: "Membership Fees" | "Donations" | "Sponsorships" | "Event Income" | "Project Income" | "Operations" | "Events" | "Projects" | "Emergency" | "Other";
  amount: number;
  date: string;
  recorded_by: string;
  audit_note?: string;
}

let memFinancials: FinancialRecord[] = [
  { id: "fin-1", title: "Annual Membership Fees Class 10", type: "Income", category: "Membership Fees", amount: 15000, date: "2026-06-15", recorded_by: "Taskin Ahmed", audit_note: "Collected from general registration drive" },
  { id: "fin-2", title: "Sponsorship from Chandpur Science Trust", type: "Income", category: "Sponsorships", amount: 45000, date: "2026-05-10", recorded_by: "Taskin Ahmed", audit_note: "Sponsored for 1st Carnival" },
  { id: "fin-3", title: "Donation from Founder Sheikh Md. Naim", type: "Income", category: "Donations", amount: 20000, date: "2026-02-18", recorded_by: "Taskin Ahmed", audit_note: "Donated for lab components" },
  { id: "fin-4", title: "Arduino Board purchase (10 units)", type: "Expense", category: "Projects", amount: 12000, date: "2026-03-05", recorded_by: "Taskin Ahmed", audit_note: "Robotics and Arduino Crash Course" },
  { id: "fin-5", title: "Science Carnival Banner & Poster Printing", type: "Expense", category: "Operations", amount: 8500, date: "2026-06-28", recorded_by: "Taskin Ahmed", audit_note: "Materials printing charge" }
];

// Logo History
export interface LogoHistoryRecord {
  id: string;
  url: string;
  name: string;
  is_active: boolean;
  created_at: string;
}

let memLogos: LogoHistoryRecord[] = [
  { id: "logo-default", url: "", name: "Default Scalable Vector Logo", is_active: true, created_at: "2025-08-31" }
];

// ==========================================
// ASYNCHRONOUS CMS ADAPTER INTERFACES
// ==========================================

// --- 1. WEBSITE SETTINGS ---
export async function getSettings(): Promise<ClubSettings> {
  if (supabase) {
    const { data, error } = await supabase
      .from("website_settings")
      .select("value")
      .eq("key", "club_settings")
      .single();
    if (!error && data) {
      return data.value as ClubSettings;
    }
  }
  return memSettings;
}

export async function updateSettings(settings: ClubSettings): Promise<ClubSettings> {
  if (supabase) {
    const { error } = await supabase
      .from("website_settings")
      .upsert({ key: "club_settings", value: settings, updated_at: new Date().toISOString() });
    if (!error) return settings;
  }
  memSettings = { ...settings };
  return memSettings;
}

// --- 2. ANNOUNCEMENTS ---
export async function getAnnouncements(): Promise<Announcement[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from("announcements")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) {
      return data.map(row => ({
        id: row.id,
        title: row.title,
        description: row.description,
        author: row.author,
        date: row.date,
        category: row.category as any,
        imageUrl: row.image_url,
        pdfUrl: row.pdf_url,
        externalUrl: row.external_url,
        isFeatured: row.is_featured,
        isPinned: row.is_pinned,
        scheduledAt: row.scheduled_at,
        isArchived: row.is_archived
      }));
    }
  }
  return memAnnouncements;
}

export async function createAnnouncement(ann: Omit<Announcement, "id">): Promise<Announcement> {
  const newId = `ann-${Math.random().toString(36).substr(2, 9)}`;
  const item: Announcement = { ...ann, id: newId };
  if (supabase) {
    const { error } = await supabase.from("announcements").insert([{
      id: newId,
      title: ann.title,
      description: ann.description,
      author: ann.author,
      date: ann.date,
      category: ann.category,
      image_url: ann.imageUrl,
      pdf_url: ann.pdfUrl,
      external_url: ann.externalUrl,
      is_featured: ann.isFeatured || false,
      is_pinned: (ann as any).isPinned || false,
      scheduled_at: (ann as any).scheduledAt || null,
      is_archived: (ann as any).isArchived || false
    }]);
    if (!error) return item;
  }
  memAnnouncements.unshift(item);
  return item;
}

export async function updateAnnouncement(ann: Announcement): Promise<Announcement> {
  if (supabase) {
    const { error } = await supabase.from("announcements").update({
      title: ann.title,
      description: ann.description,
      author: ann.author,
      date: ann.date,
      category: ann.category,
      image_url: ann.imageUrl,
      pdf_url: ann.pdfUrl,
      external_url: ann.externalUrl,
      is_featured: ann.isFeatured,
      is_pinned: (ann as any).isPinned || false,
      scheduled_at: (ann as any).scheduledAt || null,
      is_archived: (ann as any).isArchived || false
    }).eq("id", ann.id);
    if (!error) return ann;
  }
  memAnnouncements = memAnnouncements.map(item => item.id === ann.id ? ann : item);
  return ann;
}

export async function deleteAnnouncement(id: string): Promise<boolean> {
  if (supabase) {
    const { error } = await supabase.from("announcements").delete().eq("id", id);
    if (!error) return true;
  }
  memAnnouncements = memAnnouncements.filter(item => item.id !== id);
  return true;
}

// --- 3. EVENTS ---
export async function getEvents(): Promise<ClubEvent[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from("events")
      .select("*")
      .order("date", { ascending: false });
    if (!error && data) {
      return data.map(row => ({
        id: row.id,
        title: row.title,
        type: row.type as any,
        date: row.date,
        time: row.time,
        location: row.location,
        description: row.description,
        speakerOrOrganizer: row.speaker_or_organizer,
        imageUrl: row.image_url,
        status: row.status as any,
        reportUrl: row.report_url,
        registrationsCount: row.registrations_count
      }));
    }
  }
  return memEvents;
}

export async function createEvent(evt: Omit<ClubEvent, "id">): Promise<ClubEvent> {
  const newId = `evt-${Math.random().toString(36).substr(2, 9)}`;
  const item: ClubEvent = { ...evt, id: newId };
  if (supabase) {
    const { error } = await supabase.from("events").insert([{
      id: newId,
      title: evt.title,
      type: evt.type,
      date: evt.date,
      time: evt.time,
      location: evt.location,
      description: evt.description,
      speaker_or_organizer: evt.speakerOrOrganizer,
      image_url: evt.imageUrl,
      status: evt.status || "Upcoming",
      report_url: (evt as any).reportUrl || null,
      registrations_count: (evt as any).registrationsCount || 0
    }]);
    if (!error) return item;
  }
  memEvents.unshift(item);
  return item;
}

export async function updateEvent(evt: ClubEvent): Promise<ClubEvent> {
  if (supabase) {
    const { error } = await supabase.from("events").update({
      title: evt.title,
      type: evt.type,
      date: evt.date,
      time: evt.time,
      location: evt.location,
      description: evt.description,
      speaker_or_organizer: evt.speakerOrOrganizer,
      image_url: evt.imageUrl,
      status: evt.status,
      report_url: (evt as any).reportUrl || null,
      registrations_count: (evt as any).registrationsCount || 0
    }).eq("id", evt.id);
    if (!error) return evt;
  }
  memEvents = memEvents.map(item => item.id === evt.id ? evt : item);
  return evt;
}

export async function deleteEvent(id: string): Promise<boolean> {
  if (supabase) {
    const { error } = await supabase.from("events").delete().eq("id", id);
    if (!error) return true;
  }
  memEvents = memEvents.filter(item => item.id !== id);
  return true;
}

// --- 4. PUBLICATIONS ---
export async function getPublications(): Promise<Publication[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from("publications")
      .select("*")
      .order("date", { ascending: false });
    if (!error && data) {
      return data.map(row => ({
        id: row.id,
        title: row.title,
        type: row.type as any,
        authors: row.authors,
        date: row.date,
        abstract: row.abstract,
        pdfUrl: row.pdf_url,
        externalUrl: row.external_url,
        downloadCount: row.download_count
      }));
    }
  }
  return memPublications;
}

export async function createPublication(pub: Omit<Publication, "id">): Promise<Publication> {
  const newId = `pub-${Math.random().toString(36).substr(2, 9)}`;
  const item: Publication = { ...pub, id: newId };
  if (supabase) {
    const { error } = await supabase.from("publications").insert([{
      id: newId,
      title: pub.title,
      type: pub.type,
      authors: pub.authors,
      date: pub.date,
      abstract: pub.abstract,
      pdf_url: pub.pdfUrl,
      external_url: pub.externalUrl,
      download_count: pub.downloadCount || 0
    }]);
    if (!error) return item;
  }
  memPublications.unshift(item);
  return item;
}

export async function updatePublication(pub: Publication): Promise<Publication> {
  if (supabase) {
    const { error } = await supabase.from("publications").update({
      title: pub.title,
      type: pub.type,
      authors: pub.authors,
      date: pub.date,
      abstract: pub.abstract,
      pdf_url: pub.pdfUrl,
      external_url: pub.externalUrl,
      download_count: pub.downloadCount
    }).eq("id", pub.id);
    if (!error) return pub;
  }
  memPublications = memPublications.map(item => item.id === pub.id ? pub : item);
  return pub;
}

export async function deletePublication(id: string): Promise<boolean> {
  if (supabase) {
    const { error } = await supabase.from("publications").delete().eq("id", id);
    if (!error) return true;
  }
  memPublications = memPublications.filter(item => item.id !== id);
  return true;
}

// --- 5. PROJECTS ---
export async function getProjects(): Promise<Project[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("date", { ascending: false });
    if (!error && data) {
      return data.map(row => ({
        id: row.id,
        title: row.title,
        innovators: row.innovators,
        date: row.date,
        description: row.description,
        category: row.category as any,
        imageUrl: row.image_url,
        videoUrl: row.video_url,
        githubUrl: row.github_url,
        isFeatured: row.is_featured,
        progress: row.progress || 0,
        reportUrl: row.report_url
      }));
    }
  }
  return memProjects;
}

export async function createProject(prj: Omit<Project, "id">): Promise<Project> {
  const newId = `prj-${Math.random().toString(36).substr(2, 9)}`;
  const item: Project = { ...prj, id: newId };
  if (supabase) {
    const { error } = await supabase.from("projects").insert([{
      id: newId,
      title: prj.title,
      innovators: prj.innovators,
      date: prj.date,
      description: prj.description,
      category: prj.category,
      image_url: prj.imageUrl,
      video_url: prj.videoUrl,
      github_url: prj.githubUrl,
      is_featured: prj.isFeatured || false,
      progress: (prj as any).progress || 0,
      report_url: (prj as any).reportUrl || null
    }]);
    if (!error) return item;
  }
  memProjects.unshift(item);
  return item;
}

export async function updateProject(prj: Project): Promise<Project> {
  if (supabase) {
    const { error } = await supabase.from("projects").update({
      title: prj.title,
      innovators: prj.innovators,
      date: prj.date,
      description: prj.description,
      category: prj.category,
      image_url: prj.imageUrl,
      video_url: prj.videoUrl,
      github_url: prj.githubUrl,
      is_featured: prj.isFeatured,
      progress: (prj as any).progress || 0,
      report_url: (prj as any).reportUrl || null
    }).eq("id", prj.id);
    if (!error) return prj;
  }
  memProjects = memProjects.map(item => item.id === prj.id ? prj : item);
  return prj;
}

export async function deleteProject(id: string): Promise<boolean> {
  if (supabase) {
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (!error) return true;
  }
  memProjects = memProjects.filter(item => item.id !== id);
  return true;
}

// --- 6. EXECUTIVES (Supports Committee Squad Years) ---
export async function getExecutives(): Promise<ExecutiveMember[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from("executives")
      .select("*")
      .order("display_order", { ascending: true });
    if (!error && data) {
      return data.map(row => ({
        id: row.id,
        name: row.name,
        position: row.position as any,
        department: row.department,
        photoUrl: row.photo_url,
        shortBio: row.short_bio,
        email: row.email,
        phone: row.phone,
        academicYear: row.academic_year,
        order: row.display_order,
        committeeSquad: row.committee_squad || "2025-26 Squad-01"
      }));
    }
  }
  return memExecutives;
}

export async function createExecutive(exec: Omit<ExecutiveMember, "id">): Promise<ExecutiveMember> {
  const newId = `exec-${Math.random().toString(36).substr(2, 9)}`;
  const item: ExecutiveMember = { ...exec, id: newId };
  if (supabase) {
    const { error } = await supabase.from("executives").insert([{
      id: newId,
      name: exec.name,
      position: exec.position,
      department: exec.department,
      photo_url: exec.photoUrl,
      short_bio: exec.shortBio,
      email: exec.email,
      phone: exec.phone,
      academic_year: exec.academicYear,
      display_order: exec.order,
      committee_squad: (exec as any).committeeSquad || "2025-26 Squad-01"
    }]);
    if (!error) return item;
  }
  memExecutives.push(item);
  memExecutives.sort((a,b) => a.order - b.order);
  return item;
}

export async function updateExecutive(exec: ExecutiveMember): Promise<ExecutiveMember> {
  if (supabase) {
    const { error } = await supabase.from("executives").update({
      name: exec.name,
      position: exec.position,
      department: exec.department,
      photo_url: exec.photoUrl,
      short_bio: exec.shortBio,
      email: exec.email,
      phone: exec.phone,
      academic_year: exec.academicYear,
      display_order: exec.order,
      committee_squad: (exec as any).committeeSquad || "2025-26 Squad-01"
    }).eq("id", exec.id);
    if (!error) return exec;
  }
  memExecutives = memExecutives.map(item => item.id === exec.id ? exec : item);
  memExecutives.sort((a,b) => a.order - b.order);
  return exec;
}

export async function deleteExecutive(id: string): Promise<boolean> {
  if (supabase) {
    const { error } = await supabase.from("executives").delete().eq("id", id);
    if (!error) return true;
  }
  memExecutives = memExecutives.filter(item => item.id !== id);
  return true;
}

// --- 7. FOUNDERS ---
export async function getFounders(): Promise<FounderProfile[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from("founders")
      .select("*")
      .order("display_order", { ascending: true });
    if (!error && data) {
      return data.map(row => ({
        id: row.id,
        name: row.name,
        photoUrl: row.photo_url,
        designation: row.designation,
        message: row.message,
        quote: row.quote,
        contribution: row.contribution,
        order: row.display_order
      }));
    }
  }
  return memFounders;
}

export async function createFounder(fnd: Omit<FounderProfile, "id">): Promise<FounderProfile> {
  const newId = `fnd-${Math.random().toString(36).substr(2, 9)}`;
  const item: FounderProfile = { ...fnd, id: newId };
  if (supabase) {
    const { error } = await supabase.from("founders").insert([{
      id: newId,
      name: fnd.name,
      photo_url: fnd.photoUrl,
      designation: fnd.designation,
      message: fnd.message,
      quote: fnd.quote,
      contribution: fnd.contribution,
      display_order: fnd.order
    }]);
    if (!error) return item;
  }
  memFounders.push(item);
  memFounders.sort((a,b) => a.order - b.order);
  return item;
}

export async function updateFounder(fnd: FounderProfile): Promise<FounderProfile> {
  if (supabase) {
    const { error } = await supabase.from("founders").update({
      name: fnd.name,
      photo_url: fnd.photoUrl,
      designation: fnd.designation,
      message: fnd.message,
      quote: fnd.quote,
      contribution: fnd.contribution,
      display_order: fnd.order
    }).eq("id", fnd.id);
    if (!error) return fnd;
  }
  memFounders = memFounders.map(item => item.id === fnd.id ? fnd : item);
  return fnd;
}

export async function deleteFounder(id: string): Promise<boolean> {
  if (supabase) {
    const { error } = await supabase.from("founders").delete().eq("id", id);
    if (!error) return true;
  }
  memFounders = memFounders.filter(item => item.id !== id);
  return true;
}

// --- 8. ADVISORS ---
export async function getAdvisors(): Promise<AdvisorMember[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from("advisors")
      .select("*")
      .order("display_order", { ascending: true });
    if (!error && data) {
      return data.map(row => ({
        id: row.id,
        name: row.name,
        position: row.position as any,
        department: row.department,
        photoUrl: row.photo_url,
        message: row.message,
        order: row.display_order
      }));
    }
  }
  return memAdvisors;
}

export async function createAdvisor(adv: Omit<AdvisorMember, "id">): Promise<AdvisorMember> {
  const newId = `adv-${Math.random().toString(36).substr(2, 9)}`;
  const item: AdvisorMember = { ...adv, id: newId };
  if (supabase) {
    const { error } = await supabase.from("advisors").insert([{
      id: newId,
      name: adv.name,
      position: adv.position,
      department: adv.department,
      photo_url: adv.photoUrl,
      message: adv.message,
      display_order: adv.order
    }]);
    if (!error) return item;
  }
  memAdvisors.push(item);
  memAdvisors.sort((a,b) => a.order - b.order);
  return item;
}

export async function updateAdvisor(adv: AdvisorMember): Promise<AdvisorMember> {
  if (supabase) {
    const { error } = await supabase.from("advisors").update({
      name: adv.name,
      position: adv.position,
      department: adv.department,
      photo_url: adv.photoUrl,
      message: adv.message,
      display_order: adv.order
    }).eq("id", adv.id);
    if (!error) return adv;
  }
  memAdvisors = memAdvisors.map(item => item.id === adv.id ? adv : item);
  return adv;
}

export async function deleteAdvisor(id: string): Promise<boolean> {
  if (supabase) {
    const { error } = await supabase.from("advisors").delete().eq("id", id);
    if (!error) return true;
  }
  memAdvisors = memAdvisors.filter(item => item.id !== id);
  return true;
}

// --- 9. AWARDS ---
export async function getAwards(): Promise<AwardItem[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from("awards")
      .select("*")
      .order("date", { ascending: false });
    if (!error && data) {
      return data.map(row => ({
        id: row.id,
        title: row.title,
        category: row.category as any,
        recipientName: row.recipient_name,
        date: row.date,
        description: row.description,
        imageUrl: row.image_url
      }));
    }
  }
  return memAwards;
}

export async function createAward(awd: Omit<AwardItem, "id">): Promise<AwardItem> {
  const newId = `awd-${Math.random().toString(36).substr(2, 9)}`;
  const item: AwardItem = { ...awd, id: newId };
  if (supabase) {
    const { error } = await supabase.from("awards").insert([{
      id: newId,
      title: awd.title,
      category: awd.category,
      recipient_name: awd.recipientName,
      date: awd.date,
      description: awd.description,
      image_url: awd.imageUrl
    }]);
    if (!error) return item;
  }
  memAwards.unshift(item);
  return item;
}

export async function updateAward(awd: AwardItem): Promise<AwardItem> {
  if (supabase) {
    const { error } = await supabase.from("awards").update({
      title: awd.title,
      category: awd.category,
      recipient_name: awd.recipientName,
      date: awd.date,
      description: awd.description,
      image_url: awd.imageUrl
    }).eq("id", awd.id);
    if (!error) return awd;
  }
  memAwards = memAwards.map(item => item.id === awd.id ? awd : item);
  return awd;
}

export async function deleteAward(id: string): Promise<boolean> {
  if (supabase) {
    const { error } = await supabase.from("awards").delete().eq("id", id);
    if (!error) return true;
  }
  memAwards = memAwards.filter(item => item.id !== id);
  return true;
}

// --- 10. GALLERY ---
export async function getGallery(): Promise<GalleryItem[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from("gallery")
      .select("*")
      .order("date", { ascending: false });
    if (!error && data) {
      return data.map(row => ({
        id: row.id,
        title: row.title,
        category: row.category as any,
        imageUrl: row.image_url,
        date: row.date,
        caption: row.caption,
        albumName: row.album_name || "General"
      }));
    }
  }
  return memGallery;
}

export async function createGalleryItem(gal: Omit<GalleryItem, "id">): Promise<GalleryItem> {
  const newId = `gal-${Math.random().toString(36).substr(2, 9)}`;
  const item: GalleryItem = { ...gal, id: newId };
  if (supabase) {
    const { error } = await supabase.from("gallery").insert([{
      id: newId,
      title: gal.title,
      category: gal.category,
      image_url: gal.imageUrl,
      date: gal.date,
      caption: gal.caption,
      album_name: (gal as any).albumName || "General"
    }]);
    if (!error) return item;
  }
  memGallery.unshift(item);
  return item;
}

export async function updateGalleryItem(gal: GalleryItem): Promise<GalleryItem> {
  if (supabase) {
    const { error } = await supabase.from("gallery").update({
      title: gal.title,
      category: gal.category,
      image_url: gal.imageUrl,
      date: gal.date,
      caption: gal.caption,
      album_name: (gal as any).albumName || "General"
    }).eq("id", gal.id);
    if (!error) return gal;
  }
  memGallery = memGallery.map(item => item.id === gal.id ? gal : item);
  return gal;
}

export async function deleteGalleryItem(id: string): Promise<boolean> {
  if (supabase) {
    const { error } = await supabase.from("gallery").delete().eq("id", id);
    if (!error) return true;
  }
  memGallery = memGallery.filter(item => item.id !== id);
  return true;
}

// --- 11. CONSTITUTION ARTICLES ---
export async function getConstitution(): Promise<ConstitutionArticle[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from("constitution_articles")
      .select("*")
      .order("display_order", { ascending: true });
    if (!error && data) {
      return data.map(row => ({
        id: row.id,
        chapter: row.chapter,
        articleNumber: row.article_number,
        title: row.title,
        content: row.content
      }));
    }
  }
  return memConstitution;
}

export async function createConstitutionArticle(article: Omit<ConstitutionArticle, "id">): Promise<ConstitutionArticle> {
  const newId = `con-${Math.random().toString(36).substr(2, 9)}`;
  const item: ConstitutionArticle = { ...article, id: newId };
  if (supabase) {
    const { error } = await supabase.from("constitution_articles").insert([{
      id: newId,
      chapter: article.chapter,
      article_number: article.articleNumber,
      title: article.title,
      content: article.content,
      display_order: memConstitution.length + 1
    }]);
    if (!error) return item;
  }
  memConstitution.push(item);
  return item;
}

export async function updateConstitutionArticle(article: ConstitutionArticle): Promise<ConstitutionArticle> {
  if (supabase) {
    const { error } = await supabase.from("constitution_articles").update({
      chapter: article.chapter,
      article_number: article.articleNumber,
      title: article.title,
      content: article.content
    }).eq("id", article.id);
    if (!error) return article;
  }
  memConstitution = memConstitution.map(item => item.id === article.id ? article : item);
  return article;
}

export async function deleteConstitutionArticle(id: string): Promise<boolean> {
  if (supabase) {
    const { error } = await supabase.from("constitution_articles").delete().eq("id", id);
    if (!error) return true;
  }
  memConstitution = memConstitution.filter(item => item.id !== id);
  return true;
}

// --- 12. MEMBERSHIPS ---
export async function getMemberships(): Promise<MembershipRecord[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from("memberships")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) {
      return data.map(row => ({
        id: row.id,
        name: row.name,
        email: row.email,
        phone: row.phone,
        category: row.category as any,
        status: row.status as any,
        institution_id: row.institution_id,
        department: row.department,
        joined_date: row.joined_date,
        bio: row.bio
      }));
    }
  }
  return memMemberships;
}

export async function registerMembership(member: Omit<MembershipRecord, "id" | "status" | "joined_date"> & { bio?: string }): Promise<MembershipRecord> {
  const newId = `mem-${Math.random().toString(36).substr(2, 9)}`;
  const item: MembershipRecord = {
    ...member,
    id: newId,
    status: "Pending",
    joined_date: new Date().toISOString().split("T")[0]
  };
  if (supabase) {
    const { error } = await supabase.from("memberships").insert([{
      id: newId,
      name: member.name,
      email: member.email,
      phone: member.phone,
      category: member.category,
      status: "Pending",
      institution_id: member.institution_id,
      department: member.department,
      joined_date: item.joined_date,
      bio: member.bio || ""
    }]);
    if (!error) return item;
  }
  memMemberships.unshift(item);
  return item;
}

export async function updateMembershipStatus(id: string, status: "Approved" | "Declined"): Promise<boolean> {
  if (supabase) {
    const { error } = await supabase.from("memberships").update({ status }).eq("id", id);
    if (!error) return true;
  }
  memMemberships = memMemberships.map(item => item.id === id ? { ...item, status } : item);
  return true;
}

export async function deleteMembership(id: string): Promise<boolean> {
  if (supabase) {
    const { error } = await supabase.from("memberships").delete().eq("id", id);
    if (!error) return true;
  }
  memMemberships = memMemberships.filter(item => item.id !== id);
  return true;
}

// --- 13. ADMIN USERS ---
export async function getAdminUsers(): Promise<AdminUser[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from("admin_users")
      .select("*")
      .order("joined_date", { ascending: true });
    if (!error && data) {
      return data.map(row => ({
        id: row.id,
        name: row.name,
        email: row.email,
        role: row.role as any,
        avatar: row.avatar,
        joinedDate: row.joined_date
      }));
    }
  }
  return memAdminUsers;
}

export async function createAdminUser(user: Omit<AdminUser, "id">): Promise<AdminUser> {
  const newId = `adm-${Math.random().toString(36).substr(2, 9)}`;
  const item: AdminUser = { ...user, id: newId };
  if (supabase) {
    const { error } = await supabase.from("admin_users").insert([{
      id: newId,
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar || "",
      joined_date: user.joinedDate
    }]);
    if (!error) return item;
  }
  memAdminUsers.push(item);
  return item;
}

export async function updateAdminUser(user: AdminUser): Promise<AdminUser> {
  if (supabase) {
    const { error } = await supabase.from("admin_users").update({
      name: user.name,
      email: user.email,
      role: user.role,
      avatar: user.avatar
    }).eq("id", user.id);
    if (!error) return user;
  }
  memAdminUsers = memAdminUsers.map(item => item.id === user.id ? user : item);
  return user;
}

export async function deleteAdminUser(id: string): Promise<boolean> {
  if (supabase) {
    const { error } = await supabase.from("admin_users").delete().eq("id", id);
    if (!error) return true;
  }
  memAdminUsers = memAdminUsers.filter(item => item.id !== id);
  return true;
}

// --- 14. OWNERSHIP TRANSFERS ---
export async function getTransferLogs(): Promise<TransferLog[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from("ownership_transfer_logs")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) {
      return data.map(row => ({
        id: row.id,
        fromEmail: row.from_email,
        toEmail: row.to_email,
        date: row.date,
        notes: row.notes
      }));
    }
  }
  return memTransferLogs;
}

export async function logTransfer(log: Omit<TransferLog, "id">): Promise<TransferLog> {
  const newId = `log-${Math.random().toString(36).substr(2, 9)}`;
  const item: TransferLog = { ...log, id: newId };
  if (supabase) {
    const { error } = await supabase.from("ownership_transfer_logs").insert([{
      id: newId,
      from_email: log.fromEmail,
      to_email: log.toEmail,
      date: log.date,
      notes: log.notes
    }]);
    if (!error) return item;
  }
  memTransferLogs.unshift(item);
  return item;
}

// --- 15. FINANCIAL RECORDS ---
export async function getFinancialRecords(): Promise<FinancialRecord[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from("financial_records")
      .select("*")
      .order("date", { ascending: false });
    if (!error && data) {
      return data.map(row => ({
        id: row.id,
        title: row.title,
        type: row.type as any,
        category: row.category as any,
        amount: Number(row.amount),
        date: row.date,
        recorded_by: row.recorded_by,
        audit_note: row.audit_note
      }));
    }
  }
  return memFinancials;
}

export async function addFinancialRecord(rec: Omit<FinancialRecord, "id">): Promise<FinancialRecord> {
  const newId = `fin-${Math.random().toString(36).substr(2, 9)}`;
  const item: FinancialRecord = { ...rec, id: newId };
  if (supabase) {
    const { error } = await supabase.from("financial_records").insert([{
      id: newId,
      title: rec.title,
      type: rec.type,
      category: rec.category,
      amount: rec.amount,
      date: rec.date,
      recorded_by: rec.recorded_by,
      audit_note: rec.audit_note || ""
    }]);
    if (!error) return item;
  }
  memFinancials.unshift(item);
  return item;
}

export async function deleteFinancialRecord(id: string): Promise<boolean> {
  if (supabase) {
    const { error } = await supabase.from("financial_records").delete().eq("id", id);
    if (!error) return true;
  }
  memFinancials = memFinancials.filter(item => item.id !== id);
  return true;
}

// --- 16. LOGOS STORAGE & HISTORY ---
export async function getLogos(): Promise<LogoHistoryRecord[]> {
  if (supabase) {
    const { data, error } = await supabase
      .from("logos")
      .select("*")
      .order("created_at", { ascending: false });
    if (!error && data) {
      return data;
    }
  }
  return memLogos;
}

export async function addLogo(name: string, url: string): Promise<LogoHistoryRecord> {
  const newId = `logo-${Math.random().toString(36).substr(2, 9)}`;
  const item: LogoHistoryRecord = {
    id: newId,
    url,
    name,
    is_active: false,
    created_at: new Date().toISOString()
  };
  if (supabase) {
    const { error } = await supabase.from("logos").insert([{
      id: newId,
      name,
      url,
      is_active: false
    }]);
    if (!error) return item;
  }
  memLogos.unshift(item);
  return item;
}

export async function setActiveLogo(id: string): Promise<boolean> {
  if (supabase) {
    // Set all to inactive
    await supabase.from("logos").update({ is_active: false }).neq("id", id);
    // Set target to active
    const { error } = await supabase.from("logos").update({ is_active: true }).eq("id", id);
    if (!error) return true;
  }
  memLogos = memLogos.map(logo => ({
    ...logo,
    is_active: logo.id === id
  }));
  return true;
}

export async function deleteLogo(id: string): Promise<boolean> {
  if (supabase) {
    const { error } = await supabase.from("logos").delete().eq("id", id);
    if (!error) return true;
  }
  memLogos = memLogos.filter(logo => logo.id !== id);
  return true;
}

// --- 17. FILE STORAGE ---
export async function uploadFileToStorage(file: File, bucket: string = "digital-assets"): Promise<string> {
  if (supabase) {
    const fileExt = file.name.split(".").pop();
    const fileName = `${Math.random().toString(36).substr(2, 9)}-${Date.now()}.${fileExt}`;
    const filePath = `${fileName}`;
    const { data, error } = await supabase.storage.from(bucket).upload(filePath, file);
    if (!error && data) {
      const { data: urlData } = supabase.storage.from(bucket).getPublicUrl(filePath);
      return urlData.publicUrl;
    }
  }
  // Fallback: Use object URL or a high-quality placeimg placeholder
  return URL.createObjectURL(file);
}
