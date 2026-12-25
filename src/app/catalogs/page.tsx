import { Suspense } from 'react';
import CatalogBrowser from '@/components/CatalogBrowser';
import { Download, ArrowRight, FileText } from 'lucide-react';
import { listUploadedCatalogs } from '@/lib/catalogFiles';
import { CATALOG_REGISTRY } from '@/data/catalogRegistry';

export const revalidate = 60;

export const metadata = {
  title: 'LED & Solar Lighting Catalogues (PDF)',
  description:
    'Browse or download TakewayLED product catalogues: solar street lights, indoor and outdoor lighting, solar cooler benches and camp solutions, with full specifications.',
  alternates: { canonical: '/catalogs' },
};

export default async function CatalogsPage() {
  const uploadedCatalogs = await listUploadedCatalogs();
  const totalPages = CATALOG_REGISTRY.reduce((acc, c) => acc + c.pageCount, 0);

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      {/* Header */}
      <div className="max-w-3xl space-y-4">
        <div className="inline-flex items-center space-x-2 text-xs font-mono text-cyan-600 dark:text-cyan-400 uppercase tracking-widest">
          <Download className="w-4 h-4" />
          <span>Official Factory Datasheets &amp; Product Catalogues</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white font-mono tracking-tight uppercase">
          Takeway Product Catalogues
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed font-sans">
          Browse all {CATALOG_REGISTRY.length} official Takeway catalogues — {totalPages}+ pages of engineering
          specifications, product drawings, and technical data. Use the interactive page reader or download
          the full PDF directly.
        </p>
      </div>

      {/* Interactive Catalog Browser */}
      <Suspense
        fallback={
          <div className="glass-panel p-12 text-center text-slate-500 dark:text-zinc-400 font-mono rounded-2xl border border-slate-200 dark:border-zinc-800">
            Loading catalogue library…
          </div>
        }
      >
        <CatalogBrowser />
      </Suspense>

      {uploadedCatalogs.length > 0 && (
        <section className="space-y-4">
          <h2 className="text-xl font-bold font-mono text-slate-900 dark:text-white">More catalogues &amp; datasheets</h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {uploadedCatalogs.map((file) => (
              <li key={file.name}>
                <a
                  href={file.publicUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 hover:border-amber-500 dark:hover:border-amber-400 transition-colors"
                >
                  <FileText className="w-5 h-5 shrink-0 text-amber-600 dark:text-amber-400" />
                  <span className="text-sm font-bold text-slate-900 dark:text-white break-words min-w-0">{file.title}</span>
                  <Download className="w-4 h-4 ml-auto shrink-0 text-slate-500 dark:text-zinc-400" />
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Engineering / IES support strip */}
      <div className="rounded-2xl glass-panel-cyan p-8 border border-slate-200 dark:border-zinc-800 flex flex-col md:flex-row justify-between items-center gap-6 mt-16">
        <div className="space-y-1">
          <div className="text-xs font-mono text-cyan-600 dark:text-cyan-400 uppercase font-semibold">Tender &amp; Lighting Simulation Support</div>
          <div className="text-lg font-bold text-slate-900 dark:text-white font-mono">Need Verified IES Photometric Files for Dialux?</div>
          <p className="text-xs text-slate-600 dark:text-zinc-400 max-w-xl">
            We supply verified goniophotometer IES test files, lux distribution curves, and CAD drawings for
            municipal roadway, solar parking, and industrial warehouse tenders.
          </p>
        </div>
        <a
          href="https://wa.me/919799700898?text=Hi%20TakewayLED%2C%20please%20send%20me%20the%20IES%20photometric%20files%20and%20Dialux%20simulation%20for%20our%20project."
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center px-6 py-3.5 rounded-xl text-xs font-mono font-bold text-white dark:text-zinc-950 bg-cyan-600 hover:bg-cyan-500 dark:bg-cyan-400 dark:hover:bg-cyan-300 shadow-cyan-glow shrink-0 transition-all"
        >
          Request IES Files via WhatsApp
          <ArrowRight className="w-4 h-4 ml-1.5" />
        </a>
      </div>
    </div>
  );
}
