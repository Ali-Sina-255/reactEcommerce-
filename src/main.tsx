import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import UserRoutes from './routes/userRoutes.tsx';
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
import AdminRoute from '@/routes/adminRoute.tsx';
import Dashboard from '@/components/dashboard.tsx';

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
    path: 'sign-in',
    element: <SingInPages />,
  },
  {
    path: '/admin',
    element: <AdminRoute />,
    children: [{ index: true, element: <Dashboard /> }],
  },
]);

const queryClient = new QueryClient();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={Store}>
      <QueryClientProvider client={queryClient}>
        <Toast />
        <RouterProvider router={router} />
        <ReactQueryDevtools initialIsOpen={false} />
      </QueryClientProvider>
    </Provider>
  </StrictMode>,
);
