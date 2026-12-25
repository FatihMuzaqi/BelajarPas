import { Link } from 'react-router-dom';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand-logo" aria-label="BelajarPas">
              <img
                src="/images/logo-mark.png"
                alt="Logo BelajarPas"
                className="brand-logo-img brand-logo-img--lg"
              />
              <span>
                Belajar<span className="accent">Pas</span>
              </span>
            </Link>
            <p className="footer-desc">
              Platform kuis interaktif untuk membantu siswa SMA/SMK dan mahasiswa
              mengenali kecenderungan gaya belajar Visual, Auditori, dan Kinestetik
              secara sederhana.
            </p>
          </div>

          <div>
            <h4 className="footer-title">Navigasi</h4>
            <ul className="footer-links">
              <li>
                <Link to="/">Beranda</Link>
              </li>
              <li>
                <a href="/#tentang">Tentang</a>
              </li>
              <li>
                <a href="/#cara-kerja">Cara Kerja</a>
              </li>
              <li>
                <Link to="/kuis">Mulai Kuis</Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="footer-title">Gaya Belajar</h4>
            <ul className="footer-links">
              <li>
                <a href="/#gaya-belajar">Visual</a>
              </li>
              <li>
                <a href="/#gaya-belajar">Auditori</a>
              </li>
              <li>
                <a href="/#gaya-belajar">Kinestetik</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {year} BelajarPas. Seluruh hak cipta dilindungi.</p>
          <p>Alat bantu refleksi kebiasaan belajar siswa &amp; mahasiswa.</p>
        </div>
      </div>
    </footer>
  );
}
