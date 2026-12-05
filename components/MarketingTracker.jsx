'use client';

import { useEffect } from 'react';

const GA4_ID = process.env.NEXT_PUBLIC_GA4_ID || '';
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID || '';
const TIKTOK_PIXEL_ID = 'DCA8T3JC77U7K0UGB64G';
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID || '';
const ADS_ID = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID || 'AW-18345503163';
const ADS_WHATSAPP_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_LABEL || 'KUGKCN7NrN4cELvT6KtE';
// A separate, secondary Ads action may be configured after its exact label is verified.
const ADS_HANDOFF_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_HANDOFF_LABEL || '';
const ADS_LEAD_LABEL = process.env.NEXT_PUBLIC_GOOGLE_ADS_LEAD_LABEL || ADS_WHATSAPP_LABEL;

const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'gbraid', 'wbraid', 'fbclid'];

function getAttribution() {
  if (typeof window === 'undefined') return {};
  try {
    return JSON.parse(localStorage.getItem('tnm_attribution') || '{}');
  } catch {
    return {};
  }
}

function captureAttribution() {
  const params = new URLSearchParams(window.location.search);
  const current = getAttribution();
  let changed = false;

  for (const key of UTM_KEYS) {
    const value = params.get(key);
    if (value) {
      current[key] = value.slice(0, 250);
      changed = true;
    }
  }

  if (changed || !current.landing_page) {
    current.landing_page = current.landing_page || window.location.href.slice(0, 500);
    current.first_referrer = current.first_referrer || document.referrer.slice(0, 500);
    current.captured_at = current.captured_at || new Date().toISOString();
    localStorage.setItem('tnm_attribution', JSON.stringify(current));
  }

  return current;
}

function loadScript(id, src) {
  if (!id || document.getElementById(id)) return;
  const script = document.createElement('script');
  script.id = id;
  script.async = true;
  script.src = src;
  document.head.appendChild(script);
}

function enableTikTokPixel() {
  if (window.ttq) {
    window.ttq.grantConsent?.();
    return;
  }

  const pixel = window.ttq = [];
  window.TiktokAnalyticsObject = 'ttq';
  pixel.methods = [
    'page', 'track', 'identify', 'instances', 'debug', 'on', 'off', 'once',
    'ready', 'alias', 'group', 'enableCookie', 'disableCookie', 'holdConsent',
    'revokeConsent', 'grantConsent'
  ];
  pixel.setAndDefer = (queue, method) => {
    queue[method] = (...args) => queue.push([method, ...args]);
  };
  pixel.methods.forEach(method => pixel.setAndDefer(pixel, method));
  pixel.instance = (id) => {
    const queue = pixel._i[id] || [];
    pixel.methods.forEach(method => pixel.setAndDefer(queue, method));
    return queue;
  };
  const sdkUrl = 'https://analytics.tiktok.com/i18n/pixel/events.js';
  pixel._i = { [TIKTOK_PIXEL_ID]: [] };
  pixel._i[TIKTOK_PIXEL_ID]._u = sdkUrl;
  pixel._t = { [TIKTOK_PIXEL_ID]: Date.now() };
  pixel._o = { [TIKTOK_PIXEL_ID]: {} };
  loadScript('tnm-tiktok-pixel', `${sdkUrl}?sdkid=${TIKTOK_PIXEL_ID}&lib=ttq`);
  pixel.page();
}

function enableMarketingScripts() {
  enableTikTokPixel();
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function gtag(){ window.dataLayer.push(arguments); };

  window.gtag('consent', 'update', {
    analytics_storage: 'granted',
    ad_storage: 'granted',
    ad_user_data: 'granted',
    ad_personalization: 'granted'
  });

  if (GA4_ID) {
    loadScript('tnm-ga4', `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`);
    window.gtag('config', GA4_ID, { anonymize_ip: true });
  }

  if (GTM_ID && !document.getElementById('tnm-gtm')) {
    window.dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' });
    loadScript('tnm-gtm', `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`);
  }

  if (META_PIXEL_ID && !window.fbq) {
    const fbq = function(){ fbq.callMethod ? fbq.callMethod.apply(fbq, arguments) : fbq.queue.push(arguments); };
    fbq.queue = [];
    fbq.loaded = true;
    fbq.version = '2.0';
    window.fbq = fbq;
    loadScript('tnm-meta-pixel', 'https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init', META_PIXEL_ID);
    window.fbq('track', 'PageView');
  }
}

function denyMarketingScripts() {
  window.ttq?.revokeConsent?.();
  if (typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
  }
}

