/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useMemo } from "react";
import { 
  Image as ImageIcon, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Youtube, 
  Twitter, 
  Linkedin, 
  Send, 
  CheckCircle2, 
  X, 
  Calendar, 
  Sparkles,
  Info
} from "lucide-react";
import { GalleryItem, ClubSettings } from "../types";
import { motion, AnimatePresence } from "motion/react";

interface PageGalleryContactProps {
  mode: "gallery" | "contact";
  gallery: GalleryItem[];
  settings: ClubSettings;
}

export default function PageGalleryContact({
  mode,
  gallery,
  settings
}: PageGalleryContactProps) {
  // Gallery states
  const [selectedTag, setSelectedTag] = useState("All");
  const [lightboxItem, setLightboxItem] = useState<GalleryItem | null>(null);

  // Contact form states
  const [formName, setFormName] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formSubject, setFormSubject] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const [formSuccess, setFormSuccess] = useState(false);

  // Filter gallery items
  const filteredGallery = useMemo(() => {
    if (selectedTag === "All") return gallery;
    return gallery.filter(item => item.category === selectedTag);
  }, [gallery, selectedTag]);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName.trim() || !formEmail.trim() || !formMessage.trim()) return;
    setFormSuccess(true);
    setTimeout(() => {
      setFormSuccess(false);
      setFormName("");
      setFormEmail("");
      setFormSubject("");
      setFormMessage("");
    }, 4500);
  };

  return (
    <div className="space-y-12 pb-16 text-left animate-in fade-in duration-200">
      
      {/* HEADER HERO PLATE */}
      <div className="bg-brand-blue-950 text-white py-12 px-4 sm:px-6 lg:px-8 border-b border-slate-800 math-grid">
        <div className="max-w-7xl mx-auto space-y-3">
          <span className="text-[10px] font-extrabold text-brand-green-500 uppercase tracking-widest bg-slate-900 border border-slate-800 px-2.5 py-0.5 rounded">
            {mode === "gallery" ? "Visual Chronicle" : "Connect With EC"}
          </span>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-none text-white font-display">
            {mode === "gallery" ? "Club Photo Gallery & Albums" : "Contact Club Administration"}
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 max-w-2xl font-light">
            {mode === "gallery" ? "Explore photographs of annual science carnivals, robotics exhibition hubs, and daily labs." : 
             "Have inquiries about admissions, sponsorships, or newsletters? Reach out directly to the active officers."}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ======================================= */}
        {/* 1. GALLERY VIEW */}
        {/* ======================================= */}
        {mode === "gallery" && (
          <div className="space-y-8">
            {/* Filter buttons */}
            <div className="flex flex-wrap gap-1.5 p-1.5 bg-white border border-slate-150 rounded w-fit">
              {["All", "Event", "Competition", "Workshop", "Lab Activity", "Exhibition"].map((tag) => (
                <button
                  key={tag}
                  id={`gallery-filter-${tag.replace(/\s+/g, '-').toLowerCase()}`}
                  onClick={() => setSelectedTag(tag)}
                  className={`px-3 py-1.5 rounded text-xs font-bold transition-all cursor-pointer ${
                    selectedTag === tag 
                      ? "bg-brand-blue-950 text-white shadow-xs" 
                      : "text-slate-600 hover:bg-slate-50 hover:text-brand-blue-950"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Gallery Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredGallery.map((item) => (
                <div 
                  key={item.id} 
                  id={`gallery-card-${item.id}`}
                  onClick={() => setLightboxItem(item)}
                  className="group bg-white border border-slate-150 rounded overflow-hidden shadow-xs hover:border-slate-255 hover:shadow-sm transition-all cursor-pointer"
                >
                  <div className="h-56 overflow-hidden relative bg-slate-50">
                    <img 
                      src={item.imageUrl} 
                      alt={item.title} 
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-brand-blue-950/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <span className="px-3 py-1.5 bg-white text-slate-800 text-[10px] font-bold rounded uppercase tracking-wider shadow-xs">
                        Expand Shot
                      </span>
                    </div>
                  </div>
                  <div className="p-4 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] font-extrabold bg-blue-50 text-brand-blue-800 border border-blue-100 px-2 py-0.5 rounded uppercase">
                        {item.category}
                      </span>
                      <span className="text-[10px] text-slate-400 font-medium">{item.date}</span>
                    </div>
                    <h3 className="text-xs sm:text-sm font-extrabold text-slate-800 leading-tight group-hover:text-brand-green-600 transition-colors">
                      {item.title}
                    </h3>
                  </div>
                </div>
              ))}
            </div>

            {/* LIGHTBOX MODAL */}
            <AnimatePresence>
              {lightboxItem && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
                  <motion.div 
                    id="lightbox-backdrop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onClick={() => setLightboxItem(null)}
                    className="absolute inset-0 bg-brand-blue-950/80 backdrop-filter blur-sm"
                  ></motion.div>

                  <motion.div 
                    id="lightbox-content"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    className="bg-white w-full max-w-4xl rounded border border-slate-200 shadow-2xl overflow-hidden relative z-10 flex flex-col md:flex-row max-h-[85vh]"
                  >
                    {/* Image panel */}
                    <div className="flex-1 bg-slate-950 flex items-center justify-center max-h-[50vh] md:max-h-full">
                      <img 
                        src={lightboxItem.imageUrl} 
                        alt="" 
                        className="max-w-full max-h-[50vh] md:max-h-[80vh] object-contain" 
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    {/* Caption panel */}
                    <div className="p-6 md:w-80 bg-white flex flex-col justify-between shrink-0">
                      <div className="space-y-4">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-extrabold bg-brand-green-50/50 text-brand-green-600 border border-brand-green-100 px-2.5 py-0.5 rounded uppercase">
                            {lightboxItem.category}
                          </span>
                          <button 
                            id="close-lightbox"
                            onClick={() => setLightboxItem(null)}
                            className="p-1 rounded bg-slate-50 text-slate-400 hover:bg-slate-100 cursor-pointer"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>

                        <div className="space-y-2">
                          <h3 className="text-sm sm:text-base font-black text-slate-900 leading-tight">
                            {lightboxItem.title}
                          </h3>
                          <div className="flex items-center gap-1 text-[11px] text-slate-400">
                            <Calendar className="w-3.5 h-3.5" />
                            <span>Captured on {lightboxItem.date}</span>
                          </div>
                        </div>

                        {lightboxItem.caption && (
                          <p className="text-xs text-slate-500 leading-relaxed font-light whitespace-pre-line">
                            {lightboxItem.caption}
                          </p>
                        )}
                      </div>

                      <div className="pt-6 mt-6 border-t border-slate-50 text-[10px] text-slate-400 font-bold uppercase tracking-wider flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-brand-green-500" />
                        <span>Al-Amin Academy Media Board</span>
                      </div>
                    </div>
                  </motion.div>
                </div>
              )}
            </AnimatePresence>
          </div>
        )}

        {/* ======================================= */}
        {/* 2. CONTACT & SUPPORT FORM */}
        {/* ======================================= */}
        {mode === "contact" && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Column A: Contact Details & Socials (5 cols) */}
            <div className="lg:col-span-5 space-y-8">
              <div className="bg-brand-blue-950 text-white rounded p-6 sm:p-8 space-y-6 relative overflow-hidden border border-slate-800">
                <div className="absolute right-0 bottom-0 w-32 h-32 bg-brand-green-500/5 rounded-full blur-2xl"></div>
                
                <h3 className="text-white text-xs font-bold tracking-wider uppercase pb-2 border-b border-slate-800">
                  Campus Headquarters
                </h3>

                <ul className="space-y-5 text-xs sm:text-sm text-slate-300 font-light">
                  <li className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-brand-green-500 shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{settings.address}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-brand-green-500 shrink-0" />
                    <span>{settings.phone}</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Mail className="w-5 h-5 text-brand-green-500 shrink-0" />
                    <span className="break-all">{settings.email}</span>
                  </li>
                </ul>

                {/* Social Connect buttons inside card */}
                <div className="space-y-2 border-t border-slate-800 pt-6">
                  <p className="text-[10px] font-extrabold uppercase text-slate-400 tracking-wider">Follow Public Feeds:</p>
                  <div className="flex items-center gap-2">
                    <a href={settings.facebookUrl} target="_blank" rel="noopener" className="p-2 bg-slate-900 hover:bg-brand-green-500 hover:text-slate-950 rounded text-slate-300 transition-colors"><Facebook className="w-4 h-4" /></a>
                    <a href={settings.youtubeUrl} target="_blank" rel="noopener" className="p-2 bg-slate-900 hover:bg-brand-green-500 hover:text-slate-950 rounded text-slate-300 transition-colors"><Youtube className="w-4 h-4" /></a>
                    <a href={settings.twitterUrl} target="_blank" rel="noopener" className="p-2 bg-slate-900 hover:bg-brand-green-500 hover:text-slate-950 rounded text-slate-300 transition-colors"><Twitter className="w-4 h-4" /></a>
                    <a href={settings.linkedinUrl} target="_blank" rel="noopener" className="p-2 bg-slate-900 hover:bg-brand-green-500 hover:text-slate-950 rounded text-slate-300 transition-colors"><Linkedin className="w-4 h-4" /></a>
                  </div>
                </div>
              </div>

              {/* Responsive Google Maps Iframe */}
              <div className="rounded border border-slate-150 overflow-hidden h-64 shadow-inner">
                <iframe
                  id="campus-location-map"
                  src={settings.googleMapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Al-Amin Academy Campus Map Location"
                ></iframe>
              </div>
            </div>

            {/* Column B: Dynamic Email form (7 cols) */}
            <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded border border-slate-150 shadow-xs relative">
              {formSuccess ? (
                /* Success screen */
                <div className="text-center py-12 space-y-4 animate-in fade-in duration-150">
                  <div className="w-12 h-12 bg-emerald-50 rounded-full flex items-center justify-center text-brand-green-600 mx-auto border border-emerald-100">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-black text-brand-blue-950">Message Submitted successfully!</h3>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed font-light">
                    Thank you <strong>{formName}</strong>, your query regarding <strong>{formSubject || "Club Activities"}</strong> has been routed to General Secretary Sajidul Islam. Our committee will follow up with you.
                  </p>
                  <p className="text-[10px] text-slate-400">Response reference: #AAAMSC-{Date.now().toString().slice(-6)}</p>
                </div>
              ) : (
                /* Interactive Form fields */
                <div className="space-y-6">
                  <div>
                    <h3 className="text-base sm:text-lg font-black text-brand-blue-950 tracking-tight">Direct Messaging Terminal</h3>
                    <p className="text-xs text-slate-500 font-light">Submit requests, reports, or general suggestions to the science board.</p>
                  </div>

                  <form onSubmit={handleContactSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">Your Name</label>
                        <input
                          type="text"
                          id="contact-name"
                          required
                          value={formName}
                          onChange={(e) => setFormName(e.target.value)}
                          placeholder="e.g. Abdullah Al Noman"
                          className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-brand-green-500 bg-white"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">Email Address</label>
                        <input
                          type="email"
                          id="contact-email"
                          required
                          value={formEmail}
                          onChange={(e) => setFormEmail(e.target.value)}
                          placeholder="e.g. noman@gmail.com"
                          className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-brand-green-500 bg-white"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">Subject of Query</label>
                      <input
                        type="text"
                        id="contact-subject"
                        required
                        value={formSubject}
                        onChange={(e) => setFormSubject(e.target.value)}
                        placeholder="e.g. Science Fair sponsorship / Membership Inquiry"
                        className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-brand-green-500 bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-[10px] font-extrabold text-slate-400 uppercase tracking-wider mb-1">Your Message</label>
                      <textarea
                        id="contact-message"
                        required
                        value={formMessage}
                        onChange={(e) => setFormMessage(e.target.value)}
                        placeholder="State your details..."
                        rows={4}
                        className="w-full text-xs sm:text-sm p-2.5 border border-slate-200 rounded focus:outline-none focus:ring-1 focus:ring-brand-green-500 bg-white"
                      />
                    </div>

                    <button
                      type="submit"
                      id="contact-submit-btn"
                      className="w-full flex items-center justify-center gap-1.5 px-4 py-2.5 bg-brand-blue-950 text-white rounded text-xs sm:text-sm font-bold hover:bg-slate-900 transition-colors cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5 text-brand-green-500" />
                      <span>Dispatch Message</span>
                    </button>
                  </form>
                </div>
              )}
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
