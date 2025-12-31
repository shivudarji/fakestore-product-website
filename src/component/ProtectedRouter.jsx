// src/components/ProtectedRoute.tsx
import { useContext } from "react";
import { Navigate, Outlet } from "react-router-dom";
import {  useAuth } from "./AuthContext";
const ProtectedRoute = () => {
  // const { isLoggedIn } = useContext(AuthContext);
 const { isLoggedIn } = useAuth();

  return isLoggedIn ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
