import type { AnswerValue } from '@/types';
import './ScaleSelector.css';

interface ScaleSelectorProps {
  value: AnswerValue | undefined;
  onChange: (value: AnswerValue) => void;
}

const scaleLabels = [
  '非常不同意',
  '不同意',
  '略微不同意',
  '中立',
  '略微同意',
  '同意',
  '非常同意',
];

export default function ScaleSelector({ value, onChange }: ScaleSelectorProps) {
  return (
    <div className="scale-selector">
      <div className="scale-options">
        {([1, 2, 3, 4, 5, 6, 7] as AnswerValue[]).map((option) => (
          <button
            key={option}
            className={`scale-option ${value === option ? 'selected' : ''}`}
            onClick={() => onChange(option)}
            aria-label={scaleLabels[option - 1]}
          >
            <span className="scale-dot" />
            <span className="scale-label">{scaleLabels[option - 1]}</span>
          </button>
        ))}
      </div>
      <div className="scale-endpoints">
        <span className="scale-endpoint">非常不同意</span>
        <span className="scale-endpoint">非常同意</span>
      </div>
    </div>
  );
}
