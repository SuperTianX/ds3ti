import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useQuizState } from '@/hooks/useQuizState';
import CharacterResultCard from '@/components/CharacterResultCard';
import './ResultPage.css';

export default function ResultPage() {
  const navigate = useNavigate();
  const { state, resetQuiz } = useQuizState();
  const [showResult, setShowResult] = useState(false);

  useEffect(() => {
    // Show result with animation delay
    if (state.result) {
      setTimeout(() => setShowResult(true), 100);
    } else {
      // If no result, redirect to quiz
      navigate('/quiz');
    }
  }, [state.result, navigate]);

  const handleRestart = () => {
    resetQuiz();
    navigate('/quiz');
  };

  const handleHome = () => {
    navigate('/');
  };

  if (!state.result) {
    return null;
  }

  return (
    <div className={`result-page ${showResult ? 'visible' : ''}`}>
      {/* Result header */}
      <div className="result-page-header">
        <h2>你的DS3TI类型</h2>
        <p className="result-page-subtitle">镜中映照出的灵魂真相</p>
      </div>

      {/* Character result card */}
      <CharacterResultCard result={state.result} />

      {/* Actions */}
      <div className="result-actions">
        <button className="btn btn-primary btn-large" onClick={handleRestart}>
          重新传火
        </button>
        <button className="btn btn-large" onClick={handleHome}>
          返回首页
        </button>
      </div>
    </div>
  );
}
