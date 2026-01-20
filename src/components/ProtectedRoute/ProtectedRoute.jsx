import React, { useContext } from "react";
import { Navigate } from "react-router-dom";
import { Context } from "../../App";

const ProtectedRoute = ({ children }) => {
  const { isUserAuthenticated } = useContext(Context);

  if (!isUserAuthenticated) {
    return <Navigate to="/sign-in" replace />;
  }

  return children;
};

export default ProtectedRoute;
