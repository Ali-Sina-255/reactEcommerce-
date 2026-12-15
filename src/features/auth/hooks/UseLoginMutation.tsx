import authApi from '@/api/AuthApi';

import { useAppDispatch } from '@/redux/Hook';
import { setUser } from '@/redux/user/UserSlice';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';

const useLoginMutation = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: authApi.login,
    onSuccess: async (data) => {
      // Save authentication tokens
      localStorage.setItem('access_token', data.access_token);
      localStorage.setItem('refresh_token', data.refresh_token);

      // Get authenticated user
      const myInfo = await authApi.getMe();
      // Update Redux
      dispatch(
        setUser({
          name: myInfo.name,
          email: myInfo.email,
          password: '',
        }),
      );

      queryClient.setQueryData(['me'], myInfo);
      if (myInfo.role === 'ADMIN') navigate('/admin');
      if (myInfo.role === 'USER') navigate('');
    },
  });
};

export default useLoginMutation;
