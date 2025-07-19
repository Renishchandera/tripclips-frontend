import './App.css'
import Topbar from './components/Topbar';
import Sidebar from './components/SideBar';
import { Button } from '@/components/ui/button';
import MainContentStyles from './css/MainContentStyles.module.css';
import { Outlet } from 'react-router';

function App() {


  return (
    <>
      <div className="tcd-app bg-background text-primary">
        <Topbar />
        <Sidebar />
        <section className={`flex flex-row justify-around flex-wrap ${MainContentStyles["tcdAppMainContent"]} overflow-x-hidden overflow-y-auto'`}>
          {
            <Outlet />
          }
        </section>

      </div>
    </>
  )
}

export default App
