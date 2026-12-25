/**
 * Public site address used for canonical URLs, the sitemap and social previews.
 * Set NEXT_PUBLIC_SITE_URL in Netlify once the custom domain is live.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://takewayled.netlify.app').replace(/\/+$/, '');

/** WhatsApp number that receives submitted quotation requests (digits only, with country code). */
export const RFQ_WHATSAPP_NUMBER = '919799700898';
