import { Navigate, Outlet } from 'react-router-dom';

import { Header } from '@/components/Header';
import UseAuthenticate from '@/hooks/useAuthenticate';

const UserRoutes = () => {
  const { isLoading, isError } = UseAuthenticate();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (isError) {
    return <Navigate to="/sign-in" replace />;
  }

  return (
    <div>
      <Header />
      <Outlet />
    </div>
  );
};

export default UserRoutes;
