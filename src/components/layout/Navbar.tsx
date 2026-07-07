"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

import { siteConfig } from "@/config/site";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menu when route changes (link click)
  const closeMenu = () => setMobileOpen(false);

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/97 backdrop-blur-xl shadow-md border-b border-gray-100"
            : "bg-white/90 backdrop-blur-lg border-b border-gray-100/50"
        }`}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5, ease: [0.25, 1, 0.5, 1] }}
      >
        <div className="max-w-[1200px] mx-auto px-6 h-[68px] flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <span className="text-2xl group-hover:scale-110 transition-transform duration-200">🥝</span>
            <span className="text-[1.0625rem] font-semibold text-gray-800 group-hover:text-kiwi-600 transition-colors">
              Kiwi <strong className="text-kiwi-600">Pharmacy</strong>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1">
            {siteConfig.mainNav.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-gray-600 px-3.5 py-2 rounded-lg hover:text-kiwi-600 hover:bg-kiwi-50 transition-all duration-150"
              >
                {link.title}
              </Link>
            ))}
            <Link
              href="/contact"
              className="ml-2 text-sm font-bold text-white bg-gradient-to-br from-kiwi-500 to-kiwi-400 px-4 py-2 rounded-lg shadow-kiwi hover:from-kiwi-600 hover:to-kiwi-500 hover:-translate-y-0.5 transition-all duration-150"
            >
              Book a Consult
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
            onClick={() => setMobileOpen((p) => !p)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 z-40 md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-black/20 backdrop-blur-sm"
              onClick={closeMenu}
            />
            {/* Panel */}
            <motion.div
              className="absolute top-[68px] left-0 right-0 bg-white/98 backdrop-blur-xl border-t border-gray-100 shadow-xl px-6 py-4 flex flex-col gap-1"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.25, 1, 0.5, 1] as const }}
            >
              {siteConfig.mainNav.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ x: -16, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    onClick={closeMenu}
                    className="block text-base font-medium text-gray-700 px-4 py-3 rounded-xl hover:bg-kiwi-50 hover:text-kiwi-600 transition-colors"
                  >
                    {link.title}
                  </Link>
                </motion.div>
              ))}
              <Link
                href="/contact"
                onClick={closeMenu}
                className="mt-2 text-center text-sm font-bold text-white bg-gradient-to-br from-kiwi-500 to-kiwi-400 px-4 py-3 rounded-xl shadow-kiwi"
              >
                Book a Consult
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
