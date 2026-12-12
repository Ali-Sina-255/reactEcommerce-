import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';

import FormLabel from '@mui/material/FormLabel';
import FormControl from '@mui/material/FormControl';

import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import MuiCard from '@mui/material/Card';
import { styled } from '@mui/material/styles';
import AppTheme from '@/features/shared-theme/AppTheme';
import ColorModeSelect from '@/features/shared-theme/ColorModeSelect';
import { useForm, type SubmitHandler } from 'react-hook-form';

import { validateSchema } from '@/features/schema/AuthShema';
import { yupResolver } from '@hookform/resolvers/yup';
import type { IFielsInput } from '../interfaces/AuthInterfaces';
import { useAppDispatch } from '@/redux/Hook';
import { toast } from '@/redux/toast/ToastAction';
import authApi from '@/api/AuthApi';
import { useMutation } from '@tanstack/react-query';
import { setUser } from '@/redux/user/UserSlice';
import { useNavigate } from 'react-router-dom';
const Card = styled(MuiCard)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignSelf: 'center',
  width: '100%',
  padding: theme.spacing(4),
  gap: theme.spacing(2),
  margin: 'auto',
  boxShadow:
    'hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px',
  [theme.breakpoints.up('sm')]: {
    width: '450px',
  },
  ...theme.applyStyles('dark', {
    boxShadow:
      'hsla(220, 30%, 5%, 0.5) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.08) 0px 15px 35px -5px',
  }),
}));

const SignUpContainer = styled(Stack)(({ theme }) => ({
  height: 'calc((1 - var(--template-frame-height, 0)) * 100dvh)',
  minHeight: '100%',
  padding: theme.spacing(2),
  [theme.breakpoints.up('sm')]: {
    padding: theme.spacing(4),
  },
  '&::before': {
    content: '""',
    display: 'block',
    position: 'absolute',
    zIndex: -1,
    inset: 0,
    backgroundImage: 'radial-gradient(ellipse at 50% 50%, hsl(210, 100%, 97%), hsl(0, 0%, 100%))',
    backgroundRepeat: 'no-repeat',
    ...theme.applyStyles('dark', {
      backgroundImage: 'radial-gradient(at 50% 50%, hsla(210, 100%, 16%, 0.5), hsl(220, 30%, 5%))',
    }),
  },
}));

export default function SignUp(props: { disableCustomTheme?: boolean }) {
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

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IFielsInput>({
    resolver: yupResolver(validateSchema),
  });

  const onSubmit: SubmitHandler<IFielsInput> = (data) => {
    mutation.mutate(data);
  };

  return (
    <AppTheme {...props}>
      <CssBaseline enableColorScheme />
      <ColorModeSelect sx={{ position: 'fixed', top: '1rem', right: '1rem' }} />
      <SignUpContainer direction="column" sx={{ justifyContent: 'space-between' }}>
        <Card variant="outlined">
          <Typography
            component="h1"
            variant="h4"
            sx={{ width: '100%', fontSize: 'clamp(2rem, 10vw, 2.15rem)' }}
          >
            Sign up
          </Typography>
          <Box
            component="form"
            onSubmit={handleSubmit(onSubmit)}
            sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}
          >
            <FormControl>
              <FormLabel htmlFor="name">Full name</FormLabel>
              <TextField
                autoComplete="name"
                fullWidth
                id="name"
                placeholder="Jon Snow"
                error={Boolean(errors.name)}
                helperText={errors.name?.message}
                color={errors.name ? 'error' : 'primary'}
                {...register('name')}
              />
            </FormControl>
            <FormControl>
              <FormLabel htmlFor="email">Email</FormLabel>
              <TextField
                fullWidth
                id="email"
                placeholder="your@email.com"
                autoComplete="email"
                variant="outlined"
                error={Boolean(errors.email)}
                helperText={errors.email?.message}
                color={errors.email ? 'error' : 'primary'}
                {...register('email')}
              />
            </FormControl>
            <FormControl>
              <FormLabel htmlFor="password">Password</FormLabel>
              <TextField
                fullWidth
                placeholder="••••••"
                type="password"
                id="password"
                autoComplete="new-password"
                variant="outlined"
                error={Boolean(errors.password)}
                helperText={errors.password?.message}
                {...register('password')}
                color={errors.password ? 'error' : 'primary'}
              />
            </FormControl>

            <Button type="submit" fullWidth variant="contained">
              Sign up
            </Button>
          </Box>
        </Card>
      </SignUpContainer>
    </AppTheme>
  );
}
