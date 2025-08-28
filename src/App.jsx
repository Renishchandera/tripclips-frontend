import './App.css'
import Topbar from './components/Topbar';
import Sidebar from './components/SideBar';
import { Outlet } from 'react-router';
import MainContentStyles from './css/MainContentStyles.module.css';

function App() {
  return (
    <div className="tcd-app bg-background text-primary flex flex-col h-screen">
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
