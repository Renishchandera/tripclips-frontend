import './App.css'
import Topbar from './components/Topbar';
import Sidebar from './components/SideBar';
import { Button } from '@/components/ui/button';
import MainContent from './components/MainContent';

function App() {


  return (
    <>
      <div className="tcd-app bg-background text-primary">
        <Topbar />
        <Sidebar />
        <MainContent/>
      </div>
    </>
  )
}

export default App
