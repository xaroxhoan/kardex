import { useAuth } from '../hook/useAuth';
import NavigationBar from '../components/NavigationBar';
import { Outlet } from 'react-router-dom';

const MainLayout = () => {
  useAuth();

  return (
    <>
      <NavigationBar />
      <Outlet />
    </>
  );
};
export default MainLayout;
