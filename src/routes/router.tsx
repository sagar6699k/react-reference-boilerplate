import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import HomePageLayout from '../pages/home/HomePageLayout';
import AboutPage from '../pages/home/AboutPage';
import ContactPage from '../pages/home/ContactPage';
import GalleryPage from '../pages/home/GalleryPage';
import HomePage from '../pages/home';
import NotFound from '../pages/NotFound';
import SignIn from '../pages/auth/SignIn';
import SignUp from '../pages/auth/SignUp';
import PrivateRoute from './PrivateRoute';
import DashboardLayout from '../pages/dashboard/DashboardLayout';
import DashboardHome from '../pages/dashboard';
import Projects from '../pages/projects/Projects';
import Settings from '../pages/settings/Settings';
import Profile from '../pages/profile/Profile';
import Analytics from '../pages/analytics/Analytics';

const router = createBrowserRouter([
  //Public routes
  {
    path: '/',
    Component: HomePageLayout,
    children: [
      { index: true, Component: HomePage },
      { path: 'about', Component: AboutPage },
      { path: 'contact', Component: ContactPage },
      { path: 'gallery', Component: GalleryPage },
      { path: 'signin', Component: SignIn },
      { path: 'signup', Component: SignUp },
    ],
  },

  // Protected routes
  {
    path: '/dashboard',
    element: (
      <PrivateRoute>
        <DashboardLayout />
      </PrivateRoute>
    ),
    children: [
      { index: true, element: <DashboardHome /> },
      { path: 'projects', element: <Projects /> },
      { path: 'analytics', element: <Analytics /> },
      { path: 'profile', element: <Profile /> },
      { path: 'settings', element: <Settings /> },
    ],
  },

  // Catch-all 404 route (must be last)
  { path: '*', Component: NotFound },
]);

export const AppRouterProvider = () => {
  return <RouterProvider router={router} />;
};
