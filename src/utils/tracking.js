/**
 * Utility Tracking untuk Meta Pixel (opsional) dan UTM Parameter.
 *
 * Ketentuan privasi & teknis:
 * - Tidak ada Pixel ID palsu yang dipasang.
 * - Nama dan alamat email pengguna TIDAK PERNAH dikirim ke Meta Pixel.
 * - Deduplikasi event per sesi mencegah pengiriman ganda akibat re-render React.
 */

export const TRACKING_CONFIG = {
  // Isi melalui environment variable VITE_META_PIXEL_ID saat ID asli tersedia.
  metaPixelId: import.meta.env?.VITE_META_PIXEL_ID || '',
  debugMode: Boolean(import.meta.env?.DEV),
};

const UTM_STORAGE_KEY = 'belajarpas_utm';
const EVENTS_STORAGE_KEY = 'belajarpas_tracked_events';

/**
 * Membaca parameter UTM dari URL saat ini dan menyimpannya di sessionStorage.
 * Hanya menimpa nilai yang sudah tersimpan jika URL baru memang membawa UTM.
 */
export function captureUTM() {
  if (typeof window === 'undefined') return null;

  try {
    const params = new URLSearchParams(window.location.search);
    const utmSource = params.get('utm_source');
    const utmMedium = params.get('utm_medium');
    const utmCampaign = params.get('utm_campaign');

    if (utmSource || utmMedium || utmCampaign) {
      const utmData = {
        utm_source: utmSource || '',
        utm_medium: utmMedium || '',
        utm_campaign: utmCampaign || '',
        landing_path: window.location.pathname,
        captured_at: new Date().toISOString(),
      };
      sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(utmData));
      return utmData;
    }

    return getStoredUTM();
  } catch {
    return null;
  }
}

export function getStoredUTM() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = sessionStorage.getItem(UTM_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function getTrackedEvents() {
  try {
    const raw = sessionStorage.getItem(EVENTS_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function markEventTracked(dedupKey) {
  try {
    const tracked = getTrackedEvents();
    tracked[dedupKey] = Date.now();
    sessionStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(tracked));
  } catch {
    // Abaikan jika sessionStorage tidak tersedia
  }
}

export function resetQuizTrackingEvents() {
  try {
    const tracked = getTrackedEvents();
    delete tracked.Lead;
    delete tracked.CompleteRegistration;
    sessionStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(tracked));
  } catch {
    // Abaikan jika sessionStorage tidak tersedia
  }
}

/**
 * Inisialisasi script Meta Pixel hanya jika metaPixelId asli sudah tersedia.
 */
export function initMetaPixel() {
  if (typeof window === 'undefined') return false;
  const pixelId = TRACKING_CONFIG.metaPixelId.trim();
  if (!pixelId) return false;
  if (window.fbq) return true;

  /* eslint-disable */
  !(function (f, b, e, v, n, t, s) {
    if (f.fbq) return;
    n = f.fbq = function () {
      n.callMethod
        ? n.callMethod.apply(n, arguments)
        : n.queue.push(arguments);
    };
    if (!f._fbq) f._fbq = n;
    n.push = n;
    n.loaded = !0;
    n.version = '2.0';
    n.queue = [];
    t = b.createElement(e);
    t.async = !0;
    t.src = v;
    s = b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t, s);
  })(
    window,
    document,
    'script',
    'https://connect.facebook.net/en_US/fbevents.js'
  );
  /* eslint-enable */

  window.fbq('init', pixelId);
  return true;
}

/**
 * Daftar event yang direncanakan:
 * - PageView: ketika pengunjung membuka landing page (/).
 * - ViewContent: ketika pengunjung melihat konten utama.
 * - Lead: ketika formulir nama dan email berhasil divalidasi (/identitas).
 * - CompleteRegistration: ketika hasil kuis berhasil ditampilkan (/hasil).
 *
 * Pastikan tidak pernah mengirim data pribadi (nama/email) di parameter metadata.
 */
export function trackEvent(eventName, metadata = {}, options = {}) {
  const { dedupKey = eventName, allowDuplicate = false } = options;

  if (!allowDuplicate) {
    const tracked = getTrackedEvents();
    if (tracked[dedupKey]) {
      return false;
    }
  }

  // Filter ketat agar data pribadi tidak pernah ikut terkirim
  const safePayload = { ...metadata };
  delete safePayload.nama;
  delete safePayload.name;
  delete safePayload.email;

  const utm = getStoredUTM();
  if (utm) {
    if (utm.utm_source) safePayload.utm_source = utm.utm_source;
    if (utm.utm_medium) safePayload.utm_medium = utm.utm_medium;
    if (utm.utm_campaign) safePayload.utm_campaign = utm.utm_campaign;
  }

  markEventTracked(dedupKey);

  const pixelReady = initMetaPixel();
  if (pixelReady && typeof window.fbq === 'function') {
    window.fbq('track', eventName, safePayload);
  } else if (TRACKING_CONFIG.debugMode) {
    // Log ringan hanya saat development untuk memverifikasi lokasi event tanpa Pixel ID palsu
    // eslint-disable-next-line no-console
    console.info(`[BelajarPas Tracking] ${eventName}`, safePayload);
  }

  return true;
}
