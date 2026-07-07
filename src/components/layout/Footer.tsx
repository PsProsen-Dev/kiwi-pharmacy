import Link from "next/link";
import { siteConfig } from "@/config/site";

const serviceLinks = [
  { href: "/services", label: "Pharmacy Services" },
  { href: "/services#skincare", label: "Skincare & Wellness" },
  { href: "/skin-lab", label: "Skin Lab Content" },
  { href: "/community", label: "Community" },
];

const companyLinks = [
  { href: "/about", label: "Our Story" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact Us" },
];

const addresses = [
  {
    name: "Kiwi Pharmacy",
    address: siteConfig.address,
    phone: siteConfig.phone,
    email: siteConfig.email,
  },
];

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white/75 pt-16 pb-8">
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1.5fr] gap-10 pb-12 mb-8 border-b border-white/8">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2 text-[1.0625rem] font-semibold text-white mb-3">
              <span>🥝</span> Kiwi <strong className="text-kiwi-400">Pharmacy</strong>
            </Link>
            <p className="text-sm text-white/50 leading-relaxed mb-1">
              Dermatologist-backed pharmacy &amp; skincare. Built for Siliguri.
            </p>
            <p className="text-xs text-white/35 mb-5">
              A <strong className="text-teal-400">NanoDesk AI</strong> initiative.
            </p>
            <div className="flex flex-col gap-2">
              {[
                { icon: "📸", label: "Instagram", href: "#" },
                { icon: "▶️", label: "YouTube", href: "#" },
                { icon: "💼", label: "LinkedIn", href: "#" },
              ].map((s) => (
                <Link
                  key={s.label}
                  href={s.href}
                  className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-kiwi-400 transition-colors"
                >
                  <span>{s.icon}</span> {s.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-white/35 mb-4">Services</h4>
            <ul className="flex flex-col gap-2.5">
              {serviceLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-white/60 hover:text-kiwi-300 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-white/35 mb-4">Company</h4>
            <ul className="flex flex-col gap-2.5">
              {companyLinks.map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-white/60 hover:text-kiwi-300 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Find Us */}
          <div>
            <h4 className="text-xs font-bold tracking-widest uppercase text-white/35 mb-4">Find Us</h4>
            <div className="flex flex-col gap-4">
              {addresses.map((a) => (
                <div key={a.name}>
                  <p className="text-[0.8125rem] font-semibold text-white/80 mb-0.5">{a.name}</p>
                  <p className="text-xs text-white/40 leading-relaxed whitespace-pre-line">{a.address}</p>
                  {a.phone && (
                    <Link href={`tel:${a.phone}`} className="text-xs text-kiwi-400 mt-1 block">
                      📞 {a.phone}
                    </Link>
                  )}
                  {a.email && (
                    <Link href={`mailto:${a.email}`} className="text-xs text-kiwi-400 mt-1 block">
                      ✉ {a.email}
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col items-center gap-2 text-center">
          <p className="text-xs text-white/30">
            © 2025 Kiwi Pharmacy. All rights reserved. | kiwipharmacy.in
          </p>
          <p className="text-xs text-white/20 max-w-[60ch]">
            ⚠️ This is a demo website concept created for Kiwi Pharmacy&apos;s digital brand exploration.
            Not a live commercial website. Content and features subject to change.
          </p>
        </div>
      </div>
    </footer>
  );
}
