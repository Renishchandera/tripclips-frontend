import './App.css'
import Topbar from './components/Topbar';
import Sidebar from './components/SideBar';
import { Outlet } from 'react-router';
import MainContentStyles from './css/MainContentStyles.module.css';
import { Toaster } from 'sonner'; // Add this import
import NavigationProgress from './components/navigation/NavigationProcess';
import PageTransition from './components/navigation/PageTransition';
import { useState } from 'react';
function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [isSidebarHidden, setIsSidebarHidden] = useState(true);

  return (
    <div className="tcd-app bg-background text-primary flex flex-col h-screen">
      <NavigationProgress />
      {/* Toaster should be here at the root level */}
      <Toaster
        position="bottom-right"
        richColors
        closeButton
        duration={4000}
      />
      {/* Top Navigation */}
      <Topbar />

      <div className="flex flex-row flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar className="bg-muted-foreground border-r border-border overflow-y-auto" />

        {/* Main Content Area */}
        <section
          className={`flex-1 overflow-y-auto p-4 ${MainContentStyles["tcdAppMainContent"]}`}
        >
          <PageTransition>

            <Outlet />
          </PageTransition>
          
        </section>
      </div>
    </div>
  )
}

export default App;
