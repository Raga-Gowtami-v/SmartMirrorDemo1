import { useState } from 'react';
import { LandingPage } from './pages/LandingPage';
import { AnalysisPage } from './pages/AnalysisPage';

function App() {
  const [currentPage, setCurrentPage] = useState<'landing' | 'analysis'>('landing');

  return (
    <>
      {currentPage === 'landing' && (
        <LandingPage onNavigate={() => setCurrentPage('analysis')} />
      )}
      {currentPage === 'analysis' && (
        <AnalysisPage onNavigate={() => setCurrentPage('landing')} />
      )}
    </>
  );
}

export default App;
