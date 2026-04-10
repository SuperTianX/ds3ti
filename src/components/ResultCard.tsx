import type { QuizResult } from '@/types';
import TypeBadge from './TypeBadge';
import './ResultCard.css';

interface ResultCardProps {
  result: QuizResult;
}

export default function ResultCard({ result }: ResultCardProps) {
  return (
    <div className="result-card">
      {/* Type header */}
      <div className="result-header">
        <TypeBadge typeCode={result.typeCode} size="large" />
        <h2 className="result-type-name">{result.typeName}</h2>
        <p className="result-type-name-en">{result.typeNameEn}</p>
        <p className="result-title">{result.title}</p>
      </div>

      {/* Description */}
      <div className="result-description">
        <p>{result.description}</p>
      </div>

      {/* Dimension scores */}
      <div className="result-dimensions">
        <h3>维度分析</h3>
        {result.dimensionScores.map((score) => (
          <div key={score.dimension} className="dimension-bar">
            <div className="dimension-labels">
              <span className={score.leftPole.key === score.dominantPole.key ? 'dominant' : ''}>
                {score.leftPole.label}
              </span>
              <span className={score.rightPole.key === score.dominantPole.key ? 'dominant' : ''}>
                {score.rightPole.label}
              </span>
            </div>
            <div className="dimension-bar-container">
              <div
                className="dimension-bar-left"
                style={{ width: `${score.leftPercent}%` }}
              />
              <div className="dimension-percent">
                {Math.max(score.leftPercent, score.rightPercent)}%
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Strengths and Weaknesses */}
      <div className="result-traits">
        <div className="traits-section">
          <h3>优势</h3>
          <ul className="traits-list">
            {result.strengths.map((strength, index) => (
              <li key={index}>{strength}</li>
            ))}
          </ul>
        </div>
        <div className="traits-section">
          <h3>弱点</h3>
          <ul className="traits-list traits-list-weakness">
            {result.weaknesses.map((weakness, index) => (
              <li key={index}>{weakness}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Matched Characters */}
      <div className="result-characters">
        <h3>相似角色</h3>
        <div className="characters-grid">
          {result.matchedCharacters.map((character, index) => (
            <div key={index} className="character-card">
              <h4>{character.name}</h4>
              <p className="character-name-en">{character.nameEn}</p>
              <p className="character-description">{character.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
