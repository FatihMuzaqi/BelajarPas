import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionLink = (e, sectionId) => {
    e.preventDefault();
    setMenuOpen(false);

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }

    if (sectionId === 'beranda') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link
          to="/"
          className="brand-logo"
          onClick={() => setMenuOpen(false)}
          aria-label="BelajarPas Beranda"
        >
          <img
            src="/images/logo-mark.png"
            alt="Logo BelajarPas"
            className="brand-logo-img"
          />
          <span>
            Belajar<span className="accent">Pas</span>
          </span>
        </Link>

        <nav className="nav-links" aria-label="Navigasi utama">
          <a
            href="#beranda"
            className="nav-link"
            onClick={(e) => handleSectionLink(e, 'beranda')}
          >
            Beranda
          </a>
          <a
            href="#tentang"
            className="nav-link"
            onClick={(e) => handleSectionLink(e, 'tentang')}
          >
            Tentang
          </a>
          <a
            href="#cara-kerja"
            className="nav-link"
            onClick={(e) => handleSectionLink(e, 'cara-kerja')}
          >
            Cara Kerja
          </a>
        </nav>

        <div className="nav-actions">
          <Link to="/kuis" className="btn btn-primary btn-sm">
            Mulai Kuis
            <ArrowRight size={16} />
          </Link>
        </div>

        <button
          type="button"
          className="nav-toggle"
          aria-label={menuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <a
          href="#beranda"
          className="nav-link"
          onClick={(e) => handleSectionLink(e, 'beranda')}
        >
          Beranda
        </a>
        <a
          href="#tentang"
          className="nav-link"
          onClick={(e) => handleSectionLink(e, 'tentang')}
        >
          Tentang
        </a>
        <a
          href="#cara-kerja"
          className="nav-link"
          onClick={(e) => handleSectionLink(e, 'cara-kerja')}
        >
          Cara Kerja
        </a>
        <Link
          to="/kuis"
          className="btn btn-primary btn-full"
          style={{ marginTop: 8 }}
          onClick={() => setMenuOpen(false)}
        >
          Mulai Kuis
          <ArrowRight size={16} />
        </Link>
      </div>
    </header>
  );
}
