import authApi from '@/api/AuthApi';
import { useAppDispatch } from '@/redux/Hook';
import { setUser } from '@/redux/user/UserSlice';
import { useMutation } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';

const useLoginMutation = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const mutation = useMutation({
    mutationFn: authApi.login,
    onSuccess: async (data) => {
      console.log(data);
      const myInfo = await authApi.getMe();
      dispatch(setUser({ name: myInfo.name, email: myInfo.email, password: myInfo.password }));

      navigate('/products');
    },

    onError(error) {
      console.log(error);
    },
  });
  return mutation;
};
export default useLoginMutation;
