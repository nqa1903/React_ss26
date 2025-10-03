import React from "react";
import { Navigate, Outlet } from "react-router-dom";

export default function PrivateRouter() {
  const isLogin = localStorage.getItem("isLogin") === "true";

  if (!isLogin) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
