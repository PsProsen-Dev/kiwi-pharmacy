import React, { useState, useEffect } from 'react';
import { useNavigation, Link } from './Navigation';
import { Menu, X, Pill, MapPin, Phone, Mail, Sparkles, Heart } from 'lucide-react';
import { siteConfig } from '../config/site';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const { path, navigate } = useNavigation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Close mobile menu on path changes
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [path]);

  // Lock scroll when mobile menu is active
  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  return (
    <div id="app-shell" className="min-h-screen bg-[#FAF9F6] text-slate-900 flex flex-col font-sans selection:bg-teal-100 selection:text-teal-900">
      
      {/* Top micro-announcement bar */}
      <div id="top-banner" className="bg-teal-950 text-white py-2 text-xs font-sans border-b border-teal-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-1">
          <div className="flex items-center gap-1.5 font-medium">
            <span className="h-1.5 w-1.5 rounded-full bg-lime-300 animate-ping"></span>
            <span>Serving Saktigarh, Siliguri, West Bengal since inception</span>
          </div>
          <div className="flex items-center gap-4 text-teal-200">
            <span className="hidden md:inline">🕒 Timings: Mon-Sat, 9:00 AM - 8:00 PM</span>
            <span className="font-semibold text-lime-300">📞 Call: +91 98765 43210</span>
          </div>
        </div>
      </div>

      {/* Sticky Header */}
      <header
        id="sticky-header"
        className="sticky top-0 z-50 bg-[#FAF9F6]/90 backdrop-blur-md border-b border-slate-200 transition-all duration-300"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 sm:h-20 items-center justify-between gap-4">
            
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group focus:outline-hidden">
              <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center shrink-0">
                <div className="w-4 h-4 bg-lime-300 rounded-full"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-lg sm:text-xl font-sans font-bold tracking-tight text-teal-950 uppercase group-hover:text-teal-800 transition-colors">
                  {siteConfig.name}
                </span>
                <span className="text-[9px] font-mono tracking-widest text-teal-600 uppercase font-semibold">
                  Saktigarh · Siliguri
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav id="desktop-nav" className="hidden lg:flex items-center gap-4 text-sm font-medium uppercase tracking-widest">
              {siteConfig.navLinks.map((link) => {
                const isActive = path === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    id={`nav-link-${link.label.toLowerCase().replace(' ', '-')}`}
                    className={`px-3 py-1.5 text-xs transition-all ${
                      isActive
                        ? 'text-teal-900 border-b-2 border-teal-800 font-semibold'
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/50 rounded-sm'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* Right CTAs Desktop */}
            <div className="hidden lg:flex items-center gap-3">
              <Link
                to="/skin-lab"
                className="text-[11px] font-bold uppercase tracking-wider text-teal-800 bg-teal-50 border border-teal-200 py-2 px-4 rounded-full hover:bg-teal-100 transition-all flex items-center gap-1.5"
              >
                <Sparkles className="h-3.5 w-3.5 text-teal-600" />
                Skin Assistant
              </Link>
              <Link
                to="/contact"
                className="text-[11px] font-bold uppercase tracking-wider text-teal-800 border border-teal-850 px-4 py-2 rounded-full hover:bg-teal-50 transition-all"
              >
                Contact
              </Link>
            </div>

            {/* Mobile Menu Toggle Button */}
            <div className="flex items-center lg:hidden">
              <button
                id="mobile-menu-toggle"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-lg border border-gray-100"
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>

          </div>
        </div>
      </header>

      {/* Mobile Navigation Menu Drawer */}
      {mobileMenuOpen && (
        <div id="mobile-drawer" className="fixed inset-0 z-40 bg-[#FAF9F6] flex flex-col lg:hidden animate-fadeIn">
          {/* Header duplicating logo & exit */}
          <div className="flex h-16 items-center justify-between px-4 border-b border-slate-200">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-7 h-7 bg-emerald-500 rounded-full flex items-center justify-center shrink-0">
                <div className="w-3.5 h-3.5 bg-lime-300 rounded-full"></div>
              </div>
              <div className="flex flex-col">
                <span className="text-base font-sans font-bold tracking-tight text-teal-950 uppercase">
                  {siteConfig.name}
                </span>
                <span className="text-[8px] font-mono tracking-widest text-teal-600 uppercase font-semibold">
                  Saktigarh
                </span>
              </div>
            </Link>
            <button
              id="mobile-drawer-close"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900 rounded-lg border border-slate-200"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Links list */}
          <nav id="mobile-nav-list" className="flex-1 py-6 px-4 space-y-2 overflow-y-auto">
            {siteConfig.navLinks.map((link) => {
              const isActive = path === link.path;
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  id={`mobile-nav-link-${link.label.toLowerCase().replace(' ', '-')}`}
                  className={`block py-3 px-4 rounded-lg text-base transition-all ${
                    isActive
                      ? 'bg-teal-50 text-teal-900 font-bold border-l-4 border-teal-800 pl-6'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Bottom Actions for Mobile */}
          <div className="p-4 border-t border-slate-200 bg-[#FAF9F6] space-y-3">
            <Link
              to="/skin-lab"
              className="w-full text-center block text-xs font-bold uppercase tracking-wider text-teal-800 bg-white border border-teal-200 py-3 rounded-full shadow-2xs"
            >
              ✨ Skin Lab Assistant
            </Link>
            <Link
              to="/contact"
              className="w-full text-center block text-xs font-bold uppercase tracking-wider text-white bg-teal-900 py-3 rounded-full shadow-xs"
            >
              Visit Pharmacy (Saktigarh)
            </Link>
          </div>
        </div>
      )}

      {/* Main Page Canvas Wrapper */}
      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Footer */}
      <footer id="global-footer" className="bg-[#FAF9F6] text-slate-700 pt-16 pb-12 border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 mb-12">
            
            {/* Column 1: Brand Info */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center shrink-0">
                  <div className="w-4 h-4 bg-lime-300 rounded-full"></div>
                </div>
                <span className="text-lg font-sans font-bold tracking-tight text-teal-950 uppercase">
                  {siteConfig.name}
                </span>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mb-6 max-w-sm font-sans">
                A neighborhood chemist and skincare studio in Siliguri. Educating the community on healthy skin ecosystems with science, clarity, and consistency.
              </p>
              <div className="flex gap-3">
                {/* Social placeholders */}
                {['Instagram', 'YouTube', 'LinkedIn'].map((platform) => (
                  <span
                    key={platform}
                    className="text-[10px] bg-white hover:bg-slate-50 text-slate-600 font-mono py-1 px-3 rounded-full border border-slate-200 cursor-pointer transition-colors"
                  >
                    {platform}
                  </span>
                ))}
              </div>
            </div>

            {/* Column 2: Navigation Map Links */}
            <div className="md:col-span-3">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 font-mono">
                Explore Pages
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm">
                {siteConfig.navLinks.slice(1).map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="text-slate-600 hover:text-teal-900 transition-colors font-medium">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Column 3: Local Coordinates */}
            <div className="md:col-span-4">
              <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4 font-mono">
                Store Location
              </h4>
              <ul className="space-y-3.5 text-xs sm:text-sm">
                <li className="flex items-start gap-2 text-slate-600">
                  <MapPin className="h-4 w-4 text-teal-700 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">
                    {siteConfig.address.street},<br />
                    {siteConfig.address.city}, {siteConfig.address.state} - {siteConfig.address.pincode}<br />
                    <span className="text-xs text-slate-400 italic">({siteConfig.address.landmark})</span>
                  </span>
                </li>
                <li className="flex items-center gap-2 text-slate-600">
                  <Phone className="h-4 w-4 text-teal-700 shrink-0" />
                  <span className="font-mono text-xs font-semibold">{siteConfig.phone}</span>
                </li>
                <li className="flex items-center gap-2 text-slate-600">
                  <Mail className="h-4 w-4 text-teal-700 shrink-0" />
                  <span className="font-mono text-xs">{siteConfig.email}</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Bottom Copyright Block */}
          <div className="border-t border-slate-200 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[11px] text-slate-400 font-medium">
            <p id="footer-copyright">
              &copy; {new Date().getFullYear()} {siteConfig.name}. All rights reserved. Registered Chemist & Druggist, Saktigarh, Siliguri, India.
            </p>
            <p className="flex items-center gap-1 font-sans text-slate-500">
              Made with <Heart className="h-3.5 w-3.5 text-rose-500 fill-rose-500" /> for Siliguri Skincare & Health
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
