/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { 
  Menu, 
  X, 
  ChevronDown, 
  BookOpen, 
  FileText, 
  Users, 
  ShieldCheck, 
  Award, 
  Image as ImageIcon, 
  Mail, 
  Calendar, 
  FlaskConical, 
  FlameKindling,
  UserCheck,
  Building,
  Radio,
  FileSpreadsheet
} from "lucide-react";
import { ClubSettings } from "../types";
import OfficialLogo from "./OfficialLogo";

interface NavbarProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  settings: ClubSettings;
  currentUser: { name: string; role: string; email: string } | null;
  onLogout: () => void;
}

export default function Navbar({ 
  currentPage, 
  setCurrentPage, 
  settings, 
  currentUser, 
  onLogout 
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const handleNav = (page: string) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    setActiveDropdown(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navGroups = [
    {
      label: "About Club",
      id: "about-group",
      items: [
        { label: "Club Overview & History", id: "about", icon: Building },
        { label: "Constitution & Mandates", id: "constitution", icon: FileSpreadsheet }
      ]
    },
    {
      label: "Academics & Research",
      id: "academic-group",
      items: [
        { label: "Research Publications", id: "publications", icon: BookOpen },
        { label: "Projects & Innovation", id: "projects", icon: FlaskConical }
      ]
    },
    {
      label: "News & Events",
      id: "news-group",
      items: [
        { label: "Official Announcements", id: "announcements", icon: Radio },
        { label: "Activities & Workshops", id: "activities", icon: Calendar }
      ]
    },
    {
      label: "People & Board",
      id: "people-group",
      items: [
        { label: "Executive Committee", id: "executives", icon: Users },
        { label: "Founders' Council", id: "founders", icon: FlameKindling },
        { label: "Advisory Board", id: "advisors", icon: UserCheck }
      ]
    },
    {
      label: "Media & Laurels",
      id: "media-group",
      items: [
        { label: "Awards & Recognition", id: "awards", icon: Award },
        { label: "Photo Gallery", id: "gallery", icon: ImageIcon }
      ]
    }
  ];

  return (
    <header id="main-header" className="sticky top-0 z-50 w-full transition-all duration-200 shadow-sm border-b border-slate-150 bg-white">
      {/* Top Bar with School Name and Motto */}
      <div className="bg-slate-50 text-slate-600 border-b border-slate-150 text-[10px] sm:text-xs py-1.5 px-4 sm:px-6 md:px-8 flex flex-col md:flex-row justify-between items-center gap-2">
        <div className="flex items-center gap-2 font-medium tracking-wide text-slate-700">
          <span className="bg-slate-200 text-slate-800 px-1.5 py-0.5 rounded-sm text-[9px] font-bold uppercase tracking-wider">OFFICIAL</span>
          <span>{settings.institution}</span>
        </div>
        <div className="flex items-center gap-4 text-slate-500">
          <span className="italic font-light text-[10px] sm:text-[11px]">
            &quot;{settings.mottoBangla}&quot; &bull; &quot;{settings.mottoEnglish}&quot;
          </span>
          <span className="hidden sm:inline text-brand-green-600 font-semibold text-[11px]">
            ESTD: {settings.established}
          </span>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Brand */}
          <div 
            id="nav-logo-trigger"
            onClick={() => handleNav("home")} 
            className="flex items-center gap-2.5 cursor-pointer group"
          >
            <div className="transition-transform duration-200 group-hover:scale-105 shrink-0">
              <OfficialLogo size="md" customUrl={settings.logoUrl} />
            </div>
            <div>
              <h1 className="text-xs sm:text-sm font-extrabold text-brand-blue-950 tracking-tight leading-tight group-hover:text-brand-green-600 transition-colors">
                AL-AMIN ACADEMY
              </h1>
              <p className="text-[9px] sm:text-[10px] text-brand-green-600 font-bold tracking-wider uppercase">
                MATH & SCIENCE CLUB
              </p>
            </div>
          </div>

          {/* Desktop Nav Items */}
          <nav className="hidden lg:flex items-center space-x-1">
            <button 
              id="nav-home"
              onClick={() => handleNav("home")}
              className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors duration-200 ${
                currentPage === "home" 
                  ? "text-brand-green-600 bg-teal-50/50" 
                  : "text-slate-700 hover:text-brand-green-600 hover:bg-slate-50"
              }`}
            >
              Home
            </button>

            {/* Dropdown Groups */}
            {navGroups.map((group) => {
              const isGroupActive = group.items.some((item) => item.id === currentPage);
              return (
                <div 
                  key={group.id} 
                  className="relative"
                  onMouseEnter={() => setActiveDropdown(group.id)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <button 
                    id={`nav-group-trigger-${group.id}`}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded text-xs font-semibold transition-colors duration-200 ${
                      isGroupActive 
                        ? "text-brand-green-600 bg-teal-50/30" 
                        : "text-slate-700 hover:text-brand-green-600 hover:bg-slate-50"
                    }`}
                  >
                    <span>{group.label}</span>
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${activeDropdown === group.id ? "rotate-180" : ""}`} />
                  </button>

                  {/* Dropdown Content */}
                  {activeDropdown === group.id && (
                    <div className="absolute top-full left-0 w-60 bg-white rounded shadow-md border border-slate-150 py-1.5 mt-1 z-50 animate-in fade-in slide-in-from-top-1 duration-100">
                      {group.items.map((item) => {
                        const IconComponent = item.icon;
                        return (
                          <button
                            key={item.id}
                            id={`nav-item-${item.id}`}
                            onClick={() => handleNav(item.id)}
                            className={`w-full flex items-center gap-2.5 px-3.5 py-2 text-left text-[11px] sm:text-xs transition-colors duration-150 ${
                              currentPage === item.id 
                                ? "bg-brand-blue-950 text-white font-semibold" 
                                : "text-slate-700 hover:bg-slate-50 hover:text-brand-green-600"
                            }`}
                          >
                            <IconComponent className={`w-4 h-4 ${currentPage === item.id ? "text-brand-green-500" : "text-slate-400"}`} />
                            <span>{item.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            {/* Standalone Contact page */}
            <button 
              id="nav-contact"
              onClick={() => handleNav("contact")}
              className={`px-3 py-1.5 rounded text-xs font-semibold transition-colors duration-200 ${
                currentPage === "contact" 
                  ? "text-brand-green-600 bg-teal-50/50" 
                  : "text-slate-700 hover:text-brand-green-600 hover:bg-slate-50"
              }`}
            >
              Contact
            </button>

            {/* Admin Action Section */}
            <div className="h-4 w-[1px] bg-slate-200 mx-2"></div>

            {currentUser ? (
              <div className="flex items-center gap-2">
                <button
                  id="nav-admin"
                  onClick={() => handleNav("admin")}
                  className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded text-[11px] font-bold transition-all ${
                    currentPage === "admin" 
                      ? "bg-brand-green-600 text-white shadow-sm" 
                      : "bg-brand-blue-950 text-brand-green-500 hover:bg-brand-blue-900"
                  }`}
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>{currentUser.role} Control</span>
                </button>
                <button 
                  id="nav-logout-btn"
                  onClick={onLogout}
                  className="text-[11px] text-red-600 hover:text-red-700 font-bold px-1.5 py-1 hover:bg-red-50 rounded transition-colors"
                >
                  Log out
                </button>
              </div>
            ) : (
              <button
                id="nav-admin-login-btn"
                onClick={() => handleNav("admin")}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded text-[11px] font-bold text-slate-600 hover:text-brand-green-600 hover:bg-slate-50 transition-all border border-slate-200"
              >
                <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
                <span>Admin Login</span>
              </button>
            )}
          </nav>

          {/* Mobile menu button */}
          <div className="flex items-center lg:hidden gap-2">
            {currentUser && (
              <span className="text-[10px] font-extrabold bg-brand-green-500/20 text-brand-green-600 px-2 py-1 rounded-full uppercase">
                {currentUser.role}
              </span>
            )}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-700 hover:text-brand-blue-600 hover:bg-slate-100 focus:outline-none transition-colors"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div id="mobile-menu" className="lg:hidden bg-slate-50 border-t border-slate-150 py-3 px-4 shadow-inner max-h-[85vh] overflow-y-auto">
          <div className="space-y-4">
            {/* Quick home */}
            <button
              id="mobile-nav-home"
              onClick={() => handleNav("home")}
              className={`w-full text-left px-3 py-2 rounded-lg text-sm font-semibold transition-colors ${
                currentPage === "home" ? "bg-brand-blue-900 text-white" : "text-slate-800 hover:bg-slate-100"
              }`}
            >
              Home
            </button>

            {/* Map groups */}
            {navGroups.map((group) => (
              <div key={group.id} className="space-y-1">
                <p className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider px-3 pt-1">
                  {group.label}
                </p>
                {group.items.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      id={`mobile-nav-item-${item.id}`}
                      onClick={() => handleNav(item.id)}
                      className={`w-full text-left flex items-center gap-3 px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
                        currentPage === item.id 
                          ? "bg-brand-blue-800 text-white" 
                          : "text-slate-700 hover:bg-slate-150"
                      }`}
                    >
                      <Icon className="w-4 h-4 text-slate-400" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            ))}

            {/* Mobile Contact */}
            <div className="space-y-1">
              <p className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider px-3 pt-1">
                Communication
              </p>
              <button
                id="mobile-nav-contact"
                onClick={() => handleNav("contact")}
                className={`w-full text-left flex items-center gap-3 px-4 py-2 rounded-lg text-xs font-medium transition-colors ${
                  currentPage === "contact" ? "bg-brand-blue-800 text-white" : "text-slate-700 hover:bg-slate-150"
                }`}
              >
                <Mail className="w-4 h-4 text-slate-400" />
                <span>Contact Details</span>
              </button>
            </div>

            {/* Mobile Admin */}
            <div className="border-t border-slate-200 pt-3 flex flex-col gap-2">
              {currentUser ? (
                <>
                  <button
                    id="mobile-nav-admin"
                    onClick={() => handleNav("admin")}
                    className={`w-full text-center flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-xs font-bold ${
                      currentPage === "admin" ? "bg-brand-green-600 text-white" : "bg-brand-blue-950 text-brand-green-500"
                    }`}
                  >
                    <ShieldCheck className="w-4 h-4" />
                    <span>{currentUser.role} Panel</span>
                  </button>
                  <button
                    id="mobile-logout-btn"
                    onClick={onLogout}
                    className="w-full text-center text-xs text-red-600 font-bold py-2 hover:bg-red-50 rounded-lg transition-colors border border-red-200"
                  >
                    Log out Account
                  </button>
                </>
              ) : (
                <button
                  id="mobile-nav-login"
                  onClick={() => handleNav("admin")}
                  className="w-full text-center flex items-center justify-center gap-2 py-2 px-4 rounded-lg text-xs font-bold bg-white text-slate-700 border border-slate-200 hover:bg-slate-50"
                >
                  <ShieldCheck className="w-4 h-4 text-slate-500" />
                  <span>Admin Portal Login</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
