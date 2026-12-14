import { useQuery } from '@tanstack/react-query';
import authApi from '@/api/AuthApi';

const UseGetMeQuery = () => {
  return useQuery({
    queryKey: ['me'],
    queryFn: authApi.getMe,
    retry: false,
  });
};

export default UseGetMeQuery;
