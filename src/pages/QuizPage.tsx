import { useNavigate } from 'react-router-dom';
import { useQuizState } from '@/hooks/useQuizState';
import ProgressBar from '@/components/ProgressBar';
import QuestionCard from '@/components/QuestionCard';
import ScaleSelector from '@/components/ScaleSelector';
import { questions } from '@/data/questions';
import { dimensions } from '@/utils/scoring';
import type { AnswerValue } from '@/types';
import './QuizPage.css';

export default function QuizPage() {
  const navigate = useNavigate();
  const {
    state,
    answerQuestion,
    nextQuestion,
    prevQuestion,
    canGoPrev,
    progress,
    calculateResult,
  } = useQuizState();

  const currentQuestion = questions[state.currentQuestionIndex];
  const currentAnswer = state.answers.get(currentQuestion.id);
  const dimension = dimensions.find((d) => d.key === currentQuestion.dimension);
  const isLastQuestion = state.currentQuestionIndex === questions.length - 1;

  const handleAnswer = (value: AnswerValue) => {
    answerQuestion(currentQuestion.id, value);
  };

  const handleNext = () => {
    if (isLastQuestion) {
      // Calculate result and navigate to result page
      calculateResult();
      navigate('/result');
    } else {
      nextQuestion();
    }
  };

  const handlePrev = () => {
    prevQuestion();
  };

  return (
    <div className="quiz-page">
      <ProgressBar current={progress} total={questions.length} />

      <div className="quiz-content">
        <QuestionCard
          question={currentQuestion}
          dimensionLabel={dimension?.label || ''}
        />

        <ScaleSelector value={currentAnswer} onChange={handleAnswer} />

        <div className="quiz-navigation">
          <button
            className="btn"
            onClick={handlePrev}
            disabled={!canGoPrev}
          >
            ← 上一题
          </button>

          <button
            className="btn btn-primary"
            onClick={handleNext}
            disabled={!currentAnswer}
          >
            {isLastQuestion ? '接受命运 →' : '下一题 →'}
          </button>
        </div>

        <div className="quiz-hint">
          <p>进度已自动保存，可以随时关闭浏览器</p>
        </div>
      </div>
    </div>
  );
}
