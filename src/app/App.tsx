import { Route, Routes } from 'react-router-dom';
import { Layout } from '../components/Layout';
import { CategorySelectPage } from '../pages/CategorySelectPage';
import { HomePage } from '../pages/HomePage';
import { NotFoundPage } from '../pages/NotFoundPage';
import { QuizPage } from '../pages/QuizPage';

export function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/categories" element={<CategorySelectPage />} />
        <Route path="/quiz/:categoryId/:quizType" element={<QuizPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}
