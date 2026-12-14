import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '@/components/Header';
import UseGetMeQuery from '@/hooks/UseGetMeQuery';

const UserRoutes = () => {
  const { isloading, erorr, data } = UseGetMeQuery();
  useEffect(() => {}, []);

  if (isLoading) return <p>is loading...</p>;
  if (error) return <p>... errors</p>;
  return (
    <div>
      User routes
      <Outlet />
      <Header />
    </div>
  );
};

export default UserRoutes;
