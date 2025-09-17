import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter,RouterProvider } from 'react-router';
import ExploreContent from './components/pages/ExploreContent';
import VideoPlayerPage from './components/pages/VideoPlayerPage';
import TrailPage from './components/pages/TrailPage';
import ExplorePageLoader from './lib/loaders/explorePageLoader';
import VideoPlayerPageLoader from './lib/loaders/videoPlayerPageLoader';
import Login from './components/pages/Login';
import SignUp from './components/pages/Signup';
import PrivateRoute from './components/security/PrivateRoute';
import Logout from './components/pages/Logout';
import SubscriptionsPage from './components/pages/SubscriptionsPage';
import SavedVideosPage from './components/pages/SavedVideosPage';
import UserTrailPage from './components/pages/UserTrailPage';
import ItinerariesPage from './components/pages/ItinerariesPage';
import SettingsPage from './components/pages/SettingsPage';
import UploadPage from './components/pages/UploadPage';
import ErrorPage from './components/ErrorPage';
import { ThemeProvider } from './components/Settings/ThemeProvider';

const router = createBrowserRouter([
  {
    path: "/",
    element: <PrivateRoute> <App/></PrivateRoute>,
    children: [
      { index: true, element: <ExploreContent/>,
        loader: ExplorePageLoader
      },
      { path: "video/:videoid", Component: VideoPlayerPage,
        loader: VideoPlayerPageLoader,
        errorElement: <ErrorPage/>
      },
      { path: "trail/:trailId?", Component: TrailPage},
      {path: "subscriptions", Component: SubscriptionsPage},
      {path: "saved", Component: SavedVideosPage},
      {path: "my-trail", Component: UserTrailPage},
      {path: "iteneraries", Component: ItinerariesPage},
      {path: "settings", Component: SettingsPage},
      {path: "upload", Component: UploadPage}
    ],
       errorElement : <ErrorPage/>
  },
  {
    path: "/login",
    Component: Login,
  },
    {
    path: "/register",
    Component: SignUp,
  },
   {
    path: "/logout",
    element: <Logout/>
  },

]);


createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <ThemeProvider>    <RouterProvider router={router} /></ThemeProvider>

  // </StrictMode>,
)
