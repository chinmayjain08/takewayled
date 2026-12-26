import { Suspense } from 'react';
import { Mail, Phone, MapPin, MessageCircle, Clock, ShieldCheck, Zap } from 'lucide-react';
import RfqForm from '@/components/RfqForm';

export const metadata = {
  title: 'Contact & Request a Quotation',
  description:
    'Request a bulk quotation for LED and solar lighting from TakewayLED, Jaipur. Send your requirements online, or reach our sales team by phone or WhatsApp.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <div className="min-h-screen py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="max-w-3xl mb-12 space-y-4">
        <div className="inline-flex items-center space-x-2 text-xs font-mono text-cyan-600 dark:text-cyan-400 uppercase tracking-widest">
          <Zap className="w-4 h-4" />
          <span>Global Factory Sales &amp; Photometric Engineering</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white font-mono tracking-tight uppercase">
          Direct B2B Inquiries &amp; Quotations
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-300 leading-relaxed">
          Request volume pricing, customized optical beam configurations, Dialux simulation lux maps, or OEM/ODM manufacturing partnerships.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Contact Info Cards */}
        <div className="lg:col-span-5 space-y-6">
          {/* Quick WhatsApp Priority Card */}
          <div className="glass-panel-cyan p-6 rounded-2xl border border-emerald-500/30 space-y-4 shadow-[0_0_25px_rgba(16,185,129,0.12)]">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/15 dark:bg-emerald-500/20 border border-emerald-500/40 dark:border-emerald-400/50 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
                <MessageCircle className="w-6 h-6" />
              </div>
              <div>
                <div className="text-xs font-mono text-emerald-600 dark:text-emerald-400 uppercase font-bold">Fastest Response</div>
                <div className="text-base font-bold text-slate-900 dark:text-white font-mono">Direct WhatsApp Hotline</div>
              </div>
            </div>
            <p className="text-xs text-slate-600 dark:text-zinc-300 leading-relaxed">
              Connect with our project sales engineers in Jaipur directly. Wholesale quotations, dealer pricing, and dispatch details provided promptly.
            </p>
            <a
              href="https://wa.me/919799700898?text=Hi%20TakewayLED%20Team%2C%20I%20have%20an%20urgent%20commercial%20lighting%20quotation%20request."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full py-3 px-4 rounded-xl text-xs font-mono font-bold text-white dark:text-zinc-950 bg-emerald-600 hover:bg-emerald-500 dark:bg-emerald-400 dark:hover:bg-emerald-300 shadow-[0_0_15px_rgba(52,211,153,0.25)] transition-all"
            >
              <MessageCircle className="w-4 h-4 mr-2" />
              Message Sales Desk (+91 97997 00898)
            </a>
          </div>

          {/* Factory Information */}
          <div className="glass-panel p-6 rounded-2xl border border-slate-200 dark:border-zinc-800 space-y-4">
            <h3 className="text-sm font-mono font-bold text-slate-900 dark:text-white uppercase border-b border-slate-200 dark:border-zinc-800 pb-3">
              Manufacturer Headquarters &amp; Facility
            </h3>
            <div className="space-y-4 text-xs font-mono text-slate-700 dark:text-zinc-300">
              <div className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-cyan-600 dark:text-cyan-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">Registered Address (Aasma Enterprises):</div>
                  <div className="text-slate-600 dark:text-zinc-400 mt-0.5">Office No. A-203, 2nd Floor, Chordia's Kosmos, Block A, Plot No. E-05, Dr. Rajendra Prasad Nagar, Village Badarwas, Gopalpura Bypass Road, Jaipur – 302020, Rajasthan, India</div>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Mail className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">Direct Quotation Email:</div>
                  <a href="mailto:contact@takewayled.com" className="text-cyan-600 dark:text-cyan-400 hover:underline mt-0.5 block">
                    contact@takewayled.com
                  </a>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Clock className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-slate-900 dark:text-white">GST Identification Number:</div>
                  <div className="text-slate-800 dark:text-zinc-200 mt-0.5 font-bold">08AAQFA5328K1Z2</div>
                </div>
              </div>
            </div>
          </div>

          {/* Quality Assurance Strip */}
          <div className="p-4 rounded-xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 flex items-center space-x-3 text-xs font-mono text-slate-700 dark:text-zinc-300 shadow-sm dark:shadow-none">
            <ShieldCheck className="w-5 h-5 text-cyan-600 dark:text-cyan-400 shrink-0" />
            <span>FOB / CIF / DDP International Trade Terms Supported with SGS Inspection Certification.</span>
          </div>
        </div>

        {/* Right: RFQ Form */}
        <div id="quote" className="order-first lg:order-none lg:col-span-7 scroll-mt-24">
          <Suspense
            fallback={
              <div className="glass-panel p-8 sm:p-10 rounded-2xl border border-slate-200 dark:border-zinc-800 text-center text-xs font-mono text-slate-500 dark:text-zinc-400">
                Loading inquiry form...
              </div>
            }
          >
            <RfqForm />
          </Suspense>
        </div>
      </div>
    </div>
  );
}
