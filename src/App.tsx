import React from 'react';
import { AppShell } from './components/AppShell';
import { CloCheckProvider, useCloCheck } from './context/CloCheckContext';
import { CloAnalytics } from './pages/CloAnalytics';
import { HomeDashboard } from './pages/HomeDashboard';
import { InstrumentCheck } from './pages/InstrumentCheck';
import { MarkingStudio } from './pages/MarkingStudio';
import { StudentSubmissions } from './pages/StudentSubmissions';
import { TimelineCourseMap } from './pages/TimelineCourseMap';

const PageRouter: React.FC = () => {
  const { activePage } = useCloCheck();

  switch (activePage) {
    case 'home':
      return <HomeDashboard />;
    case 'timeline':
      return <TimelineCourseMap />;
    case 'instrument':
      return <InstrumentCheck />;
    case 'submissions':
      return <StudentSubmissions />;
    case 'marking':
      return <MarkingStudio />;
    case 'analytics':
      return <CloAnalytics />;
    default:
      return <HomeDashboard />;
  }
};

export function App() {
  return (
    <CloCheckProvider>
      <AppShell>
        <PageRouter />
      </AppShell>
    </CloCheckProvider>
  );
}

export default App;
