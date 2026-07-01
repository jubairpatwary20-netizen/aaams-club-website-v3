/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { 
  Building, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Youtube, 
  Twitter, 
  Linkedin, 
  ShieldCheck, 
  Cpu,
  GraduationCap
} from "lucide-react";
import { ClubSettings } from "../types";
import OfficialLogo from "./OfficialLogo";

interface FooterProps {
  setCurrentPage: (page: string) => void;
  settings: ClubSettings;
}

export default function Footer({ setCurrentPage, settings }: FooterProps) {
  const handleNav = (page: string) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer id="main-footer" className="bg-brand-blue-950 text-slate-400 pt-12 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 mb-12">
          
          {/* Column 1: Brand and Motto */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <OfficialLogo size="sm" customUrl={settings.logoUrl} />
              <div>
                <h3 className="text-white text-xs font-extrabold tracking-tight">
                  AAAM&S CLUB
                </h3>
                <p className="text-[9px] text-brand-green-500 font-bold tracking-wider">
                  AL-AMIN ACADEMY
                </p>
              </div>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed font-light">
              Fostering scientific temper, logical reasoning, and innovative engineering protocols among high-school and college students at Al-Amin Academy.
            </p>

            <div className="p-3.5 bg-brand-blue-900/60 border border-brand-blue-800 rounded-lg space-y-1">
              <p className="text-[11px] text-brand-green-400 font-semibold italic">
                &quot;{settings.mottoBangla}&quot;
              </p>
              <p className="text-[10px] text-slate-400 italic">
                &quot;{settings.mottoEnglish}&quot;
              </p>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div>
            <h3 className="text-white text-xs sm:text-sm font-bold tracking-wider uppercase mb-4 pb-2 border-b border-brand-blue-900">
              Navigation
            </h3>
            <div className="grid grid-cols-2 gap-x-2 gap-y-2 text-xs">
              <button 
                id="footer-nav-home"
                onClick={() => handleNav("home")} 
                className="text-left hover:text-brand-green-500 transition-colors"
              >
                &bull; Home
              </button>
              <button 
                id="footer-nav-about"
                onClick={() => handleNav("about")} 
                className="text-left hover:text-brand-green-500 transition-colors"
              >
                &bull; About Club
              </button>
              <button 
                id="footer-nav-constitution"
                onClick={() => handleNav("constitution")} 
                className="text-left hover:text-brand-green-500 transition-colors"
              >
                &bull; Constitution
              </button>
              <button 
                id="footer-nav-announcements"
                onClick={() => handleNav("announcements")} 
                className="text-left hover:text-brand-green-500 transition-colors"
              >
                &bull; Notices
              </button>
              <button 
                id="footer-nav-activities"
                onClick={() => handleNav("activities")} 
                className="text-left hover:text-brand-green-500 transition-colors"
              >
                &bull; Workshops
              </button>
              <button 
                id="footer-nav-publications"
                onClick={() => handleNav("publications")} 
                className="text-left hover:text-brand-green-500 transition-colors"
              >
                &bull; Journals
              </button>
              <button 
                id="footer-nav-projects"
                onClick={() => handleNav("projects")} 
                className="text-left hover:text-brand-green-500 transition-colors"
              >
                &bull; Innovation
              </button>
              <button 
                id="footer-nav-executives"
                onClick={() => handleNav("executives")} 
                className="text-left hover:text-brand-green-500 transition-colors"
              >
                &bull; Executive Co.
              </button>
              <button 
                id="footer-nav-founders"
                onClick={() => handleNav("founders")} 
                className="text-left hover:text-brand-green-500 transition-colors"
              >
                &bull; Founders
              </button>
              <button 
                id="footer-nav-gallery"
                onClick={() => handleNav("gallery")} 
                className="text-left hover:text-brand-green-500 transition-colors"
              >
                &bull; Gallery
              </button>
            </div>
          </div>

          {/* Column 3: Contact Channels */}
          <div>
            <h3 className="text-white text-xs sm:text-sm font-bold tracking-wider uppercase mb-4 pb-2 border-b border-brand-blue-900">
              Campus Office
            </h3>
            <ul className="space-y-3 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4.5 h-4.5 text-brand-green-500 shrink-0 mt-0.5" />
                <span>{settings.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4.5 h-4.5 text-brand-green-500 shrink-0" />
                <span>{settings.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4.5 h-4.5 text-brand-green-500 shrink-0" />
                <span className="break-all">{settings.email}</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Links & Social Connect */}
          <div className="space-y-4">
            <div>
              <h3 className="text-white text-xs sm:text-sm font-bold tracking-wider uppercase mb-4 pb-2 border-b border-brand-blue-900">
                Connect With Us
              </h3>
              <div className="flex items-center gap-3">
                <a 
                  id="social-fb"
                  href={settings.facebookUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-8 h-8 rounded bg-brand-blue-900 hover:bg-blue-600 flex items-center justify-center text-white transition-colors hover:scale-105"
                >
                  <Facebook className="w-4.5 h-4.5" />
                </a>
                <a 
                  id="social-yt"
                  href={settings.youtubeUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-8 h-8 rounded bg-brand-blue-900 hover:bg-red-600 flex items-center justify-center text-white transition-colors hover:scale-105"
                >
                  <Youtube className="w-4.5 h-4.5" />
                </a>
                <a 
                  id="social-twitter"
                  href={settings.twitterUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-8 h-8 rounded bg-brand-blue-900 hover:bg-sky-500 flex items-center justify-center text-white transition-colors hover:scale-105"
                >
                  <Twitter className="w-4.5 h-4.5" />
                </a>
                <a 
                  id="social-linkedin"
                  href={settings.linkedinUrl} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="w-8 h-8 rounded bg-brand-blue-900 hover:bg-blue-700 flex items-center justify-center text-white transition-colors hover:scale-105"
                >
                  <Linkedin className="w-4.5 h-4.5" />
                </a>
              </div>
            </div>

            <div className="pt-2">
              <button
                id="footer-admin-trigger"
                onClick={() => handleNav("admin")}
                className="w-full flex items-center justify-center gap-2 px-3 py-2 border border-slate-700 rounded-lg text-xs font-semibold text-slate-300 hover:text-white hover:bg-brand-blue-900 hover:border-slate-500 transition-all cursor-pointer"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-brand-green-500" />
                <span>Admin Content Control</span>
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-8 border-t border-brand-blue-900 text-center text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>
            &copy; {new Date().getFullYear()} {settings.clubName}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-1 text-[11px] text-slate-500 font-light">
            <GraduationCap className="w-3.5 h-3.5 text-brand-green-500" />
            <span>Official Portal of Al-Amin Academy School & College</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
