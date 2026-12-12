import React, { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '@/components/Header';
import { useQuery } from '@tanstack/react-query';
import authApi from '@/api/AuthApi';

const UserRoutes = () => {
  const { isLoading, error, data } = useQuery({
    queryKey: ['me'],
    queryFn: authApi.getMe,
  });

  useEffect(() => {}, []);

  if (isLoading) return <p>is loading...</p>;
  return (
    <div>
      User routes
      <Outlet />
      <Header />
    </div>
  );
};

export default UserRoutes;
