import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpenCheck,
  Brain,
  CheckCircle2,
  Clock,
  Compass,
  Eye,
  Focus,
  Hand,
  Headphones,
  HelpCircle,
  Lightbulb,
  ShieldCheck,
  Sparkles,
  Target,
  TrendingUp,
} from 'lucide-react';
import { trackEvent } from '../utils/tracking';

const MASALAH = [
  {
    icon: BookOpenCheck,
    tone: 'blue',
    judul: 'Sulit memahami materi',
    deskripsi:
      'Sudah membaca berulang kali, tetapi inti pelajaran masih terasa sulit menempel di kepala.',
  },
  {
    icon: Compass,
    tone: 'purple',
    judul: 'Metode belajar kurang sesuai',
    deskripsi:
      'Mengikuti cara belajar teman belum tentu cocok dengan cara otakmu memproses informasi.',
  },
  {
    icon: Focus,
    tone: 'sky',
    judul: 'Mudah kehilangan fokus',
    deskripsi:
      'Cepat bosan atau terdistraksi saat belajar dengan format yang terasa monoton.',
  },
  {
    icon: HelpCircle,
    tone: 'blue',
    judul: 'Bingung menentukan metode belajar',
    deskripsi:
      'Ingin belajar lebih efektif, namun belum tahu teknik mana yang paling pas untuk dicoba.',
  },
];

const MANFAAT = [
  {
    icon: Target,
    tone: 'blue',
    judul: 'Mengenali kecenderungan gaya belajar',
    deskripsi:
      'Dapatkan gambaran jelas apakah kamu lebih condong ke Visual, Auditori, atau Kinestetik.',
  },
  {
    icon: Brain,
    tone: 'purple',
    judul: 'Mengetahui karakteristik belajar',
    deskripsi:
      'Pahami pola yang biasanya membuatmu lebih nyaman saat menyerap materi baru.',
  },
  {
    icon: Lightbulb,
    tone: 'sky',
    judul: 'Mendapatkan tips belajar',
    deskripsi:
      'Terima rekomendasi strategi praktis yang bisa langsung diterapkan saat sekolah atau kuliah.',
  },
  {
    icon: TrendingUp,
    tone: 'purple',
    judul: 'Membantu mengevaluasi kebiasaan belajar',
    deskripsi:
      'Jadikan hasil kuis sebagai bahan refleksi untuk menyusun rutinitas belajar yang lebih terarah.',
  },
];

const GAYA_BELAJAR = [
  {
    id: 'visual',
    judul: 'Visual',
    icon: Eye,
    tone: 'blue',
    ilustrasi: '/images/style-visual.png',
    alt: 'Ilustrasi gaya belajar Visual dengan diagram dan mind map',
    deskripsi:
      'Cenderung memahami informasi melalui gambar, diagram, ilustrasi, warna, dan visualisasi yang terstruktur.',
    tags: ['Mind Map', 'Diagram', 'Catatan Berwarna'],
  },
  {
    id: 'auditori',
    judul: 'Auditori',
    icon: Headphones,
    tone: 'purple',
    ilustrasi: '/images/style-auditory.svg',
    alt: 'Ilustrasi gaya belajar Auditori dengan headphone dan gelombang suara',
    deskripsi:
      'Cenderung memahami informasi melalui suara, diskusi, penjelasan lisan, dan aktivitas mendengarkan.',
    tags: ['Diskusi', 'Podcast', 'Penjelasan Lisan'],
  },
  {
    id: 'kinestetik',
    judul: 'Kinestetik',
    icon: Hand,
    tone: 'sky',
    ilustrasi: '/images/style-kinesthetic.png',
    alt: 'Ilustrasi gaya belajar Kinestetik dengan praktik langsung dan balok geometri',
    deskripsi:
      'Cenderung memahami informasi melalui praktik langsung, eksperimen sederhana, dan keterlibatan aktif.',
    tags: ['Praktik Langsung', 'Eksperimen', 'Simulasi'],
  },
];

const LANGKAH = [
  {
    nomor: '1',
    judul: 'Jawab 8 pertanyaan',
    deskripsi:
      'Pilih jawaban yang paling menggambarkan kebiasaan belajarmu sehari-hari tanpa perlu berpikir terlalu lama.',
  },
  {
    nomor: '2',
    judul: 'Isi nama dan email',
    deskripsi:
      'Lengkapi identitas singkat untuk membuka halaman hasil kuis pribadi selama sesi berlangsung.',
  },
  {
    nomor: '3',
    judul: 'Lihat hasil gaya belajar',
    deskripsi:
      'Dapatkan kategori dominan, distribusi skor ketiga gaya belajar, penjelasan, dan tips praktis.',
  },
];