export default function MarketingTracker() {
  useEffect(() => {
    const attribution = captureAttribution();
    window.dataLayer = window.dataLayer || [];

    const consent = localStorage.getItem('tnm_analytics_consent');
    if (consent === 'accepted') enableMarketingScripts();
    if (consent === 'rejected') denyMarketingScripts();

    window.dataLayer.push({ event: 'campaign_attribution', ...attribution });

    const originalGtag = typeof window.gtag === 'function' ? window.gtag : null;
    const handedOffLeadIds = new Set();
    const lastConversionAt = new Map();
    const convertedLeadIds = new Set();

    const fireAdsConversion = (label, details = {}) => {
      if (localStorage.getItem('tnm_analytics_consent') !== 'accepted') return;
      const gtag = originalGtag || window.gtag;
      if (!gtag || !ADS_ID || !label) return;
      const now = Date.now();
      if (!details.lead_id && now - (lastConversionAt.get(label) || 0) < 1000) return;
      lastConversionAt.set(label, now);
      gtag('event', 'conversion', {
        send_to: `${ADS_ID}/${label}`,
        ...(details.lead_id ? { transaction_id: details.lead_id } : {}),
        value: Number(details.value ?? 1),
        currency: details.currency || 'PEN',
        transport_type: 'beacon'
      });
    };

    const fireWhatsappHandoff = (details = {}) => {
      if (details.test_mode || !details.lead_id) return;
      if (localStorage.getItem('tnm_analytics_consent') !== 'accepted') return;
      if (handedOffLeadIds.has(details.lead_id)) return;
      handedOffLeadIds.add(details.lead_id);
      const payload = {
        lead_id: details.lead_id,
        event_category: 'engagement',
        event_label: details.event_label || 'whatsapp_handoff',
        handoff_method: details.handoff_method || 'manual_link',
        // Do not send the customer's name, phone, message or URL query to analytics.
        link_url: 'https://wa.me/51935748390',
        page_location: window.location.origin + window.location.pathname,
        transport_type: 'beacon'
      };
      window.dataLayer.push({ event: 'whatsapp_handoff', ...payload });
      const gtag = originalGtag || window.gtag;
      if (gtag) gtag('event', 'whatsapp_handoff', payload);
      // This is only a request to open WhatsApp, never a received message or lead.
      // Keep it separate from the existing saved-form conversion and bidding goal.
      if (ADS_HANDOFF_LABEL && ADS_HANDOFF_LABEL !== ADS_LEAD_LABEL) {
        fireAdsConversion(ADS_HANDOFF_LABEL, { lead_id: `wa-${details.lead_id}`, value: 0 });
      }
    };

    const fireLeadConversion = (details = {}) => {
      // Synthetic verification must never reach advertising or customer contact channels.
      if (details.test_mode) {
        document.querySelector('[data-lead-capture="managed"]')?.setAttribute('data-tracking-verification', 'saved-event-received-ads-suppressed');
        return;
      }
      if (details.lead_id && convertedLeadIds.has(details.lead_id)) return;
      if (localStorage.getItem('tnm_analytics_consent') !== 'accepted') return;
      const gtag = originalGtag || window.gtag;
      const attrs = getAttribution();
      if (details.lead_id) convertedLeadIds.add(details.lead_id);
      const payload = {
        lead_id: details.lead_id,
        event_category: 'conversion',
        event_label: details.event_label || 'purchase_form_submit',
        page_location: window.location.href,
        value: Number(details.value ?? 1),
        currency: details.currency || 'PEN',
        ...attrs
      };

      window.dataLayer.push({ event: 'lead_saved', ...payload });
      window.ttq?.track?.('SubmitForm');

      if (gtag) {
        gtag('event', 'generate_lead', payload);
        fireAdsConversion(ADS_LEAD_LABEL, payload);
      }

      if (typeof window.fbq === 'function') {
        window.fbq('track', 'Lead', {
          content_name: payload.event_label,
          currency: payload.currency,
          value: payload.value
        });
      }
    };

    if (originalGtag) {
      window.gtag = function wrappedGtag(...args) {
        if (args[0] === 'event') {
          const eventName = args[1];
          const details = args[2] || {};

          if (eventName === 'lead_saved') {
            fireLeadConversion(details);
          }

          if (eventName === 'add_to_cart') {
            window.dataLayer.push({ event: 'add_to_cart', ...details, ...getAttribution() });
            if (typeof window.fbq === 'function') {
              window.fbq('track', 'AddToCart', {
                content_name: details.item_name || '',
                currency: details.currency || 'PEN',
                value: Number(details.value || 0)
              });
            }
          }
        }

        return originalGtag(...args);
      };
    }

    const onConsent = (event) => {
      if (event.detail === 'accepted') enableMarketingScripts();
      if (event.detail === 'rejected') denyMarketingScripts();
    };
    const onLeadSaved = (event) => fireLeadConversion(event.detail || {});
    const onHandoff = event => fireWhatsappHandoff(event.detail || {});
    window.addEventListener('tnm-whatsapp-handoff', onHandoff);
    window.addEventListener('tnm-lead-saved', onLeadSaved);
    window.addEventListener('tnm-consent-changed', onConsent);

    return () => {
      window.removeEventListener('tnm-lead-saved', onLeadSaved);
      window.removeEventListener('tnm-consent-changed', onConsent);
      window.removeEventListener('tnm-whatsapp-handoff', onHandoff);
      if (originalGtag) window.gtag = originalGtag;
    };
  }, []);

  return null;
}
