export default function ProgressBar({ current, total }) {
  const safeTotal = total > 0 ? total : 1;
  const percentage = Math.round((current / safeTotal) * 100);

  return (
    <div className="progress-wrapper">
      <div className="progress-meta">
        <span>
          Pertanyaan <strong>{current}</strong> dari <strong>{total}</strong>
        </span>
        <span className="progress-badge">{percentage}% selesai</span>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Progres kuis ${percentage} persen`}
      >
        <div
          className="progress-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
