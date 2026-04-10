import type { Question } from '@/types';
import './QuestionCard.css';

interface QuestionCardProps {
  question: Question;
  dimensionLabel: string;
}

export default function QuestionCard({ question, dimensionLabel }: QuestionCardProps) {
  return (
    <div className="question-card">
      <div className="question-dimension">{dimensionLabel}</div>
      <h3 className="question-text">{question.text}</h3>
      {question.loreHint && (
        <p className="question-lore">{question.loreHint}</p>
      )}
    </div>
  );
}
