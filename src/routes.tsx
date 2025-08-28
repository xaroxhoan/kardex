import { Navigate, useRoutes } from 'react-router-dom';
import Home from './views/Home';
import Info from './views/Info';
import Users from './views/Info/views/Users';
import Units from './views/Info/views/Units';
import Company from './views/Info/views/Company';
import Categories from './views/Info/views/Category';
import Programs from './views/Info/views/Programs';
import Places from './views/Info/views/Place/Places';
import Equipment from './views/Info/views/Equipment';
import Setting from './views/Setting';
import Roles from './views/Info/views/Role/Role';
import MainLayout from './layout/Main';
import LoginGuard from './guards/LoginGurad';
import Offish from './views/Offish';
import Reports from './views/Reports';
import Dashboard from './views/Dashboard';

export const Routes = () => {
  const routes = useRoutes([
    {
      path: 'login',
      element: <LoginGuard />,
    },
    {
      path: 'panel',
      element: <MainLayout />,
      children: [
        {
          path: 'dashboard',
          element: <Dashboard />,
        },
        {
          path: '',
          element: <Home />,
        },
        {
          path: 'offish/:id',
          element: <Offish />,
        },
        {
          path: 'offish/:id/:clone',
          element: <Offish />,
        },
        {
          path: 'reports',
          element: <Reports />,
        },
        {
          path: 'info',
          element: <Info />,
          children: [
            {
              index: true,
              element: <Navigate to="/panel/info/units" />,
            },
            {
              path: 'users',
              element: <Users />,
            },
            {
              path: 'units',
              element: <Units />,
            },
            {
              path: 'companies',
              element: <Company />,
            },
            {
              path: 'categories',
              element: <Categories />,
            },
            {
              path: 'programs',
              element: <Programs />,
            },
            {
              path: 'places',
              element: <Places />,
            },
            {
              path: 'equipments',
              element: <Equipment />,
            },
            {
              path: 'roles',
              element: <Roles />,
            },
          ],
        },
        {
          path: 'settings',
          element: <Setting />,
        },
      ],
    },
    {
      path: '*',
      element: <Navigate to="/login" />,
    },
  ]);

  return routes;
};
