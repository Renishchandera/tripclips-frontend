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
import ItineraryDetailPage from './components/pages/ItineraryDetailPage';
import EditItineraryPage from './components/pages/EditItineraryPage';
import { Component } from 'lucide-react';
import PlacePage from './components/pages/PlacePage';
import SearchResultsPage from './components/pages/SearchResultsPage';
import ExplorePlacesPage from './components/pages/ExplorePlacesPages';

const router = createBrowserRouter([
  {
    path: "/",
    element: <PrivateRoute> <App/></PrivateRoute>,
    children: [
      { index: true, element: <ExploreContent/>,
        loader: ExplorePageLoader
      },
      {
        path: "search", element: <SearchResultsPage/>,
      }
      ,
      { path: "video/:videoid", Component: VideoPlayerPage,
        loader: VideoPlayerPageLoader,
        errorElement: <ErrorPage/>
      },
      { path: "trail/:trailId",
         Component: TrailPage,
        errorElement: <ErrorPage/>
        },
      {path: "subscriptions", Component: SubscriptionsPage},
      {path: "saved", Component: SavedVideosPage},
      {path: "my-trail", Component: UserTrailPage},
      {
        path: "itineraries",
        children: [
          {
            index: true,
            Component: ItinerariesPage
          },
          {
            path: ":id",
            Component: ItineraryDetailPage
          },
          {
            path: ":id/edit",
            Component: EditItineraryPage
          }
        ]
      },
      {path: "places",
        children: [
         // {index: true, Component: ExlorePlacesPage},
         {index: true, Component: ExplorePlacesPage},
          {path: ":placeId", Component: PlacePage}
        ],
        errorElement: <ErrorPage/>

      }
      ,
      {path: "settings", Component: SettingsPage},
      {path: "upload", Component: UploadPage}
    ]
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
  {
    path: "*",
    element: <ErrorPage/>
  },

]);


createRoot(document.getElementById('root')).render(
  // <StrictMode>
    <ThemeProvider>    <RouterProvider router={router} /></ThemeProvider>

  // </StrictMode>,
)
