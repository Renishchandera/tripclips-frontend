// In your App.jsx
import './App.css'
import Topbar from './components/Topbar';
import Sidebar from './components/SideBar';
import { Outlet, useLocation } from 'react-router';
import MainContentStyles from './css/MainContentStyles.module.css';
import { Toaster } from 'sonner';
import NavigationProgress from './components/navigation/NavigationProcess';
import PageTransition from './components/navigation/PageTransition';
import { useCallback, useState, useEffect } from 'react';
import ScrollToTop from './components/navigation/ScrollToTop';

function App() {
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.matchMedia('(min-width: 1051px)').matches;
  });

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1051px)');
    
    const handleResize = (e) => {
      setIsSidebarOpen(e.matches);
    };

    mediaQuery.addEventListener('change', handleResize);
    
    return () => {
      mediaQuery.removeEventListener('change', handleResize);
    };
  }, []);

  const toggleSidebar = useCallback(() => {
    setIsSidebarOpen(!isSidebarOpen);
    console.log("Sidebar status:", isSidebarOpen ? "Opened" : "Closed");
  }, [isSidebarOpen]);

  return (
    <div className="tcd-app bg-background text-primary flex flex-col h-screen">
      <NavigationProgress />
      {/* TODO: Fix the scrolling preserved between pages problem */}
      <Toaster
        position="bottom-right"
        richColors
        closeButton
        duration={4000}
      />
      
      <Topbar toggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen}/>

      <div className="flex flex-row flex-1 overflow-hidden">
        <Sidebar toggleSidebar={toggleSidebar} isSidebarOpen={isSidebarOpen} className="bg-muted-foreground border-r border-border overflow-y-auto" />

        <section 
          className={`flex-1 overflow-y-auto p-1 lg:p-4  ${MainContentStyles["tcdAppMainContent"]}`}
        >
          {/* Key prop ensures PageTransition only triggers on route changes */}
          {/* TODO: */}
          {/* <PageTransition key={location.pathname}> */}
            <Outlet />
          {/* </PageTransition> */}
        </section>
      </div>
    </div>
  );
}

export default App;