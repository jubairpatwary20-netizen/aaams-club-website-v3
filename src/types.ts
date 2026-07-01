/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type Role = "Super Admin" | "Admin" | "Editor";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: Role;
  avatar?: string;
  joinedDate: string;
}

export interface TransferLog {
  id: string;
  fromEmail: string;
  toEmail: string;
  date: string;
  notes: string;
}

export interface ClubSettings {
  clubName: string;
  institution: string;
  established: string;
  mottoBangla: string;
  mottoEnglish: string;
  logoUrl: string;
  email: string;
  phone: string;
  address: string;
  facebookUrl: string;
  youtubeUrl: string;
  twitterUrl: string;
  linkedinUrl: string;
  googleMapEmbedUrl: string;
}

export interface Announcement {
  id: string;
  title: string;
  description: string;
  author: string;
  date: string;
  category: "General Notice" | "Event Announcement" | "Competition Notice" | "Meeting Notice" | "Membership Notice" | "Executive Notice" | "Emergency Notice";
  imageUrl?: string;
  pdfUrl?: string;
  externalUrl?: string;
  isFeatured?: boolean;
}

export interface ClubEvent {
  id: string;
  title: string;
  type: "Workshop" | "Olympiad" | "Science Fair" | "Research Program" | "Competition" | "Seminar" | "Other";
  date: string;
  time?: string;
  location: string;
  description: string;
  speakerOrOrganizer?: string;
  imageUrl?: string;
  status: "Upcoming" | "Completed" | "Ongoing";
}

export interface Publication {
  id: string;
  title: string;
  type: "Article" | "Journal" | "Newsletter" | "Research Paper";
  authors: string;
  date: string;
  abstract: string;
  pdfUrl?: string;
  externalUrl?: string;
  downloadCount: number;
}

export interface Project {
  id: string;
  title: string;
  innovators: string;
  date: string;
  description: string;
  category: "Mathematics" | "Physics" | "Chemistry" | "Biology" | "Computer Science" | "Robotics" | "Environmental";
  imageUrl?: string;
  videoUrl?: string;
  githubUrl?: string;
  isFeatured?: boolean;
}

export interface ExecutiveMember {
  id: string;
  name: string;
  position: "President" | "Vice President" | "General Secretary" | "Treasurer" | "Director" | "Convener" | "Assistant Convener";
  department: string;
  photoUrl: string;
  shortBio: string;
  email?: string;
  phone?: string;
  academicYear: string;
  order: number;
}

export interface FounderProfile {
  id: string;
  name: string;
  photoUrl: string;
  designation: string;
  message: string;
  quote: string;
  contribution: string;
  order: number;
}

export interface AdvisorMember {
  id: string;
  name: string;
  position: "Principal" | "Vice Principal" | "Assistant Head Teacher" | "Mathematics Teacher" | "Science Teacher" | "Adviser";
  photoUrl: string;
  department?: string;
  message?: string;
  order: number;
}

export interface AwardItem {
  id: string;
  title: string;
  category: "Best Member Award" | "Best Project Award" | "Best Innovator Award" | "Leadership Award" | "Olympiad Winner" | "Special Mention";
  recipientName: string;
  date: string;
  description: string;
  imageUrl?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Event" | "Competition" | "Workshop" | "Lab Activity" | "Exhibition";
  imageUrl: string;
  date: string;
  caption?: string;
}

export interface ConstitutionArticle {
  id: string;
  chapter: string;
  articleNumber: string;
  title: string;
  content: string;
}

export interface ClubHistorySection {
  id: string;
  title: string;
  content: string;
  year?: string;
}

export interface HomeStat {
  id: string;
  label: string;
  value: string;
  iconName: string;
}
