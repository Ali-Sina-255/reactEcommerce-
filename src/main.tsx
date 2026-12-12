import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import UserRoutes from './routes/user.Routes.tsx';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import ProductList from '@features/Product/components/ProductList.tsx';
import SingUpPages from '@/features/auth/pages/SingUpPage.tsx';
import SingInPages from '@/features/auth/pages/SingInPage.tsx';
import ForgotPasswordPage from '@features/auth/pages/ForgotPasswordPage.tsx';
import Toast from './components/Toast.tsx';

// React Query
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
// Redux
import { Store } from '@redux/Store.ts';
import { Provider } from 'react-redux';

const router = createBrowserRouter([
  {
    path: '/',
    element: <UserRoutes />,
    children: [{ path: 'products', element: <ProductList /> }],
  },
  {
    path: '/sing-up',
    element: <SingUpPages />,
  },

  {
    path: '/sing-in',
    element: <SingInPages />,
  },
  {
    path: '/forgot-password',
    element: <ForgotPasswordPage />,
  },
]);

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={Store}>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        <Toast />
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </Provider>
  </StrictMode>,
);
