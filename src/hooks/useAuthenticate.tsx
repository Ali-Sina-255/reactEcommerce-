import { useEffect } from 'react';
import { useAppDispatch } from '@/redux/Hook';
import { setUser, clearUser } from '@/redux/user/UserSlice';
import UseGetMeQuery from '@/hooks/UseGetMeQuery';

const UseAuthenticate = () => {
  const { isLoading, isError, data } = UseGetMeQuery();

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

  return { isLoading, isError };
};

export default UseAuthenticate;
