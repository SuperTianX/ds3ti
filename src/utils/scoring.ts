import type { Question, AnswerValue, DimensionScore, QuizResult, DimensionPole } from '@/types';
import { questions } from '@/data/questions';
import { resultTypes } from '@/data/resultTypes';

// Dimension definitions
export const dimensions = [
  {
    key: 'combat' as const,
    label: '战斗风格',
    poles: [
      { key: 'W', label: '战士', icon: '⚔️', description: '倾向于直接、强力的战斗方式' } as DimensionPole,
      { key: 'S', label: '法师', icon: '✨', description: '倾向于策略、远程的战斗方式' } as DimensionPole,
    ],
  },
  {
    key: 'exploration' as const,
    label: '探索倾向',
    poles: [
      { key: 'E', label: '探索者', icon: '🗺️', description: '喜欢探索未知和秘密' } as DimensionPole,
      { key: 'P', label: '朝圣者', icon: '🛤️', description: '专注于目标和使命' } as DimensionPole,
    ],
  },
  {
    key: 'faith' as const,
    label: '信仰倾向',
    poles: [
      { key: 'L', label: '光明', icon: '☀️', description: '相信希望、传统和正义' } as DimensionPole,
      { key: 'D', label: '黑暗', icon: '🌑', description: '接受现实、变革和深渊' } as DimensionPole,
    ],
  },
  {
    key: 'social' as const,
    label: '社交态度',
    poles: [
      { key: 'J', label: '合作', icon: '🤝', description: '喜欢合作和帮助他人' } as DimensionPole,
      { key: 'O', label: '独行', icon: '🚶', description: '偏好独立和自主' } as DimensionPole,
    ],
  },
];

// Calculate dimension scores from answers
export function calculateDimensionScores(
  answers: Map<number, AnswerValue>,
  questionList: Question[] = questions
): DimensionScore[] {
  return dimensions.map((dim) => {
    const dimQuestions = questionList.filter((q) => q.dimension === dim.key);
    
    let leftScore = 0;
    let rightScore = 0;

    dimQuestions.forEach((q) => {
      const answer = answers.get(q.id);
      if (!answer) return;

      if (q.agreeDirection === 'left') {
        // Agreement adds to left pole
        leftScore += answer;
        // Disagreement adds to right pole (reverse scoring)
        rightScore += (8 - answer);
      } else {
        // Agreement adds to right pole
        rightScore += answer;
        // Disagreement adds to left pole (reverse scoring)
        leftScore += (8 - answer);
      }
    });

    const totalScore = leftScore + rightScore;
    const leftPercent = totalScore > 0 ? Math.round((leftScore / totalScore) * 100) : 50;
    const rightPercent = 100 - leftPercent;

    // Determine dominant pole (tie goes to left)
    const dominantPole = leftPercent >= rightPercent ? dim.poles[0] : dim.poles[1];

    return {
      dimension: dim.key,
      dimensionLabel: dim.label,
      leftScore,
      rightScore,
      leftPercent,
      rightPercent,
      leftPole: dim.poles[0],
      rightPole: dim.poles[1],
      dominantPole,
    };
  });
}

// Calculate final result from dimension scores
export function calculateResult(dimensionScores: DimensionScore[]): QuizResult {
  // Build type code
  const typeCode = dimensionScores
    .map((score) => score.dominantPole.key)
    .join('');

  // Look up result type
  const resultType = resultTypes[typeCode];
  
  if (!resultType) {
    // Fallback to first type if somehow invalid
    return { ...resultTypes['WELJ'], dimensionScores };
  }

  // Return result with dimension scores attached
  return {
    ...resultType,
    dimensionScores,
  };
}

// Get percentile description
export function getPercentileDescription(percent: number): string {
  if (percent >= 70) return '极度倾向';
  if (percent >= 60) return '明显倾向';
  if (percent >= 55) return '略微倾向';
  if (percent >= 45) return '相对平衡';
  if (percent >= 40) return '略微倾向';
  return '明显倾向';
}
