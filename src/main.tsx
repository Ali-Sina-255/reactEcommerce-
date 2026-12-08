import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import UserRoutes from "./routes/user.Routes.tsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import ProductList from "./features/Product/components/ProductList.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: <UserRoutes />,
    children: [{ path: "products", element: <ProductList /> }],
  },
]);
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
