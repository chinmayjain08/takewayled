import Link from 'next/link';
import Image from 'next/image';
import { Zap, ShieldCheck, Mail, Phone, MapPin, Award, CheckCircle2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-slate-100 dark:bg-industrial-950 border-t border-slate-200 dark:border-zinc-800 text-slate-600 dark:text-zinc-400 relative overflow-hidden transition-colors duration-200">
      {/* Subtle background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-cyan-500/5 blur-3xl pointer-events-none" />

      {/* Industrial Certifications Strip */}
      <div className="border-b border-slate-200 dark:border-zinc-800 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
          <div className="flex flex-col items-center">
            <Award className="w-6 h-6 text-cyan-600 dark:text-cyan-400 mb-2" />
            <span className="text-xs font-mono font-bold text-slate-900 dark:text-zinc-200">DLC 5.1 &amp; CE CERTIFIED</span>
            <span className="text-[11px] text-slate-500 dark:text-zinc-400">Compliant with North American &amp; EU Grid Codes</span>
          </div>
          <div className="flex flex-col items-center">
            <ShieldCheck className="w-6 h-6 text-amber-600 dark:text-amber-400 mb-2" />
            <span className="text-xs font-mono font-bold text-slate-900 dark:text-zinc-200">IP65 &amp; IP66 WEATHERPROOF</span>
            <span className="text-[11px] text-slate-500 dark:text-zinc-400">Hermetically sealed against extreme dust &amp; storms</span>
          </div>
          <div className="flex flex-col items-center">
            <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400 mb-2" />
            <span className="text-xs font-mono font-bold text-slate-900 dark:text-zinc-200">100,000 HRS L70 RATING</span>
            <span className="text-[11px] text-slate-500 dark:text-zinc-400">Grade-A Lumileds / Cree / Osram LED arrays</span>
          </div>
          <div className="flex flex-col items-center">
            <Zap className="w-6 h-6 text-cyan-600 dark:text-cyan-400 mb-2" />
            <span className="text-xs font-mono font-bold text-slate-900 dark:text-zinc-200">180 LM/W HIGH EFFICACY</span>
            <span className="text-[11px] text-slate-500 dark:text-zinc-400">Maximum rebate-eligible energy savings</span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Company Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-flex items-center space-x-3 group">
              <Image
                src="/logo/logo-full.png"
                alt="TakewayLED — Light The Way, Power The Future"
                width={220}
                height={160}
                className="w-48 h-auto object-contain drop-shadow-[0_2px_10px_rgba(245,158,11,0.2)]"
              />
            </Link>
            <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed max-w-sm">
              TakewayLED (Aasma Enterprises) is an ISO 9001:2015 certified manufacturer of high-performance commercial LED floodlights, UFO high bays, smart dolphin street lights, and integrated all-in-one solar luminaires based in Jaipur, India.
            </p>
            <div className="pt-2 flex flex-col space-y-2 text-xs font-mono text-slate-600 dark:text-zinc-400">
              <div className="flex items-start space-x-2">
                <MapPin className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                <span>Office A-203, 2nd Floor, Chordia&apos;s Kosmos, Block A, Plot E-05, Dr. Rajendra Prasad Nagar E, Gopalpura Bypass Road, Jaipur - 302020, Rajasthan</span>
              </div>
              <div className="flex items-center space-x-2">
                <Mail className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                <a href="mailto:contact@takewayled.com" className="hover:text-cyan-600 dark:hover:text-cyan-300">contact@takewayled.com</a>
              </div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                <Phone className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <a href="tel:+919799700898" className="hover:text-emerald-600 dark:hover:text-emerald-300 font-bold">+91 97997 00898</a>
                <span className="text-slate-400 dark:text-zinc-600">•</span>
                <a
                  href="https://wa.me/919799700898"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-emerald-700 dark:text-emerald-400 hover:underline font-semibold"
                >
                  WhatsApp Chat
                </a>
              </div>
              <div className="text-[11px] text-slate-500 dark:text-zinc-500 font-mono pt-1">
                GSTIN: <span className="text-slate-800 dark:text-zinc-300 font-semibold">08AAQFA5328K1Z2</span> • Trusted Since 2009
              </div>
            </div>
          </div>

          {/* Product Lines */}
          <div>
            <h4 className="text-xs font-mono font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 border-l-2 border-cyan-500 dark:border-cyan-400 pl-2">
              Catalog Range
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/products?category=Solar%20Street%20Lights" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
                  Solar Street Lights
                </Link>
              </li>
              <li>
                <Link href="/products?category=Solar%20CCTV%20Lights" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
                  Solar CCTV Lights
                </Link>
              </li>
              <li>
                <Link href="/products?category=Solar%20Inverters%20%26%20ESS" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
                  Solar Inverters &amp; ESS
                </Link>
              </li>
              <li>
                <Link href="/products?category=Solar%20Post%20%26%20Landscape" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
                  Garden &amp; Landscape
                </Link>
              </li>
              <li>
                <Link href="/products?category=Solar%20High%20Bays" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
                  Solar High Bays &amp; Floods
                </Link>
              </li>
            </ul>
          </div>

          {/* Engineering & Resources */}
          <div>
            <h4 className="text-xs font-mono font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 border-l-2 border-amber-500 dark:border-amber-400 pl-2">
              Technical Resources
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/catalogs" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
                  Engineering PDF Catalogs
                </Link>
              </li>
              <li>
                <Link href="/consulting" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
                  Engineering Consulting
                </Link>
              </li>
              <li>
                <Link href="/procurement" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
                  International Procurement
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-amber-600 dark:hover:text-amber-400 transition-colors">
                  Ask for Quotation
                </Link>
              </li>
              <li>
                <Link href="/admin" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">
                  Admin System Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Direct B2B Assurance */}
          <div>
            <h4 className="text-xs font-mono font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 border-l-2 border-emerald-500 dark:border-emerald-400 pl-2">
              Factory Commitment
            </h4>
            <div className="space-y-3 text-xs text-slate-600 dark:text-zinc-400">
              <p>
                All luminaires undergo rigorous 72-hour high-temperature burn-in tests and helium-leak waterproofing verification before packaging.
              </p>
              <div className="p-3 rounded-lg bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-[11px] font-mono text-slate-700 dark:text-zinc-300 shadow-sm dark:shadow-none">
                <span className="text-emerald-600 dark:text-emerald-400 font-bold">3-YEAR REPLACEMENT</span>: Zero hassle driver and module swaps covered under factory terms.
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-200 dark:border-zinc-800 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500 dark:text-zinc-400 font-mono">
          <p className="text-center sm:text-left">© {new Date().getFullYear()} TakewayLED (Aasma Enterprises). All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            <Link href="/catalogs" className="hover:text-cyan-600 dark:hover:text-cyan-400">Catalogs</Link>
            <Link href="/products" className="hover:text-cyan-600 dark:hover:text-cyan-400">Products</Link>
            <Link href="/consulting" className="hover:text-cyan-600 dark:hover:text-cyan-400">Consulting</Link>
            <Link href="/procurement" className="hover:text-amber-600 dark:hover:text-amber-400">Procurement</Link>
            <Link href="/contact" className="hover:text-cyan-600 dark:hover:text-cyan-400">Contact</Link>
            <Link href="/admin" className="hover:text-cyan-600 dark:hover:text-cyan-400">Admin</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
