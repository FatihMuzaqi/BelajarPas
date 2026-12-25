import { Check } from 'lucide-react';

const HURUF = ['A', 'B', 'C'];

export default function PilihanJawaban({ pilihan, index, selected, onSelect }) {
  const huruf = HURUF[index] || String(index + 1);

  return (
    <button
      type="button"
      className={`option-card ${selected ? 'selected' : ''}`}
      aria-pressed={selected}
      onClick={() => onSelect(pilihan.id)}
    >
      <span className="option-radio" aria-hidden="true">
        {selected && <Check size={14} strokeWidth={3} />}
      </span>
      <div>
        <div className="option-label">Pilihan {huruf}</div>
        <div className="option-text">{pilihan.teks}</div>
      </div>
    </button>
  );
}
