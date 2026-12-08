import React from "react";
import { Outlet } from "react-router-dom";
import { Header } from "@/components/Header";
const UserRoutes = () => {
  return (
    <div>
      User routes
      <Outlet />
      <Header />
    </div>
  );
};

export default UserRoutes;
