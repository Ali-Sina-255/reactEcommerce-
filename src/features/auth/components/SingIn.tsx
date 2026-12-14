import * as React from 'react';

import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import CssBaseline from '@mui/material/CssBaseline';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import Link from '@mui/material/Link';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Stack from '@mui/material/Stack';
import MuiCard from '@mui/material/Card';

import { styled } from '@mui/material/styles';

import { useForm, type SubmitHandler } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';

import ForgotPassword from './ForgotPassword';

import AppTheme from '@/features/shared-theme/AppTheme';
import ColorModeSelect from '@/features/shared-theme/ColorModeSelect';

import { SingInValidateSchema } from '@/features/schema/AuthShema';

import { useAppDispatch } from '@/redux/Hook';
import { toast } from '@/redux/toast/ToastAction';

import useLoginMutation from '../hooks/UseLoginMutation';

// Card styling
const Card = styled(MuiCard)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignSelf: 'center',
  width: '100%',
  padding: theme.spacing(4),
  gap: theme.spacing(2),
  margin: 'auto',

  [theme.breakpoints.up('sm')]: {
    maxWidth: '450px',
  },

  boxShadow:
    'hsla(220, 30%, 5%, 0.05) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.05) 0px 15px 35px -5px',

  ...theme.applyStyles('dark', {
    boxShadow:
      'hsla(220, 30%, 5%, 0.5) 0px 5px 15px 0px, hsla(220, 25%, 10%, 0.08) 0px 15px 35px -5px',
  }),
}));

// Container styling
const SignInContainer = styled(Stack)(({ theme }) => ({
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

interface SignInFormValues {
  email: string;
  password: string;
}

export default function SignIn(props: { disableCustomTheme?: boolean }) {
  const dispatch = useAppDispatch();

  const [open, setOpen] = React.useState(false);

  const mutation = useLoginMutation();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInFormValues>({
    resolver: yupResolver(SingInValidateSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  // Submit handler
  const onSubmit: SubmitHandler<SignInFormValues> = async (data) => {
    try {
      await mutation.mutateAsync({
        email: data.email,
        password: data.password,
      });

      dispatch(toast.success('Login successful'));
    } catch (error: any) {
      console.error('Login error:', error);

      const errorMessage =
        error?.response?.data?.detail || 'Invalid email or password. Please try again.';

      dispatch(toast.error(errorMessage));
    }
  };

  return (
    <AppTheme {...props}>
      <CssBaseline enableColorScheme />

      <SignInContainer direction="column" sx={{ justifyContent: 'space-between' }}>
        <ColorModeSelect
          sx={{
            position: 'fixed',
            top: '1rem',
            right: '1rem',
          }}
        />

        <Card variant="outlined">
          <Typography component="h1" variant="h4">
            Sign in
          </Typography>

          <Box
            component="form"
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            sx={{
              display: 'flex',
              flexDirection: 'column',
              width: '100%',
              gap: 2,
            }}
          >
            {/* Email */}
            <FormControl>
              <FormLabel htmlFor="email">Email</FormLabel>

              <TextField
                {...register('email')}
                id="email"
                type="email"
                placeholder="your@email.com"
                autoComplete="email"
                autoFocus
                required
                fullWidth
                error={!!errors.email}
                helperText={errors.email?.message}
              />
            </FormControl>

            {/* Password */}
            <FormControl>
              <FormLabel htmlFor="password">Password</FormLabel>

              <TextField
                {...register('password')}
                id="password"
                type="password"
                placeholder="••••••"
                autoComplete="current-password"
                required
                fullWidth
                error={!!errors.password}
                helperText={errors.password?.message}
              />
            </FormControl>

            {/* Forgot Password */}
            <ForgotPassword open={open} handleClose={() => setOpen(false)} />

            {/* Submit */}
            <Button type="submit" fullWidth variant="contained" disabled={mutation.isPending}>
              {mutation.isPending ? 'Signing in...' : 'Sign in'}
            </Button>

            {/* Forgot Password Link */}
            <Link
              component="button"
              type="button"
              onClick={() => setOpen(true)}
              variant="body2"
              sx={{ alignSelf: 'center' }}
            >
              Forgot your password?
            </Link>
          </Box>
        </Card>
      </SignInContainer>
    </AppTheme>
  );
}
