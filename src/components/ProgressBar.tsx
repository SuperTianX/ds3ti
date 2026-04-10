import './ProgressBar.css';

interface ProgressBarProps {
  current: number;
  total: number;
}

export default function ProgressBar({ current, total }: ProgressBarProps) {
  const percentage = Math.round((current / total) * 100);

  return (
    <div className="progress-bar">
      <div className="progress-bar-container">
        <div
          className="progress-bar-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className="progress-bar-text">
        <span className="progress-current">{current}</span>
        <span className="progress-total">/ {total}</span>
      </div>
    </div>
  );
}
