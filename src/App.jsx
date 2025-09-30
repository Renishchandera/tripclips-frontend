import './App.css'
import Topbar from './components/Topbar';
import Sidebar from './components/SideBar';
import { Outlet } from 'react-router';
import MainContentStyles from './css/MainContentStyles.module.css';
import { Toaster } from 'sonner'; // Add this import


function App() {
  return (
    <div className="tcd-app bg-background text-primary flex flex-col h-screen">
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
        <Sidebar className="w-60 bg-muted-foreground border-r border-border overflow-y-auto" />

        {/* Main Content Area */}
        <section
          className={`flex-1 overflow-y-auto p-4 ${MainContentStyles["tcdAppMainContent"]}`}
        >
          <Outlet />
        </section>
      </div>
    </div>
  )
}

export default App;
