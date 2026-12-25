import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { PERTANYAAN, TOTAL_PERTANYAAN } from '../data/pertanyaan';
import ProgressBar from '../components/ProgressBar';
import PilihanJawaban from '../components/PilihanJawaban';
import {
  getIndexKuis,
  getJawaban,
  saveIndexKuis,
  saveJawaban,
} from '../utils/session';

export default function Kuis() {
  const navigate = useNavigate();

  const [jawaban, setJawaban] = useState(() => getJawaban());
  const [currentIndex, setCurrentIndex] = useState(() => {
    const saved = getIndexKuis();
    return Math.min(saved, TOTAL_PERTANYAAN - 1);
  });
  const [error, setError] = useState('');

  const pertanyaanAktif = PERTANYAAN[currentIndex];
  const pilihanTerpilih = jawaban[pertanyaanAktif.id] || '';
  const isTerakhir = currentIndex === TOTAL_PERTANYAAN - 1;

  useEffect(() => {
    saveIndexKuis(currentIndex);
  }, [currentIndex]);

  const handleSelect = (idPilihan) => {
    const updated = {
      ...jawaban,
      [pertanyaanAktif.id]: idPilihan,
    };
    setJawaban(updated);
    saveJawaban(updated);
    if (error) setError('');
  };

  const handleKembali = () => {
    if (currentIndex === 0) return;
    setError('');
    setCurrentIndex((prev) => prev - 1);
  };

  const handleSelanjutnya = () => {
    if (!pilihanTerpilih) {
      setError('Pilih salah satu jawaban terlebih dahulu sebelum melanjutkan.');
      return;
    }

    setError('');

    if (isTerakhir) {
      navigate('/identitas');
      return;
    }

    setCurrentIndex((prev) => prev + 1);
  };

  const handleJumpDot = (targetIndex) => {
    // Izinkan lompat ke soal yang sudah terjawab atau soal tepat setelah soal terakhir yang terjawab
    const targetId = PERTANYAAN[targetIndex].id;
    const isAnswered = Boolean(jawaban[targetId]);
    if (isAnswered || targetIndex <= currentIndex) {
      setError('');
      setCurrentIndex(targetIndex);
    }
  };

  return (
    <section className="flow-page">
      <div className="container quiz-shell">
        <div className="quiz-card">
          <ProgressBar current={currentIndex + 1} total={TOTAL_PERTANYAAN} />

          <div key={pertanyaanAktif.id} className="question-stage">
            <h1 className="question-title">{pertanyaanAktif.pertanyaan}</h1>
            <p className="question-hint">
              Pilih satu jawaban yang paling sesuai dengan kebiasaan belajarmu.
            </p>

            <div className="options-list" role="group" aria-label="Pilihan jawaban">
              {pertanyaanAktif.pilihan.map((pilihan, idx) => (
                <PilihanJawaban
                  key={pilihan.id}
                  pilihan={pilihan}
                  index={idx}
                  selected={pilihanTerpilih === pilihan.id}
                  onSelect={handleSelect}
                />
              ))}
            </div>
          </div>

          {error && (
            <div className="quiz-error" role="alert">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <div className="quiz-nav">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={handleKembali}
              disabled={currentIndex === 0}
            >
              <ArrowLeft size={17} />
              Kembali
            </button>

            <button
              type="button"
              className="btn btn-primary"
              onClick={handleSelanjutnya}
            >
              {isTerakhir ? (
                <>
                  Lanjut ke Identitas
                  <CheckCircle2 size={17} />
                </>
              ) : (
                <>
                  Selanjutnya
                  <ArrowRight size={17} />
                </>
              )}
            </button>
          </div>

          <div className="quiz-dots" aria-label="Navigasi nomor pertanyaan">
            {PERTANYAAN.map((item, idx) => {
              const answered = Boolean(jawaban[item.id]);
              const active = idx === currentIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`quiz-dot ${answered ? 'answered' : ''} ${
                    active ? 'active' : ''
                  }`}
                  aria-label={`Pertanyaan ${idx + 1}${
                    answered ? ' (sudah dijawab)' : ''
                  }`}
                  onClick={() => handleJumpDot(idx)}
                  disabled={!answered && idx > currentIndex}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
