import React from "react";
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function AdminRoute({ children }) {
  const token = useSelector((store) => store.auth.token);
  const role = useSelector((store) => store.auth.user?.role);

  if (token === undefined) {
    return <Navigate to="/admin/login" replace />;
  }
  if (role !== "admin") {
    return <Navigate to="/" replace />;
  }
  return <div>{children}</div>;
}
