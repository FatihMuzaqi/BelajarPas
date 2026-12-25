import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Mail,
  ShieldCheck,
  User,
  UserCheck,
} from 'lucide-react';
import { cekSemuaTerjawab, hitungHasilKuis } from '../utils/perhitungan';
import {
  getIdentitas,
  getJawaban,
  saveHasil,
  saveIdentitas,
} from '../utils/session';
import { trackEvent } from '../utils/tracking';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function Identitas() {
  const navigate = useNavigate();

  const [jawaban] = useState(() => getJawaban());
  const semuaTerjawab = cekSemuaTerjawab(jawaban);

  const [nama, setNama] = useState(() => getIdentitas()?.nama || '');
  const [email, setEmail] = useState(() => getIdentitas()?.email || '');
  const [errors, setErrors] = useState({ nama: '', email: '' });

  useEffect(() => {
    if (!semuaTerjawab) {
      navigate('/kuis', { replace: true });
    }
  }, [semuaTerjawab, navigate]);

  const validate = () => {
    const nextErrors = { nama: '', email: '' };
    const trimmedNama = nama.trim();
    const trimmedEmail = email.trim();

    if (!trimmedNama) {
      nextErrors.nama = 'Nama lengkap wajib diisi.';
    } else if (trimmedNama.length < 2) {
      nextErrors.nama = 'Nama lengkap minimal terdiri dari 2 karakter.';
    }

    if (!trimmedEmail) {
      nextErrors.email = 'Alamat email wajib diisi.';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Format email tidak valid. Contoh: nama@email.com';
    }

    setErrors(nextErrors);
    return !nextErrors.nama && !nextErrors.email;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!semuaTerjawab) {
      navigate('/kuis', { replace: true });
      return;
    }

    if (!validate()) return;

    saveIdentitas({ nama, email });
    const hasil = hitungHasilKuis(jawaban);
    saveHasil(hasil);

    // Event Lead dikirim TANPA menyertakan nama atau email pengguna
    trackEvent('Lead', {
      content_name: 'Formulir Identitas BelajarPas',
      total_questions: hasil.totalJawaban,
    });

    navigate('/hasil');
  };

  if (!semuaTerjawab) {
    return null;
  }

  return (
    <section className="flow-page">
      <div className="container identity-shell">
        <div className="identity-card">
          <div className="identity-icon">
            <UserCheck size={28} />
          </div>

          <h1>Sedikit Lagi, Hasilmu Siap!</h1>
          <p>
            Lengkapi informasi berikut untuk melihat hasil kuis gaya belajarmu.
          </p>

          <form onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="nama" className="form-label">
                Nama lengkap
              </label>
              <div className="input-wrapper">
                <User size={18} className="input-icon" />
                <input
                  id="nama"
                  name="nama"
                  type="text"
                  autoComplete="name"
                  placeholder="Contoh: Ahmad Fauzan"
                  className={`form-input ${errors.nama ? 'invalid' : ''}`}
                  value={nama}
                  onChange={(e) => {
                    setNama(e.target.value);
                    if (errors.nama) setErrors((prev) => ({ ...prev, nama: '' }));
                  }}
                />
              </div>
              {errors.nama && (
                <div className="field-error" role="alert">
                  <AlertCircle size={14} />
                  <span>{errors.nama}</span>
                </div>
              )}
            </div>

            <div className="form-group">
              <label htmlFor="email" className="form-label">
                Alamat email
              </label>
              <div className="input-wrapper">
                <Mail size={18} className="input-icon" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="contoh@email.com"
                  className={`form-input ${errors.email ? 'invalid' : ''}`}
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
                  }}
                />
              </div>
              {errors.email && (
                <div className="field-error" role="alert">
                  <AlertCircle size={14} />
                  <span>{errors.email}</span>
                </div>
              )}
            </div>

            <button type="submit" className="btn btn-primary btn-lg btn-full">
              Lihat Hasil Saya
              <ArrowRight size={18} />
            </button>

            <button
              type="button"
              className="btn btn-secondary btn-full"
              style={{ marginTop: 12 }}
              onClick={() => navigate('/kuis')}
            >
              <ArrowLeft size={16} />
              Kembali ke Pertanyaan
            </button>
          </form>

          <div className="privacy-note">
            <ShieldCheck size={18} />
            <span>
              Nama dan email hanya digunakan sementara di browser untuk menampilkan
              hasil kuis selama sesi aktif. Data tidak dikirim ke server atau pihak
              eksternal.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
