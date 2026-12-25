import { resetQuizTrackingEvents } from './tracking';

const KEYS = {
  jawaban: 'belajarpas_jawaban',
  identitas: 'belajarpas_identitas',
  hasil: 'belajarpas_hasil',
  indexKuis: 'belajarpas_index_kuis',
};

function safeRead(key, fallback) {
  try {
    const raw = sessionStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function safeWrite(key, value) {
  try {
    sessionStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Abaikan jika sessionStorage tidak tersedia
  }
}

export function getJawaban() {
  return safeRead(KEYS.jawaban, {});
}

export function saveJawaban(jawabanMap) {
  safeWrite(KEYS.jawaban, jawabanMap);
}

export function getIndexKuis() {
  const val = safeRead(KEYS.indexKuis, 0);
  return typeof val === 'number' && val >= 0 ? val : 0;
}

export function saveIndexKuis(index) {
  safeWrite(KEYS.indexKuis, index);
}

export function getIdentitas() {
  return safeRead(KEYS.identitas, null);
}

export function saveIdentitas(identitas) {
  safeWrite(KEYS.identitas, {
    nama: identitas.nama.trim(),
    email: identitas.email.trim(),
  });
}

export function getHasilTersimpan() {
  return safeRead(KEYS.hasil, null);
}

export function saveHasil(hasil) {
  safeWrite(KEYS.hasil, hasil);
}

/**
 * Menghapus jawaban, identitas, posisi pertanyaan, dan hasil kuis sebelumnya.
 * Data UTM dipertahankan agar atribusi kampanye selama sesi tetap utuh.
 */
export function resetKuisSession() {
  try {
    sessionStorage.removeItem(KEYS.jawaban);
    sessionStorage.removeItem(KEYS.identitas);
    sessionStorage.removeItem(KEYS.hasil);
    sessionStorage.removeItem(KEYS.indexKuis);
    resetQuizTrackingEvents();
  } catch {
    // Abaikan jika sessionStorage tidak tersedia
  }
}
