import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import UserRoutes from "./routes/user.Routes.tsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ProductList from "@features/Product/components/ProductList.tsx";
import SingUpPages from "@/features/auth/pages/SingUpPage.tsx";
import SingInPages from "@/features/auth/pages/SingInPage.tsx";
import ForgotPasswordPage from "@features/auth/pages/ForgotPasswordPage.tsx";
import { Provider } from "react-redux";
import { Store } from "@redux/Store.ts";
import Toast from "./components/Toast.tsx";
const router = createBrowserRouter([
  {
    path: "/",
    element: <UserRoutes />,
    children: [{ path: "products", element: <ProductList /> }],
  },
  {
    path: "/sing-up",
    element: <SingUpPages />,
  },

  {
    path: "/sing-in",
    element: <SingInPages />,
  },
  {
    path: "/forgot-password",
    element: <ForgotPasswordPage />,
  },
]);
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={Store}>
      <RouterProvider router={router} />
      <Toast />
    </Provider>
  </StrictMode>,
);