export default function Beranda() {
  useEffect(() => {
    trackEvent('PageView', { page: 'beranda' });
    trackEvent('ViewContent', { content_name: 'Landing Page BelajarPas' });
  }, []);

  const scrollToTentang = () => {
    const el = document.getElementById('tentang');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero" id="beranda">
        <div className="container hero-grid">
          <div>
            <div className="section-eyebrow">
              <Sparkles size={15} />
              Kuis Interaktif untuk Pelajar &amp; Mahasiswa
            </div>

            <h1 className="hero-title">
              Setiap Orang Punya Cara Belajar Berbeda.{' '}
              <span className="gradient-text">Yuk, Kenali Caramu!</span>
            </h1>

            <p className="hero-desc">
              Jawab 8 pertanyaan sederhana dan temukan kecenderungan gaya belajarmu.
              Dapatkan tips belajar yang sesuai dengan caramu memahami informasi.
            </p>

            <div className="hero-cta-group">
              <Link to="/kuis" className="btn btn-primary btn-lg">
                Mulai Kuis Sekarang
                <ArrowRight size={18} />
              </Link>
              <button
                type="button"
                className="btn btn-secondary btn-lg"
                onClick={scrollToTentang}
              >
                Pelajari Lebih Lanjut
              </button>
            </div>

            <div className="hero-meta">
              <span className="hero-meta-item">
                <Clock size={16} />
                Hanya ±2 menit
              </span>
              <span className="hero-meta-item">
                <CheckCircle2 size={16} />
                8 pertanyaan singkat
              </span>
              <span className="hero-meta-item">
                <ShieldCheck size={16} />
                Tanpa login &amp; gratis
              </span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-card">
              <img
                src="/images/hero-student.png"
                alt="Ilustrasi pelajar sedang belajar menggunakan laptop dan buku"
              />
            </div>

            <div className="hero-float-chip hero-float-chip--top">
              <span className="chip-icon chip-icon--purple">
                <Brain size={17} />
              </span>
              <div>
                <div style={{ fontSize: '0.82rem', lineHeight: 1.2 }}>
                  Visual · Auditori
                </div>
                <div
                  style={{
                    fontSize: '0.74rem',
                    color: '#64748B',
                    fontWeight: 500,
                  }}
                >
                  &amp; Kinestetik
                </div>
              </div>
            </div>

            <div className="hero-float-chip hero-float-chip--bottom">
              <span className="chip-icon chip-icon--blue">
                <Lightbulb size={17} />
              </span>
              <div>
                <div style={{ fontSize: '0.82rem', lineHeight: 1.2 }}>
                  Tips Belajar Personal
                </div>
                <div
                  style={{
                    fontSize: '0.74rem',
                    color: '#64748B',
                    fontWeight: 500,
                  }}
                >
                  Berdasarkan skor 8 soal
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROBLEM SECTION */}
      <section className="section section--white" id="tentang">
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow">Masalah yang Sering Dialami</div>
            <h2>Sudah Belajar Lama, tapi Materi Masih Susah Nempel?</h2>
            <p>
              Banyak siswa SMA/SMK dan mahasiswa mengalami kendala bukan karena kurang
              mampu, melainkan karena metode belajar yang digunakan belum selaras dengan
              kebiasaan memahami informasi.
            </p>
          </div>

          <div className="grid-4">
            {MASALAH.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.judul}
                  className="feature-card feature-card--muted"
                >
                  <div className={`icon-box icon-box--${item.tone}`}>
                    <Icon size={23} />
                  </div>
                  <h3>{item.judul}</h3>
                  <p>{item.deskripsi}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* BENEFITS SECTION */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow section-eyebrow--purple">
              Manfaat BelajarPas
            </div>
            <h2>Apa yang Akan Kamu Dapatkan dari Kuis Ini?</h2>
            <p>
              Dirancang ringkas, berbasis refleksi kebiasaan belajar, dan langsung
              memberi rekomendasi yang mudah diterapkan.
            </p>
          </div>

          <div className="grid-4">
            {MANFAAT.map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.judul} className="feature-card">
                  <div className={`icon-box icon-box--${item.tone}`}>
                    <Icon size={23} />
                  </div>
                  <h3>{item.judul}</h3>
                  <p>{item.deskripsi}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* LEARNING STYLE SECTION */}
      <section className="section section--white" id="gaya-belajar">
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow">Tiga Kategori Utama</div>
            <h2>Kenali 3 Kecenderungan Gaya Belajar</h2>
            <p>
              Setiap orang biasanya memiliki kombinasi dari ketiganya, dengan satu atau
              dua kecenderungan yang lebih menonjol dalam aktivitas belajar sehari-hari.
            </p>
          </div>

          <div className="grid-3">
            {GAYA_BELAJAR.map((gaya) => {
              const Icon = gaya.icon;
              return (
                <article key={gaya.id} className="style-card">
                  <div className="style-card-media">
                    <img src={gaya.ilustrasi} alt={gaya.alt} />
                  </div>
                  <div className="style-card-body">
                    <div className="style-card-head">
                      <span
                        className={`icon-box icon-box--${gaya.tone}`}
                        style={{ marginBottom: 0, width: 42, height: 42 }}
                      >
                        <Icon size={20} />
                      </span>
                      <h3>{gaya.judul}</h3>
                    </div>
                    <p>{gaya.deskripsi}</p>
                    <div className="style-tag-list">
                      {gaya.tags.map((tag) => (
                        <span key={tag} className="style-tag">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section className="section" id="cara-kerja">
        <div className="container">
          <div className="section-header">
            <div className="section-eyebrow section-eyebrow--purple">
              Cara Kerja
            </div>
            <h2>Tiga Langkah Mudah Mengenali Gaya Belajarmu</h2>
            <p>
              Proses cepat tanpa perlu membuat akun atau mengunduh aplikasi tambahan.
            </p>
          </div>

          <div className="steps-grid">
            {LANGKAH.map((step) => (
              <div key={step.nomor} className="step-card">
                <div className="step-number">{step.nomor}</div>
                <h3>{step.judul}</h3>
                <p>{step.deskripsi}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-banner">
            <h2>Sudah Siap Mengenali Gaya Belajarmu?</h2>
            <p>
              Luangkan waktu sekitar 2 menit untuk menjawab 8 pertanyaan sederhana dan
              temukan tips belajar yang cocok untukmu.
            </p>
            <Link to="/kuis" className="btn btn-white btn-lg">
              Mulai Kuis Sekarang
              <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
