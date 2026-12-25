import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Beranda from './pages/Beranda';
import Kuis from './pages/Kuis';
import Identitas from './pages/Identitas';
import Hasil from './pages/Hasil';
import { captureUTM } from './utils/tracking';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
}

export default function App() {
  useEffect(() => {
    // Tangkap parameter UTM sekali saat aplikasi pertama kali dimuat
    captureUTM();
  }, []);

  return (
    <div className="app-shell">
      <ScrollToTop />
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Beranda />} />
          <Route path="/kuis" element={<Kuis />} />
          <Route path="/identitas" element={<Identitas />} />
          <Route path="/hasil" element={<Hasil />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
