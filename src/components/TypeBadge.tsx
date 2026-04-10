import './TypeBadge.css';

interface TypeBadgeProps {
  typeCode: string;
  size?: 'small' | 'medium' | 'large';
}

export default function TypeBadge({ typeCode, size = 'medium' }: TypeBadgeProps) {
  return (
    <div className={`type-badge type-badge-${size}`}>
      {typeCode.split('').map((letter, index) => (
        <span key={index} className="type-letter">
          {letter}
        </span>
      ))}
    </div>
  );
}
