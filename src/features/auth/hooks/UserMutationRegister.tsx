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
    mutationFn: (data: authPayloadInterface) => authApi.register(data),

    onSuccess: async (data) => {
      try {
        // Save authentication tokens
        localStorage.setItem('access_token', data.access_token);
        localStorage.setItem('refresh_token', data.refresh_token);

        // Fetch authenticated user
        const response = await authApi.getMe();

        // Update Redux state
        dispatch(
          setUser({
            name: response.name,
            email: response.email,
            password: '',
            role: response.role,
          }),
        );

        dispatch(toast.success('Registration was successful'));

        navigate('/products');
      } catch (error) {
        console.error('Registration authentication failed:', error);

        // Remove tokens if authentication setup fails
        localStorage.removeItem('access_token');
        localStorage.removeItem('refresh_token');

        dispatch(toast.error('Failed to authenticate after registration'));
      }
    },

    onError: (error) => {
      console.error(error);
      dispatch(toast.error(error.message));
    },
  });

  return mutation;
};

export default UserMutationRegister;
