import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter,RouterProvider } from 'react-router';
import ExploreContent from './components/ExploreContent';
import VideoPlayerPage from './components/VideoPlayerPage';
import TrailPage from './components/TrailPage';

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    children: [
      { index: true, Component: ExploreContent },
      { path: "video/:videoid", Component: VideoPlayerPage },
      { path: "trail/:trailId?", Component: TrailPage}
    ],
  },
]);


createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
