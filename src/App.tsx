import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QuizProvider } from '@/hooks/useQuizState';
import SoulFrame from '@/components/layout/SoulFrame';
import HomePage from '@/pages/HomePage';
import QuizPage from '@/pages/QuizPage';
import ResultPage from '@/pages/ResultPage';

export default function App() {
  return (
    <BrowserRouter>
      <QuizProvider>
        <SoulFrame>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="/result" element={<ResultPage />} />
          </Routes>
        </SoulFrame>
      </QuizProvider>
    </BrowserRouter>
  );
}
