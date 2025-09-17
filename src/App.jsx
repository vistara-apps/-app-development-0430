import { useState } from 'react';
import { SidebarNav } from './components/SidebarNav';
import { Dashboard } from './components/Dashboard';
import { ContentCalendar } from './components/ContentCalendar';
import { ContentBriefs } from './components/ContentBriefs';
import { Analytics } from './components/Analytics';
import { RepurposeContent } from './components/RepurposeContent';
import { Settings } from './components/Settings';

function App() {
  const [activeSection, setActiveSection] = useState('dashboard');

  const renderActiveSection = () => {
    switch (activeSection) {
      case 'dashboard':
        return <Dashboard />;
      case 'calendar':
        return <ContentCalendar />;
      case 'briefs':
        return <ContentBriefs />;
      case 'analytics':
        return <Analytics />;
      case 'repurpose':
        return <RepurposeContent />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      <div className="flex">
        {/* Sidebar */}
        <SidebarNav 
          activeSection={activeSection} 
          onSectionChange={setActiveSection} 
        />
        
        {/* Main Content */}
        <main className="flex-1 lg:ml-64">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {renderActiveSection()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;