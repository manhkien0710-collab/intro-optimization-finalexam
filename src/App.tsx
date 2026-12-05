import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { useStudyProgress } from './hooks/useStudyProgress';
import { DashboardPage } from './pages/DashboardPage';
import { TheoryPage } from './pages/TheoryPage';
import { LabsPage } from './pages/LabsPage';
import { ExamsPage } from './pages/ExamsPage';
import { ExamDetailPage } from './pages/ExamDetailPage';
import { ExamGeneratorPage } from './pages/ExamGeneratorPage';
import { PracticePage } from './pages/PracticePage';
import { MaterialsPage } from './pages/MaterialsPage';

export const App: React.FC = () => {
  const {
    progress,
    daysRemaining,
    setExamDate,
    toggleRoadmapTask,
    toggleSection,
    saveExamScore,
    markQuizCorrect,
    toggleFlashcardMastered,
  } = useStudyProgress();

  return (
    <HashRouter>
      <Layout
        daysRemaining={daysRemaining}
        examDate={progress.examDate}
        onChangeExamDate={setExamDate}
      >
        <Routes>
          <Route
            path="/"
            element={
              <DashboardPage
                progress={progress}
                daysRemaining={daysRemaining}
                onToggleRoadmapTask={toggleRoadmapTask}
              />
            }
          />
          <Route
            path="/theory"
            element={
              <TheoryPage
                progress={progress}
                onToggleSection={toggleSection}
              />
            }
          />
          <Route
            path="/theory/:chapterId"
            element={
              <TheoryPage
                progress={progress}
                onToggleSection={toggleSection}
              />
            }
          />
          <Route path="/labs" element={<LabsPage />} />
          <Route path="/labs/:labId" element={<LabsPage />} />
          <Route path="/exams" element={<ExamsPage progress={progress} />} />
          <Route path="/exams/generator" element={<ExamGeneratorPage />} />
          <Route
            path="/exams/:examId"
            element={
              <ExamDetailPage
                progress={progress}
                onSaveScore={saveExamScore}
              />
            }
          />
          <Route
            path="/practice"
            element={
              <PracticePage
                progress={progress}
                onMarkQuizCorrect={markQuizCorrect}
                onToggleFlashcard={toggleFlashcardMastered}
              />
            }
          />
          <Route path="/materials" element={<MaterialsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;
