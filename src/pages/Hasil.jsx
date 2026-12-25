import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BarChart3,
  CheckCircle2,
  Eye,
  Hand,
  Headphones,
  Home,
  Info,
  Lightbulb,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { KATEGORI_LIST, TOTAL_PERTANYAAN } from '../data/pertanyaan';
import {
  cekSemuaTerjawab,
  DETAIL_KATEGORI,
  formatLabelDominan,
  hitungHasilKuis,
} from '../utils/perhitungan';
import {
  getHasilTersimpan,
  getIdentitas,
  getJawaban,
  resetKuisSession,
  saveHasil,
} from '../utils/session';
import { trackEvent } from '../utils/tracking';

const ICON_MAP = {
  visual: Eye,
  auditori: Headphones,
  kinestetik: Hand,
};

export default function Hasil() {
  const navigate = useNavigate();

  const jawaban = getJawaban();
  const identitas = getIdentitas();
  const semuaTerjawab = cekSemuaTerjawab(jawaban);
  const aksesValid = Boolean(
    semuaTerjawab && identitas?.nama && identitas?.email
  );

  const hasil = useMemo(() => {
    if (!aksesValid) return null;
    const saved = getHasilTersimpan();
    if (saved && saved.totalJawaban === TOTAL_PERTANYAAN) {
      return saved;
    }
    const computed = hitungHasilKuis(jawaban);
    saveHasil(computed);
    return computed;
  }, [aksesValid, jawaban]);

  useEffect(() => {
    if (!semuaTerjawab) {
      navigate('/kuis', { replace: true });
      return;
    }
    if (!identitas?.nama || !identitas?.email) {
      navigate('/identitas', { replace: true });
      return;
    }
    if (hasil) {
      // Event CompleteRegistration dikirim TANPA menyertakan data pribadi (nama/email)
      trackEvent('CompleteRegistration', {
        content_name: 'Hasil Kuis Gaya Belajar',
        dominant_style: hasil.dominan.join('_'),
        result_type: hasil.tipeHasil,
      });
    }
  }, [semuaTerjawab, identitas, hasil, navigate]);

  if (!aksesValid || !hasil) {
    return null;
  }

  const labelDominan = formatLabelDominan(hasil.dominan, hasil.tipeHasil);
  const isTunggal = hasil.tipeHasil === 'tunggal';
  const isSeri = hasil.tipeHasil === 'seri';
  const kategoriUtama = DETAIL_KATEGORI[hasil.dominan[0]];

  const handleUlangi = () => {
    resetKuisSession();
    navigate('/kuis');
  };

  const handleBeranda = () => {
    navigate('/');
  };

  return (
    <section className="flow-page">
      <div className="container result-shell">
        {/* HERO RESULT CARD */}
        <div className="result-hero-card">
          <div>
            <div className="result-greeting">
              <Sparkles size={15} />
              Hasil Gaya Belajarmu
            </div>

            <h1>
              Selamat, {identitas.nama}! Kecenderungan gaya belajarmu adalah:
            </h1>

            <div className="result-category-badge">{labelDominan}</div>

            {isTunggal && (
              <p>{kategoriUtama.deskripsi}</p>
            )}

            {isSeri && (
              <p>
                Skor tertinggimu seimbang antara{' '}
                <strong>{DETAIL_KATEGORI[hasil.dominan[0]].label}</strong> dan{' '}
                <strong>{DETAIL_KATEGORI[hasil.dominan[1]].label}</strong>. Artinya,
                kamu nyaman mengombinasikan kedua pendekatan tersebut saat memahami
                pelajaran.
              </p>
            )}

            {hasil.tipeHasil === 'seimbang' && (
              <p>
                Ketiga gaya belajarmu memiliki skor yang sama kuat. Kamu fleksibel
                menyesuaikan cara belajar dengan jenis materi yang sedang dihadapi.
              </p>
            )}
          </div>

          <div className="result-illustration">
            {isTunggal ? (
              <img
                src={kategoriUtama.ilustrasi}
                alt={`Ilustrasi gaya belajar ${kategoriUtama.label}`}
              />
            ) : (
              <div className="result-illustration-grid">
                {hasil.dominan.map((key) => {
                  const detail = DETAIL_KATEGORI[key];
                  return (
                    <img
                      key={key}
                      src={detail.ilustrasi}
                      alt={`Ilustrasi gaya belajar ${detail.label}`}
                    />
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* SCORE DISTRIBUTION & TIPS */}
        <div className="result-grid">
          <div className="result-panel">
            <h2>
              <BarChart3 size={20} color="#2563EB" />
              Distribusi Skor
            </h2>

            <div className="score-list">
              {KATEGORI_LIST.map((key) => {
                const detail = DETAIL_KATEGORI[key];
                const Icon = ICON_MAP[key];
                const skorItem = hasil.skor[key];
                const persenItem = hasil.persentase[key];
                return (
                  <div key={key}>
                    <div className="score-item-head">
                      <span className="score-item-label">
                        <Icon size={17} color={detail.warna} />
                        {detail.label}
                      </span>
                      <span className="score-item-value">
                        {skorItem} / {TOTAL_PERTANYAAN} ({persenItem}%)
                      </span>
                    </div>
                    <div className="score-bar-track">
                      <div
                        className="score-bar-fill"
                        style={{
                          width: `${persenItem}%`,
                          backgroundColor: detail.warna,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              style={{
                marginTop: 24,
                paddingTop: 18,
                borderTop: '1px solid #E2E8F0',
              }}
            >
              <div
                style={{
                  fontSize: '0.88rem',
                  fontWeight: 600,
                  color: '#0F172A',
                  marginBottom: 8,
                }}
              >
                Karakteristik Utama
              </div>
              <ul className="tips-list">
                {hasil.dominan.flatMap((key) =>
                  DETAIL_KATEGORI[key].karakteristik
                    .slice(0, isTunggal ? 3 : 2)
                    .map((item) => (
                      <li key={`${key}-${item}`}>
                        <CheckCircle2 size={16} />
                        <span>{item}</span>
                      </li>
                    ))
                )}
              </ul>
            </div>
          </div>

          <div className="result-panel">
            <h2>
              <Lightbulb size={20} color="#7C3AED" />
              Tips Belajar yang Disarankan
            </h2>

            {hasil.dominan.map((key) => {
              const detail = DETAIL_KATEGORI[key];
              return (
                <div key={key} className="tips-group">
                  <div
                    className="tips-group-title"
                    style={{ color: detail.warna }}
                  >
                    Strategi untuk Gaya {detail.label}
                  </div>
                  <ul className="tips-list">
                    {detail.tips.map((tip) => (
                      <li key={tip}>
                        <CheckCircle2 size={17} />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        {/* DISCLAIMER */}
        <div className="disclaimer-box" role="note">
          <Info size={20} />
          <p>
            <strong>Catatan:</strong> Hasil ini menggambarkan kecenderungan preferensi
            belajar berdasarkan jawabanmu, bukan diagnosis atau batasan kemampuan
            belajar.
          </p>
        </div>

        {/* ACTIONS */}
        <div className="result-actions">
          <button
            type="button"
            className="btn btn-primary btn-lg"
            onClick={handleUlangi}
          >
            <RotateCcw size={18} />
            Ulangi Kuis
          </button>

          <button
            type="button"
            className="btn btn-secondary btn-lg"
            onClick={handleBeranda}
          >
            <Home size={18} />
            Kembali ke Beranda
          </button>
        </div>
      </div>
    </section>
  );
}
