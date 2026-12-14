import { useEffect } from 'react';
import { Navigate, Outlet } from 'react-router-dom';

import { Header } from '@/components/Header';
import UseGetMeQuery from '@/hooks/UseGetMeQuery';
import { useAppDispatch } from '@/redux/Hook';
import { setUser, clearUser } from '@/redux/user/UserSlice';

const UserRoutes = () => {
  const { isLoading, isError, data, error } = UseGetMeQuery();

  const dispatch = useAppDispatch();

  useEffect(() => {
    if (data) {
      dispatch(
        setUser({
          name: data.name,
          email: data.email,
          password: data.password,
        }),
      );
    }

    if (isError) {
      dispatch(clearUser());
    }
  }, [data, isError, dispatch]);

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
