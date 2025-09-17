import { useState } from 'react';
import { 
  Calendar, 
  FileText, 
  BarChart3, 
  Settings, 
  Zap, 
  PlusCircle,
  Menu,
  X
} from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
  { id: 'calendar', label: 'Content Calendar', icon: Calendar },
  { id: 'briefs', label: 'Content Briefs', icon: FileText },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'repurpose', label: 'Repurpose Content', icon: Zap },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export function SidebarNav({ activeSection, onSectionChange }) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleSectionChange = (sectionId) => {
    onSectionChange(sectionId);
    setIsMobileOpen(false);
  };

  return (
    <>
      {/* Mobile menu button */}
      <button
        onClick={() => setIsMobileOpen(!isMobileOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-primary rounded-md border border-border"
      >
        {isMobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Overlay for mobile */}
      {isMobileOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50
        w-64 bg-surface border-r border-border
        transform transition-transform lg:transform-none
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-border">
            <h1 className="text-xl font-bold text-text-primary">ContentSphere</h1>
            <p className="text-sm text-text-secondary mt-1">AI Content Planning</p>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4">
            <ul className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => handleSectionChange(item.id)}
                      className={`
                        w-full flex items-center gap-3 px-3 py-2 rounded-md text-left
                        transition-all hover:bg-primary/50
                        ${activeSection === item.id 
                          ? 'bg-accent text-white' 
                          : 'text-text-secondary hover:text-text-primary'
                        }
                      `}
                    >
                      <Icon size={18} />
                      <span>{item.label}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Quick Action */}
          <div className="p-4 border-t border-border">
            <button
              onClick={() => handleSectionChange('calendar')}
              className="w-full flex items-center gap-2 px-3 py-2 bg-accent text-white rounded-md hover:bg-accent/90 transition-all"
            >
              <PlusCircle size={18} />
              <span>Generate Ideas</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}