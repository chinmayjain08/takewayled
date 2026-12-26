'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X, ShieldCheck, Download, Lock, Globe, Cpu } from 'lucide-react';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [productsDropdownOpen, setProductsDropdownOpen] = useState(false);
  const pathname = usePathname();

  const categories = [
    { name: 'Solar Street Lights', slug: 'Solar Street Lights', desc: '12W - 120W All-in-One, AERO & King Series' },
    { name: 'Indoor Commercial Lighting', slug: 'Indoor Commercial Lighting', desc: 'Magnetic Tracks, Hanging Linears, Panels & COB Downlights' },
    { name: 'Architectural & Facade', slug: 'Architectural & Facade', desc: 'Wall Washers, DMX512, Burial Lights & Column Projectors' },
    { name: 'Commercial Floodlights', slug: 'Commercial Floodlights', desc: '50W - 600W Stadium Tower Projectors & Motion Sensor Floods' },
    { name: 'Industrial High Bays', slug: 'Industrial High Bays', desc: '50W - 200W Compact UFO & Traditional Warehouse Luminaires' },
    { name: 'Smart Solar Spaces', slug: 'Smart Solar Spaces', desc: 'Solar Benches, Garden Lounges, Bus Shelters & EV Stations' },
    { name: 'Defence & Camp Solutions', slug: 'Defence & Camp Solutions', desc: 'Army Sentry Checkposts, Conversion Kits & Hybrid DG Mobile Power' },
    { name: 'Solar CCTV Surveillance', slug: 'Solar CCTV Lights', desc: '4G HD PTZ Cameras, Single & Multi-Lens Lights' },
    { name: 'Solar Inverters & ESS', slug: 'Solar Inverters & ESS', desc: '200W - 1200W Portable Pure Sine Wave LiFePO4' },
    { name: 'Garden, Post & Landscape', slug: 'Solar Post & Landscape', desc: '360° UFO Post, Vintage Bollards & Spike Lights' },
  ];

  const isActive = (path: string) => pathname === path;

  const navLinkClass = (active: boolean, activeVariant: 'cyan' | 'amber' = 'cyan') => {
    const activeColors =
      activeVariant === 'amber'
        ? 'text-amber-700 dark:text-amber-400 bg-amber-500/10'
        : 'text-cyan-700 dark:text-cyan-400 bg-cyan-500/10';
    const hoverColors =
      activeVariant === 'amber'
        ? 'hover:text-amber-600 dark:hover:text-amber-400'
        : 'hover:text-cyan-700 dark:hover:text-cyan-400';

    return `inline-flex items-center whitespace-nowrap shrink-0 px-2.5 xl:px-3 py-2 rounded-lg text-[13px] xl:text-sm font-medium transition-colors ${
      active
        ? activeColors
        : `text-slate-700 dark:text-zinc-300 ${hoverColors} hover:bg-slate-200/60 dark:hover:bg-zinc-800/50`
    }`;
  };

  return (
    <header className="sticky top-0 z-50 glass-nav transition-all duration-300">
      {/* Top Industrial Banner */}
      <div className="bg-slate-100/95 dark:bg-industrial-950/90 border-b border-slate-200 dark:border-zinc-800/60 py-1.5 px-3 sm:px-4 text-[11px] sm:text-xs font-mono tracking-wide text-slate-600 dark:text-zinc-400">
        <div className="max-w-7xl mx-auto flex justify-between items-center gap-3">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <span className="flex items-center text-cyan-700 dark:text-cyan-400 whitespace-nowrap truncate">
              <span className="inline-block w-2 h-2 rounded-full bg-cyan-500 dark:bg-cyan-400 animate-ping mr-1.5 shrink-0" />
              <span className="hidden md:inline">DIRECT MANUFACTURER • JAIPUR, INDIA</span>
              <span className="md:hidden font-bold">TAKEWAY JAIPUR</span>
            </span>
            <span className="hidden xl:inline-block text-slate-300 dark:text-zinc-600">|</span>
            <span className="hidden xl:inline-block text-slate-700 dark:text-zinc-300 whitespace-nowrap">
              GST: 08AAQFA5328K1Z2
            </span>
            <span className="text-slate-300 dark:text-zinc-600 hidden sm:inline-block">|</span>
            <span className="inline-flex items-center text-amber-600 dark:text-amber-400 font-semibold whitespace-nowrap shrink-0">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 mr-1 shrink-0" />
              <span className="sm:hidden">IP65 &amp; IP66</span>
              <span className="hidden sm:inline xl:hidden">IP65 &amp; IP66 • ISO 9001:2015</span>
              <span className="hidden xl:inline">IP65 &amp; IP66 CERTIFIED • ISO 9001:2015 • CE • RoHS</span>
            </span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 text-slate-600 dark:text-zinc-400 shrink-0">
            <a
              href="https://wa.me/919799700898"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center text-emerald-600 dark:text-emerald-400 hover:text-emerald-500 dark:hover:text-emerald-300 font-bold whitespace-nowrap"
            >
              +91 97997 00898
            </a>
            <span className="hidden sm:inline-block text-slate-300 dark:text-zinc-700">|</span>
            <Link
              href="/admin"
              className="flex items-center text-slate-600 dark:text-zinc-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors whitespace-nowrap"
            >
              <Lock className="w-3 h-3 mr-1 shrink-0" />
              <span className="hidden sm:inline">Admin Portal</span>
              <span className="sm:hidden">Admin</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 xl:gap-3 group shrink-0">
            <div className="relative w-10 h-10 xl:w-11 xl:h-11 shrink-0 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <Image
                src="/logo/logo-emblem.png"
                alt="TakewayLED Logo"
                width={48}
                height={48}
                className="w-full h-full object-contain drop-shadow-[0_2px_8px_rgba(245,158,11,0.28)]"
                priority
              />
            </div>
            <div className="leading-none">
              <div className="text-xl xl:text-2xl font-black tracking-tight text-slate-900 dark:text-white flex items-center font-mono whitespace-nowrap">
                TAKEWAY<span className="text-cyan-600 dark:text-cyan-400 font-extrabold ml-1">LED</span>
              </div>
              <p className="hidden min-[360px]:block text-[8.5px] xl:text-[9px] tracking-[0.06em] text-slate-500 dark:text-zinc-400 uppercase font-mono mt-1 whitespace-nowrap">
                Light The Way • Power The Future
              </p>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 min-w-0">
            <Link href="/" className={navLinkClass(isActive('/'))}>
              Home
            </Link>

            {/* Products Dropdown */}
            <div
              className="relative shrink-0"
              onMouseEnter={() => setProductsDropdownOpen(true)}
              onMouseLeave={() => setProductsDropdownOpen(false)}
            >
              <Link
                href="/products"
                aria-expanded={productsDropdownOpen}
                className={navLinkClass(pathname.startsWith('/products'))}
              >
                <span>Products</span>
                <ChevronDown
                  className={`w-4 h-4 ml-1 opacity-75 transition-transform duration-200 ${
                    productsDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </Link>

              {productsDropdownOpen && (
                <div className="absolute top-full left-0 w-80 pt-2 z-50">
                  <div className="glass-panel-cyan rounded-xl p-3 shadow-2xl border border-slate-200 dark:border-zinc-700/80 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl max-h-[calc(100vh-7rem)] overflow-y-auto overscroll-contain">
                    <div className="text-xs font-mono uppercase text-slate-500 dark:text-zinc-400 px-3 py-1 mb-1 font-semibold tracking-wider">
                      Product Categories
                    </div>
                    {categories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/products?category=${encodeURIComponent(cat.slug)}`}
                        onClick={() => setProductsDropdownOpen(false)}
                        className="block px-3 py-2.5 rounded-lg hover:bg-slate-100 dark:hover:bg-zinc-800/80 transition-colors group"
                      >
                        <div className="text-sm font-medium text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                          {cat.name}
                        </div>
                        <div className="text-xs text-slate-500 dark:text-zinc-400 font-normal">
                          {cat.desc}
                        </div>
                      </Link>
                    ))}
                    <div className="border-t border-slate-200 dark:border-zinc-800 mt-2 pt-2">
                      <Link
                        href="/products"
                        onClick={() => setProductsDropdownOpen(false)}
                        className="block text-center text-xs font-mono text-cyan-600 dark:text-cyan-400 hover:underline py-1"
                      >
                        Browse All Products →
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link href="/catalogs" className={navLinkClass(isActive('/catalogs'))}>
              <Download className="w-3.5 h-3.5 xl:w-4 xl:h-4 mr-1.5 opacity-80 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>Catalogs</span>
            </Link>

            <Link href="/consulting" className={navLinkClass(isActive('/consulting'))}>
              <Cpu className="w-3.5 h-3.5 xl:w-4 xl:h-4 mr-1.5 opacity-80 text-cyan-600 dark:text-cyan-400 shrink-0" />
              <span>Consulting</span>
            </Link>

            <Link href="/procurement" className={navLinkClass(isActive('/procurement'), 'amber')}>
              <Globe className="w-3.5 h-3.5 xl:w-4 xl:h-4 mr-1.5 opacity-80 text-amber-600 dark:text-amber-400 shrink-0" />
              <span>
                <span className="hidden xl:inline">Global </span>Procurement
              </span>
            </Link>

            <Link href="/contact" className={navLinkClass(isActive('/contact'))}>
              <span>
                Contact<span className="hidden xl:inline"> Us</span>
              </span>
            </Link>
          </nav>

          {/* Right Action Buttons (Desktop) */}
          <div className="hidden lg:flex items-center gap-2 xl:gap-2.5 shrink-0">
            <span className="xl:hidden">
              <ThemeToggle compact />
            </span>
            <span className="hidden xl:inline-flex">
              <ThemeToggle />
            </span>
            <Link
              href="/contact#quote"
              className="inline-flex items-center whitespace-nowrap shrink-0 px-3.5 xl:px-4 py-2 xl:py-2.5 rounded-lg text-xs xl:text-sm text-white dark:text-zinc-950 bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-400 dark:hover:bg-cyan-300 shadow-cyan-glow transition-all duration-300 font-mono font-semibold"
            >
              <span className="hidden xl:inline">Ask for Quotation</span>
              <span className="xl:hidden">Get Quote</span>
            </Link>
          </div>

          {/* Mobile & Tablet controls */}
          <div className="flex lg:hidden items-center gap-2 shrink-0">
            <ThemeToggle compact />
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-zinc-800 focus:outline-none transition-colors"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden glass-panel border-t border-slate-200 dark:border-zinc-800 px-4 pt-3 pb-8 space-y-2 bg-white/95 dark:bg-zinc-950/95 max-h-[calc(100vh-4.5rem)] overflow-y-auto overscroll-contain shadow-2xl">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
              isActive('/') ? 'text-cyan-700 dark:text-cyan-400 bg-cyan-500/10' : 'text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-zinc-800'
            }`}
          >
            Home
          </Link>
          <Link
            href="/products"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
              pathname.startsWith('/products') ? 'text-cyan-700 dark:text-cyan-400 bg-cyan-500/10' : 'text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-zinc-800'
            }`}
          >
            Products Catalog
          </Link>
          <div className="pl-4 space-y-1 pb-1">
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/products?category=${encodeURIComponent(c.slug)}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-1.5 text-sm text-slate-600 dark:text-zinc-400 hover:text-cyan-600 dark:hover:text-cyan-400"
              >
                • {c.name}
              </Link>
            ))}
          </div>
          <Link
            href="/catalogs"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
              isActive('/catalogs') ? 'bg-amber-500/10 text-amber-700 dark:text-amber-400' : 'text-amber-600 dark:text-amber-400 hover:bg-slate-100 dark:hover:bg-zinc-800'
            }`}
          >
            Download Catalogs (PDF)
          </Link>
          <Link
            href="/consulting"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
              isActive('/consulting') ? 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-400' : 'text-cyan-600 dark:text-cyan-400 hover:bg-slate-100 dark:hover:bg-zinc-800'
            }`}
          >
            Engineering Consulting
          </Link>
          <Link
            href="/procurement"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
              isActive('/procurement') ? 'bg-amber-500/10 text-amber-700 dark:text-amber-400' : 'text-amber-600 dark:text-amber-400 hover:bg-slate-100 dark:hover:bg-zinc-800'
            }`}
          >
            Global Procurement
          </Link>
          <Link
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
              isActive('/contact') ? 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-400' : 'text-slate-900 dark:text-white hover:bg-slate-100 dark:hover:bg-zinc-800'
            }`}
          >
            Contact Factory
          </Link>
          <Link
            href="/admin"
            onClick={() => setMobileMenuOpen(false)}
            className={`block px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
              pathname.startsWith('/admin') ? 'bg-cyan-500/10 text-cyan-700 dark:text-cyan-400' : 'text-slate-600 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-zinc-800'
            }`}
          >
            Admin Dashboard
          </Link>
          <div className="pt-2 pb-4">
            <Link
              href="/contact#quote"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center py-3 px-4 rounded-lg bg-cyan-600 dark:bg-cyan-400 text-white dark:text-zinc-950 font-mono font-semibold hover:bg-cyan-500 dark:hover:bg-cyan-300 transition-colors"
            >
              Ask for Quotation
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
