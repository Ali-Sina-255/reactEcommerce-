import { useQuery } from '@tanstack/react-query';
import authApi from '@/api/AuthApi';

const UseGetMeQuery = () => {
  return useQuery({
    queryKey: ['me'],
    queryFn: authApi.getMe,
  });
};

export default UseGetMeQuery;
