import { useState } from 'react';
import Sidebar from './components/Sidebar';
import { Menu } from 'lucide-react';

// Pages
import Home from './pages/Home';
import MyInfo from './pages/MyInfo';
import TeamManagement from './pages/TeamManagement';
import ProjectSetup from './pages/ProjectSetup';
import Hiring from './pages/Hiring';
import Report from './pages/Report';
import Settings from './pages/Settings';

import People from './pages/People';

export default function App() {
  const [currentPage, setCurrentPage] = useState('people');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home />;
      case 'my-info': return <MyInfo />;
      case 'team': return <TeamManagement />;
      case 'project': return <ProjectSetup />;
      case 'hiring': return <Hiring />;
      case 'report': return <Report />;
      case 'settings': return <Settings />;
      case 'people':
      default:
        return (
          <People 
            onToggleMobileMenu={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            showMobileMenu={isMobileMenuOpen}
          />
        );
    }
  };

  return (
    <div className="flex h-screen overflow-hidden bg-[#F8F9FA]">
      {/* Sidebar - Desktop */}
      <Sidebar 
        className="hidden lg:flex"
        currentPage={currentPage} 
        onPageChange={(id) => {
          setCurrentPage(id);
          setIsMobileMenuOpen(false);
        }} 
      />

      {/* Sidebar - Mobile Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-64 bg-sidebar">
            <Sidebar 
              className="flex"
              currentPage={currentPage} 
              onPageChange={(id) => {
                setCurrentPage(id);
                setIsMobileMenuOpen(false);
              }} 
            />
          </div>
        </div>
      )}
      
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Mobile Header for non-people pages */}
        {currentPage !== 'people' && (
          <div className="lg:hidden p-4 bg-white border-b border-gray-100 flex items-center gap-4">
            <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 hover:bg-gray-100 rounded-lg">
              <Menu size={20} />
            </button>
            <h1 className="font-bold text-gray-900 capitalize">{currentPage.replace('-', ' ')}</h1>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-10">
          <div className="max-w-7xl mx-auto">
            {renderPage()}
          </div>
        </div>
      </main>
    </div>
  );
}

