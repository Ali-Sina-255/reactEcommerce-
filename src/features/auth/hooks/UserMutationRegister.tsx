import { useMutation } from '@tanstack/react-query';
import authApi from '@/api/AuthApi';
import { useAppDispatch } from '@/redux/Hook';
import { useNavigate } from 'react-router-dom';
import { setUser } from '@/redux/user/UserSlice';
import { toast } from '@/redux/toast/ToastAction';

const UserMutationRegister = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: (data: authPayloadInterface) => {
      return authApi.register(data);
    },

    onSuccess: async (data) => {
      // Save authentication tokens first
      localStorage.setItem('access_token', data.access_token);
      localStorage.setItem('refresh_token', data.refresh_token);

      try {
        // Now the Axios interceptor can attach the access token
        const response = await authApi.getMe();

        dispatch(
          setUser({
            name: response.name,
            email: response.email,
            password: response.password,
          }),
        );

        dispatch(toast.success('Registration was successful'));

        navigate('/products');

        console.log('Current user:', response);
        console.log('Authentication:', data);
      } catch (error) {
        console.error('Failed to fetch current user:', error);
      }
    },

    onError: (error) => {
      console.error(error);
      dispatch(toast.error('Registration was not successful'));
    },
  });
  return mutation;
};

export default UserMutationRegister;
