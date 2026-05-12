import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar';
import Dashboard from './pages/Dashboard';
import ReviewQueue from './pages/ReviewQueue';
import ReviewWorkspace from './pages/ReviewWorkspace';
import Evaluation from './pages/Evaluation';
import KnowledgeGaps from './pages/KnowledgeGaps';
import { LanguageProvider } from './contexts/LanguageContext';
import { DemoProvider } from './components/demo/DemoContext';
import DemoOverlay from './components/demo/DemoOverlay';

function App() {
  return (
    <LanguageProvider>
      <Router>
        <DemoProvider>
          <div className="app-layout">
            <Sidebar />
            <div className="main-viewport">
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/queue" element={<ReviewQueue />} />
                <Route path="/review" element={<ReviewWorkspace />} />
                <Route path="/review/:id" element={<ReviewWorkspace />} />
                <Route path="/evaluation" element={<Evaluation />} />
                <Route path="/gaps" element={<KnowledgeGaps />} />
              </Routes>
            </div>
            <DemoOverlay />
          </div>
        </DemoProvider>
      </Router>
    </LanguageProvider>
  );
}

export default App;
