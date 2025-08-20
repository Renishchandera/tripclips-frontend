import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter,RouterProvider } from 'react-router';
import ExploreContent from './components/pages/ExploreContent';
import VideoPlayerPage from './components/pages/VideoPlayerPage';
import TrailPage from './components/pages/TrailPage';
import ExplorePageLoader from './lib/loaders/explorePageLoader';
import Login from './components/pages/Login';
import SignUp from './components/pages/Signup';

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: ExploreContent,
        loader: ExplorePageLoader
      },
      { path: "video/:videoid", Component: VideoPlayerPage,
      },
      { path: "trail/:trailId?", Component: TrailPage}
    ],
  },
  {
    path: "/login",
    Component: Login,
  },
    {
    path: "/register",
    Component: SignUp,
  }
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
