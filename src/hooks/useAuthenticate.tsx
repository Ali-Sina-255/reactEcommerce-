import { useEffect } from 'react';
import { useAppDispatch, useAppSelector } from '@/redux/Hook';
import { setUser, clearUser } from '@/redux/user/UserSlice';
import UseGetMeQuery from '@/hooks/UseGetMeQuery';
import { useNavigate } from 'react-router-dom';

const UseAuthenticate = () => {
  const { isLoading, isError, data } = UseGetMeQuery();
  const user = useAppSelector((state) => state.user);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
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

  useEffect(() => {
    if (data && user && user.user.role === 'USER') {
      navigate('/');
    }
  }, [data, navigate, user]);
  return { isLoading, isError };
};

export default UseAuthenticate;
