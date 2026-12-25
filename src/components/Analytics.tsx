'use client';

import { useEffect } from 'react';
import Script from 'next/script';
import { usePathname } from 'next/navigation';
import { trackEvent } from '@/lib/analytics';

// Visitors here are measured without cookies, because the law requires consent for them.
const CONSENT_REGIONS = [
  'AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IE', 'IT', 'LV', 'LT', 'LU',
  'MT', 'NL', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'IS', 'LI', 'NO', 'GB', 'CH',
];

function eventForLink(href: string): string | null {
  if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//i.test(href)) return 'whatsapp_click';
  if (/^tel:/i.test(href)) return 'phone_click';
  if (/^mailto:/i.test(href)) return 'email_click';
  return null;
}

/** Google Analytics 4 plus enquiry clicks. Page views and PDF downloads are recorded by GA4 itself. */
export default function Analytics({ measurementId }: { measurementId: string }) {
  const isAdmin = usePathname().startsWith('/admin');

  useEffect(() => {
    // Google's own opt-out switch, so staff activity in the admin panel is never counted.
    (window as unknown as Record<string, unknown>)[`ga-disable-${measurementId}`] = isAdmin;
    if (isAdmin) return;

    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest('a[href]') : null;
      const name = link && eventForLink(link.getAttribute('href') || '');
      if (name) trackEvent(name, { page_path: window.location.pathname });
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [isAdmin, measurementId]);

  if (isAdmin) return null;

  return (
    <>
      <Script id="ga-init" strategy="afterInteractive">
        {`window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function(){dataLayer.push(arguments);};
gtag('consent', 'default', {ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied', analytics_storage:'granted'});
gtag('consent', 'default', {ad_storage:'denied', ad_user_data:'denied', ad_personalization:'denied', analytics_storage:'denied', region:${JSON.stringify(CONSENT_REGIONS)}});
gtag('js', new Date());
gtag('config', '${measurementId}');`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" />
    </>
  );
}
