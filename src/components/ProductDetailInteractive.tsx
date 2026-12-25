'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Product, ProductVariant } from '@/types/product';
import {
  Zap,
  Droplets,
  Gauge,
  ShieldCheck,
  Download,
  MessageCircle,
  ArrowLeft,
  CheckCircle2,
  Cpu,
  Layers,
  Sparkles,
  Maximize2,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  X,
  FileText,
  Send,
  Image as ImageIcon
} from 'lucide-react';

interface ProductDetailInteractiveProps {
  product: Product;
  variants: ProductVariant[];
}

export default function ProductDetailInteractive({
  product,
  variants,
}: ProductDetailInteractiveProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);

  // Lightbox / Zoom Modal State
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [lightboxTab, setLightboxTab] = useState<'product' | 'catalog'>('product');
  const [zoomLevel, setZoomLevel] = useState(1);

  const hasVariants = variants && variants.length > 0;
  const currentVariant = hasVariants ? variants[selectedIdx] : null;

  // Active specs (falling back to product-level defaults)
  const activeModel = currentVariant?.model || 'STANDARD';
  const activeWattage = currentVariant?.wattage || product.wattage;
  const activeCapacity = currentVariant?.capacity || product.lumens;
  const activeImage = currentVariant?.image_url || product.image_url;

  // Only show battery and weatherproofing claims on products they apply to
  const isSolar = /solar/i.test(product.category) || !!currentVariant?.battery;
  const isWeatherproof = Number(product.ip_rating?.match(/IP(\d{2})/i)?.[1] || 0) >= 65;

  const quoteParams = new URLSearchParams({ product: product.name, category: product.category });
  if (currentVariant) quoteParams.set('model', `${currentVariant.model} (${currentVariant.wattage})`);
  const quoteUrl = `/contact?${quoteParams.toString()}#quote`;

  // Extract catalog page and high-res image across all 5 catalogues
  let catalogPageImg: string | null = null;
  let catalogPageNum: string | null = null;
  if (product.catalog_pdf_url) {
    if (product.catalog_pdf_url.includes('catalog=')) {
      const matchCat = product.catalog_pdf_url.match(/catalog=([^&]+)/);
      const matchPage = product.catalog_pdf_url.match(/page=([^&]+)/);
      const cat = matchCat ? matchCat[1] : 'solar';
      catalogPageNum = matchPage ? matchPage[1] : null;
      if (catalogPageNum) {
        catalogPageImg = cat === 'solar' ? `/catalog_pages/page_${catalogPageNum}.jpg` : `/catalog_pages/${cat}/page_${catalogPageNum}.jpg`;
      }
    } else if (product.catalog_pdf_url.includes('page=')) {
      catalogPageNum = product.catalog_pdf_url.split('page=')[1];
      catalogPageImg = catalogPageNum ? `/catalog_pages/page_${catalogPageNum}.jpg` : null;
    }
  }

  // Handle ESC key to close lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isLightboxOpen) {
        setIsLightboxOpen(false);
        setZoomLevel(1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isLightboxOpen]);

  const openLightbox = (tab: 'product' | 'catalog' = 'product') => {
    setLightboxTab(tab);
    setZoomLevel(1);
    setIsLightboxOpen(true);
  };

  const closeLightbox = () => {
    setIsLightboxOpen(false);
    setZoomLevel(1);
  };

  const handleZoomIn = () => setZoomLevel((prev) => Math.min(prev + 0.35, 3.5));
  const handleZoomOut = () => setZoomLevel((prev) => Math.max(prev - 0.35, 0.75));
  const handleZoomReset = () => setZoomLevel(1);

  const whatsappMessage = encodeURIComponent(
    `Hi TakewayLED Team, I need a formal quotation for "${product.name}"${
      currentVariant ? ` - Model: ${currentVariant.model} (${currentVariant.wattage}, ${currentVariant.capacity})` : ` (${product.wattage})`
    }. Ingress: ${product.ip_rating}. Please share B2B wholesale pricing, production lead time, and catalog datasheet.`
  );
  const whatsappUrl = `https://wa.me/919799700898?text=${whatsappMessage}`;

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Breadcrumb Navigation */}
      <div className="mb-6 flex items-center space-x-2 text-xs font-mono text-slate-500 dark:text-zinc-400">
        <Link href="/" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors">Products</Link>
        <span>/</span>
        <Link
          href={`/products?category=${encodeURIComponent(product.category)}`}
          className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
        >
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-slate-900 dark:text-zinc-200 truncate max-w-xs">{product.name}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Product Image & Badges with Click-to-Zoom */}
        <div className="lg:col-span-6 space-y-4">
          <div
            onClick={() => openLightbox('product')}
            className="group relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-slate-100 dark:bg-zinc-950 border border-slate-200 dark:border-zinc-800 shadow-lg dark:shadow-2xl transition-all duration-300 cursor-zoom-in hover:border-cyan-500/50"
            title="Click to view enlarged high-res photo / catalog drawing"
          >
            <Image
              src={activeImage || '/catalog_pages/page_3.jpg'}
              alt={`${product.name} - ${activeModel}`}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-contain p-4 object-center transition-all duration-300 group-hover:scale-[1.02]"
            />

            {/* Badges Overlay */}
            <div className="absolute top-4 left-4 flex flex-wrap gap-2 pointer-events-none">
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-white/90 dark:bg-zinc-950/80 border border-slate-200 dark:border-zinc-700 text-cyan-700 dark:text-cyan-400 backdrop-blur-md">
                {product.category}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-white/90 dark:bg-zinc-950/80 border border-cyan-500/50 text-cyan-700 dark:text-cyan-300 backdrop-blur-md flex items-center">
                <Droplets className="w-3.5 h-3.5 mr-1 text-cyan-600 dark:text-cyan-400" />
                {product.ip_rating || 'IP65 / IP66'}
              </span>
            </div>

            {/* Enlarge / Zoom Hover Button */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
              <span className="px-4 py-2 rounded-xl text-xs font-mono font-bold text-zinc-950 bg-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.6)] flex items-center transform translate-y-2 group-hover:translate-y-0 transition-transform">
                <Maximize2 className="w-4 h-4 mr-2" />
                Click to Zoom &amp; Inspect Catalog Drawing
              </span>
            </div>

            {hasVariants && variants.length > 1 && (
              <div className="absolute bottom-4 right-4 px-3 py-1 rounded-lg text-[11px] font-mono bg-white/95 dark:bg-zinc-950/90 border border-amber-500/50 text-amber-700 dark:text-amber-300 backdrop-blur-md flex items-center shadow-lg pointer-events-none">
                <Sparkles className="w-3.5 h-3.5 mr-1.5 text-amber-600 dark:text-amber-400" />
                Active Model: {activeModel}
              </div>
            )}
          </div>

          {/* Quick Enlarge & Catalog Preview Toggle Bar */}
          <div className="flex items-center justify-between gap-2 p-2 rounded-xl bg-slate-100 dark:bg-zinc-950/60 border border-slate-200 dark:border-zinc-800 text-xs font-mono">
            <button
              type="button"
              onClick={() => openLightbox('product')}
              className="flex-1 py-2 px-3 rounded-lg bg-white dark:bg-zinc-900 hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300 hover:text-cyan-600 dark:hover:text-cyan-300 border border-slate-200 dark:border-zinc-800 hover:border-cyan-500/40 transition-colors flex items-center justify-center"
            >
              <Maximize2 className="w-3.5 h-3.5 mr-1.5 text-cyan-600 dark:text-cyan-400" />
              Zoom Photo
            </button>

            {catalogPageImg && (
              <button
                type="button"
                onClick={() => openLightbox('catalog')}
                className="flex-1 py-2 px-3 rounded-lg bg-white dark:bg-zinc-900 hover:bg-slate-50 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300 hover:text-amber-600 dark:hover:text-amber-300 border border-slate-200 dark:border-zinc-800 hover:border-amber-500/40 transition-colors flex items-center justify-center"
              >
                <FileText className="w-3.5 h-3.5 mr-1.5 text-amber-600 dark:text-amber-400" />
                Enlarge Catalog Page {catalogPageNum}
              </button>
            )}
          </div>

          {/* Quick Quality Assurance Highlights */}
          <div className="grid grid-cols-3 gap-3 text-center">
            <div className="glass-panel p-3 rounded-xl border border-slate-200 dark:border-zinc-800">
              <div className="text-cyan-600 dark:text-cyan-400 font-mono font-bold text-xs">3-YEAR</div>
              <div className="text-[10px] text-slate-500 dark:text-zinc-400 font-mono mt-0.5">Warranty Included</div>
            </div>
            {isSolar ? (
              <>
            <div className="glass-panel p-3 rounded-xl border border-slate-200 dark:border-zinc-800">
              <div className="text-amber-600 dark:text-amber-400 font-mono font-bold text-xs">A-GRADE MONO</div>
              <div className="text-[10px] text-slate-500 dark:text-zinc-400 font-mono mt-0.5">Solar PV Tech</div>
            </div>
            <div className="glass-panel p-3 rounded-xl border border-slate-200 dark:border-zinc-800">
              <div className="text-emerald-600 dark:text-emerald-400 font-mono font-bold text-xs">LiFePO4</div>
              <div className="text-[10px] text-slate-500 dark:text-zinc-400 font-mono mt-0.5">High-Cycle Cells</div>
            </div>
              </>
            ) : (
              <>
            <div className="glass-panel p-3 rounded-xl border border-slate-200 dark:border-zinc-800">
              <div className="text-amber-600 dark:text-amber-400 font-mono font-bold text-xs">{product.ip_rating}</div>
              <div className="text-[10px] text-slate-500 dark:text-zinc-400 font-mono mt-0.5">Ingress Rating</div>
            </div>
            <div className="glass-panel p-3 rounded-xl border border-slate-200 dark:border-zinc-800">
              <div className="text-emerald-600 dark:text-emerald-400 font-mono font-bold text-xs">JAIPUR</div>
              <div className="text-[10px] text-slate-500 dark:text-zinc-400 font-mono mt-0.5">Factory Direct</div>
            </div>
              </>
            )}
          </div>
        </div>

        {/* Right Column: Title, Interactive Variants & Specs */}
        <div className="lg:col-span-6 space-y-6">
          <div>
            <div className="text-xs font-mono text-cyan-600 dark:text-cyan-400 uppercase tracking-wider mb-2 flex items-center">
              <span>Factory Spec Luminaire Series</span>
              {hasVariants && variants.length > 1 && (
                <span className="ml-2 px-2 py-0.5 rounded bg-cyan-50 dark:bg-cyan-950/80 border border-cyan-300 dark:border-cyan-800 text-[10px] text-cyan-700 dark:text-cyan-300 font-bold">
                  {variants.length} Models Available
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-mono tracking-tight leading-snug">
              {product.name}
            </h1>
            <p className="mt-3 text-sm text-slate-600 dark:text-zinc-300 leading-relaxed font-sans">
              {product.description}
            </p>
          </div>

          {/* Interactive Variant Selection Pills (If multiple models exist) */}
          {hasVariants && variants.length > 1 && (
            <div className="p-4 rounded-2xl bg-slate-100/80 dark:bg-zinc-950/80 border border-cyan-500/30 shadow-[0_0_25px_rgba(6,182,212,0.08)] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-400 flex items-center">
                  <Cpu className="w-3.5 h-3.5 mr-1.5 text-cyan-600 dark:text-cyan-400" />
                  Select Model / Wattage Variant:
                </span>
                <span className="text-[11px] font-mono text-slate-500 dark:text-zinc-400">
                  Click to switch live parameters
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {variants.map((v, i) => {
                  const isSelected = i === selectedIdx;
                  return (
                    <button
                      key={v.model}
                      type="button"
                      onClick={() => setSelectedIdx(i)}
                      className={`text-left p-3 rounded-xl border transition-all duration-200 flex flex-col justify-between ${
                        isSelected
                          ? 'bg-cyan-50 dark:bg-cyan-950/50 border-cyan-500 dark:border-cyan-400 text-slate-900 dark:text-white shadow-[0_0_15px_rgba(6,182,212,0.2)] ring-1 ring-cyan-500 dark:ring-cyan-400'
                          : 'bg-white dark:bg-zinc-900/60 border-slate-200 dark:border-zinc-800 text-slate-700 dark:text-zinc-300 hover:border-slate-400 dark:hover:border-zinc-600 hover:bg-slate-50 dark:hover:bg-zinc-900'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full mb-1">
                        <span className={`text-xs font-mono font-bold ${isSelected ? 'text-cyan-700 dark:text-cyan-300' : 'text-slate-800 dark:text-zinc-200'}`}>
                          {v.model}
                        </span>
                        {isSelected && (
                          <span className="w-2 h-2 rounded-full bg-cyan-500 dark:bg-cyan-400 animate-pulse" />
                        )}
                      </div>
                      <div className="flex items-center justify-between text-[11px] font-mono">
                        <span className="text-amber-600 dark:text-amber-400 font-semibold">{v.wattage}</span>
                        <span className="text-slate-500 dark:text-zinc-400">{v.capacity}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Dynamic Core Spec Badges */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 transition-colors shadow-sm dark:shadow-none">
              <div className="text-[10px] font-mono uppercase text-slate-500 dark:text-zinc-400 flex items-center">
                <Zap className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 mr-1" />
                Selected Power
              </div>
              <div className="text-base font-bold font-mono text-slate-900 dark:text-white mt-1">
                {activeWattage}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 transition-colors shadow-sm dark:shadow-none">
              <div className="text-[10px] font-mono uppercase text-slate-500 dark:text-zinc-400 flex items-center">
                <Gauge className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400 mr-1" />
                Battery / Flux
              </div>
              <div className="text-base font-bold font-mono text-slate-900 dark:text-white mt-1">
                {activeCapacity}
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 transition-colors shadow-sm dark:shadow-none">
              <div className="text-[10px] font-mono uppercase text-slate-500 dark:text-zinc-400 flex items-center">
                <Droplets className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400 mr-1" />
                Ingress Protection
              </div>
              <div className="text-base font-bold font-mono text-slate-900 dark:text-white mt-1">
                {product.ip_rating || 'IP65 / IP66'}
              </div>
            </div>
          </div>

          {/* WhatsApp & Catalog Action Buttons */}
          <Link
            href={quoteUrl}
            className="w-full inline-flex items-center justify-center py-4 px-6 rounded-xl text-sm font-mono font-bold text-white dark:text-zinc-950 bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-400 dark:hover:bg-cyan-300 shadow-cyan-glow transition-all"
          >
            <Send className="w-4 h-4 mr-2" />
            Request a Quotation
          </Link>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center py-4 px-6 rounded-xl text-sm font-mono font-bold text-white dark:text-zinc-950 bg-emerald-600 hover:bg-emerald-500 dark:bg-emerald-400 dark:hover:bg-emerald-300 shadow-[0_0_20px_rgba(52,211,153,0.25)] transition-all duration-200"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              {currentVariant ? `Inquire for ${currentVariant.model}` : 'Inquire via WhatsApp (Wholesale)'}
            </a>

            {catalogPageImg ? (
              <button
                type="button"
                onClick={() => openLightbox('catalog')}
                className="inline-flex items-center justify-center py-4 px-6 rounded-xl text-sm font-mono font-semibold text-slate-900 dark:text-white bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-slate-300 dark:border-zinc-700 hover:border-amber-500 dark:hover:border-amber-400/60 transition-colors"
              >
                <Maximize2 className="w-4 h-4 mr-2 text-amber-600 dark:text-amber-400" />
                Inspect Catalog (Page {catalogPageNum})
              </button>
            ) : product.catalog_pdf_url ? (
              <Link
                href={product.catalog_pdf_url}
                className="inline-flex items-center justify-center py-4 px-6 rounded-xl text-sm font-mono font-semibold text-slate-900 dark:text-white bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 border border-slate-300 dark:border-zinc-700 hover:border-amber-500 dark:hover:border-amber-400/60 transition-colors"
              >
                <Download className="w-4 h-4 mr-2 text-amber-600 dark:text-amber-400" />
                Download Catalog PDF
              </Link>
            ) : null}
          </div>

          {/* Dynamic Specifications Matrix Table */}
          <div className="pt-4 space-y-3">
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-zinc-800 pb-2">
              <h3 className="text-xs font-mono uppercase tracking-wider text-slate-900 dark:text-white font-bold flex items-center">
                <ShieldCheck className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mr-1.5" />
                Technical Specifications
              </h3>
              <span className="text-[10px] font-mono text-cyan-700 dark:text-cyan-400 bg-cyan-50 dark:bg-cyan-950/60 border border-cyan-300 dark:border-cyan-800/60 px-2 py-0.5 rounded">
                Model: {activeModel}
              </span>
            </div>

            <div className="rounded-xl border border-slate-200 dark:border-zinc-800 bg-white dark:bg-zinc-950/70 overflow-hidden divide-y divide-slate-200 dark:divide-zinc-800/80 text-xs font-mono shadow-sm dark:shadow-none">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 py-2.5 px-4">
                <span className="text-slate-500 dark:text-zinc-400 shrink-0">Catalogue Series</span>
                <span className="text-cyan-700 dark:text-cyan-400 font-bold sm:text-right break-words">{product.name}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 py-2.5 px-4">
                <span className="text-slate-500 dark:text-zinc-400 shrink-0">Selected Model Code</span>
                <span className="text-amber-600 dark:text-amber-400 font-bold sm:text-right break-words">{activeModel}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 py-2.5 px-4">
                <span className="text-slate-500 dark:text-zinc-400 shrink-0">Rated Output / Power</span>
                <span className="text-amber-700 dark:text-amber-300 font-bold sm:text-right break-words">{activeWattage}</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 py-2.5 px-4">
                <span className="text-slate-500 dark:text-zinc-400 shrink-0">Battery / Luminous Capacity</span>
                <span className="text-slate-800 dark:text-zinc-200 sm:text-right break-words">{activeCapacity}</span>
              </div>
              {currentVariant?.dimensions && (
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 py-2.5 px-4">
                  <span className="text-slate-500 dark:text-zinc-400 shrink-0">Physical Dimensions</span>
                  <span className="text-slate-800 dark:text-zinc-200 sm:text-right break-words">{currentVariant.dimensions}</span>
                </div>
              )}
              {currentVariant?.solarPanel && (
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 py-2.5 px-4">
                  <span className="text-slate-500 dark:text-zinc-400 shrink-0">Solar PV Module Specification</span>
                  <span className="text-slate-800 dark:text-zinc-200 sm:text-right break-words">{currentVariant.solarPanel}</span>
                </div>
              )}
              {currentVariant?.battery && (
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 py-2.5 px-4">
                  <span className="text-slate-500 dark:text-zinc-400 shrink-0">Battery Bank Specification</span>
                  <span className="text-slate-800 dark:text-zinc-200 sm:text-right break-words">{currentVariant.battery}</span>
                </div>
              )}
              {currentVariant?.ledSpec && (
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 py-2.5 px-4">
                  <span className="text-slate-500 dark:text-zinc-400 shrink-0">LED Array / Optics</span>
                  <span className="text-slate-800 dark:text-zinc-200 sm:text-right break-words">{currentVariant.ledSpec}</span>
                </div>
              )}
              {currentVariant?.outputs && (
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 py-2.5 px-4">
                  <span className="text-slate-500 dark:text-zinc-400 shrink-0">Output Sockets &amp; Ports</span>
                  <span className="text-slate-800 dark:text-zinc-200 sm:text-right break-words">{currentVariant.outputs}</span>
                </div>
              )}
              {currentVariant?.specialFeature && (
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 py-2.5 px-4">
                  <span className="text-slate-500 dark:text-zinc-400 shrink-0">Engineering Highlights</span>
                  <span className="text-slate-800 dark:text-zinc-200 sm:text-right break-words">{currentVariant.specialFeature}</span>
                </div>
              )}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 py-2.5 px-4">
                <span className="text-slate-500 dark:text-zinc-400 shrink-0">Ingress Protection</span>
                <span className="text-emerald-600 dark:text-emerald-400 font-bold sm:text-right break-words">{product.ip_rating}{isWeatherproof && ' (All-Weather Rated)'}</span>
              </div>
              {isSolar && (
                <>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 py-2.5 px-4">
                <span className="text-slate-500 dark:text-zinc-400 shrink-0">Battery Chemistry</span>
                <span className="text-slate-800 dark:text-zinc-200 sm:text-right break-words">High-Cycle LiFePO4 Lithium Iron Phosphate (2000+ Cycles)</span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 py-2.5 px-4">
                <span className="text-slate-500 dark:text-zinc-400 shrink-0">Autonomous Reserve</span>
                <span className="text-slate-800 dark:text-zinc-200 sm:text-right break-words">2 to 3 Consecutive Rainy / Overcast Days Backup</span>
              </div>
                </>
              )}
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-4 py-2.5 px-4">
                <span className="text-slate-500 dark:text-zinc-400 shrink-0">Operating Temperature</span>
                <span className="text-slate-800 dark:text-zinc-200 sm:text-right break-words">-20°C to +60°C Extreme Industrial Range</span>
              </div>
            </div>

            {/* Direct Verification with Catalogue Page */}
            {catalogPageImg && (
              <div className="mt-4 p-4 rounded-xl border border-slate-200 dark:border-zinc-800 bg-slate-50 dark:bg-zinc-900/50 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                <div className="space-y-0.5">
                  <div className="text-xs font-mono font-bold text-slate-900 dark:text-white flex items-center">
                    <Layers className="w-3.5 h-3.5 text-cyan-600 dark:text-cyan-400 mr-1.5" />
                    Complete Model Drawings &amp; Dimensional Specs
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-zinc-400">
                    View every variant, mechanical drawing, and photometric curve directly in the 2026 TAKEWAY Solar Catalogue.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => openLightbox('catalog')}
                  className="shrink-0 px-3.5 py-1.5 rounded-lg text-xs font-mono font-semibold bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-400 dark:hover:bg-cyan-300 text-white dark:text-zinc-950 transition-colors flex items-center"
                >
                  <Maximize2 className="w-3.5 h-3.5 mr-1.5" />
                  Inspect Catalog Page →
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Back button */}
      <div className="mt-12 pt-6 border-t border-slate-200 dark:border-zinc-800">
        <Link
          href="/products"
          className="inline-flex items-center text-xs font-mono text-slate-500 dark:text-zinc-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4 mr-1.5" />
          Back to Complete Product Catalog
        </Link>
      </div>

      {/* FULLSCREEN LIGHTBOX & ENLARGED ZOOM VIEWER MODAL */}
      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex flex-col justify-between p-3 sm:p-6 animate-in fade-in duration-200"
          onClick={closeLightbox}
        >
          {/* Lightbox Header Bar */}
          <div
            className="flex flex-wrap items-center justify-between gap-3 bg-zinc-950/90 border border-zinc-800 px-4 py-3 rounded-2xl shadow-2xl z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center space-x-3">
              <span className="text-xs sm:text-sm font-mono font-bold text-white truncate max-w-xs sm:max-w-md">
                {product.name}
              </span>
              <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-cyan-950 border border-cyan-800 text-cyan-300">
                Model: {activeModel}
              </span>
            </div>

            {/* View Switcher Tabs (Product Photo vs Catalog Drawing) */}
            <div className="flex items-center rounded-xl bg-zinc-900 p-1 border border-zinc-800 text-xs font-mono">
              <button
                type="button"
                onClick={() => { setLightboxTab('product'); setZoomLevel(1); }}
                className={`flex items-center px-3 py-1.5 rounded-lg transition-colors ${
                  lightboxTab === 'product'
                    ? 'bg-cyan-400 text-zinc-950 font-bold shadow'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <ImageIcon className="w-3.5 h-3.5 mr-1.5" />
                Product Photo
              </button>
              {catalogPageImg && (
                <button
                  type="button"
                  onClick={() => { setLightboxTab('catalog'); setZoomLevel(1); }}
                  className={`flex items-center px-3 py-1.5 rounded-lg transition-colors ${
                    lightboxTab === 'catalog'
                      ? 'bg-amber-400 text-zinc-950 font-bold shadow'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5 mr-1.5" />
                  Catalogue Page {catalogPageNum}
                </button>
              )}
            </div>

            {/* Zoom Controls & Close */}
            <div className="flex items-center space-x-2">
              <button
                type="button"
                onClick={handleZoomIn}
                className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 transition-colors"
                title="Zoom In (+)"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleZoomOut}
                className="p-2 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 transition-colors"
                title="Zoom Out (-)"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleZoomReset}
                className="px-2.5 py-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white border border-zinc-800 font-mono text-xs transition-colors flex items-center"
                title="Reset Zoom (100%)"
              >
                <RotateCcw className="w-3 h-3 mr-1" />
                {Math.round(zoomLevel * 100)}%
              </button>
              <button
                type="button"
                onClick={closeLightbox}
                className="p-2 rounded-lg bg-red-950/60 hover:bg-red-900 text-red-300 hover:text-white border border-red-800/80 transition-colors"
                title="Close Lightbox (ESC)"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Lightbox Image Canvas (Zoomable & Scrollable) */}
          <div
            className="flex-1 w-full overflow-auto flex items-center justify-center p-4 my-2 select-none"
            onClick={(e) => {
              // Click on canvas background closes, click on image toggles zoom
              if (e.target === e.currentTarget) closeLightbox();
            }}
          >
            <div
              className="relative max-w-full max-h-full transition-transform duration-200 ease-out"
              style={{
                transform: `scale(${zoomLevel})`,
                transformOrigin: 'center center',
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {lightboxTab === 'product' ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={activeImage || '/catalog_pages/page_3.jpg'}
                  alt={`${product.name} - ${activeModel}`}
                  className="max-h-[75vh] w-auto max-w-[90vw] object-contain rounded-xl shadow-2xl border border-zinc-800 bg-zinc-950"
                />
              ) : (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={catalogPageImg || '/catalog_pages/page_3.jpg'}
                  alt={`Official Catalogue Page ${catalogPageNum}`}
                  className="max-h-[80vh] w-auto max-w-[90vw] object-contain rounded-xl shadow-2xl border border-zinc-800 bg-zinc-950"
                />
              )}
            </div>
          </div>

          {/* Lightbox Footer Navigation & Hints */}
          <div
            className="flex flex-wrap items-center justify-between text-xs font-mono text-zinc-400 bg-zinc-950/80 border border-zinc-800 px-4 py-2 rounded-xl z-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center space-x-2">
              <span className="text-cyan-400">Viewing:</span>
              <span className="text-zinc-200">
                {lightboxTab === 'product'
                  ? `Hardware Unit (${activeModel} - ${activeWattage})`
                  : `Full Catalogue Engineering Drawing (Page ${catalogPageNum})`}
              </span>
            </div>

            <div className="flex items-center space-x-4">
              <span>Tip: Click Zoom In or Use controls to inspect fine details</span>
              <button
                type="button"
                onClick={closeLightbox}
                className="text-zinc-300 hover:text-white underline"
              >
                Press ESC to exit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
