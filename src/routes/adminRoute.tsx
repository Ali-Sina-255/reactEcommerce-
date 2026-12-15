import UseAuthenticate from '@/hooks/useAuthenticate';
import { Navigate, Outlet } from 'react-router-dom';

const AdminRoute = () => {
  const { isLoading, isError } = UseAuthenticate();

  if (isLoading) {
    return <p>Loading...</p>;
  }

  if (isError) {
    return <Navigate to="/admin" replace />;
  }

  return (
    <div>
      <Outlet />
    </div>
  );
};

export default AdminRoute;
