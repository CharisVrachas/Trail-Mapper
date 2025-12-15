import React from "react";
import { Redirect } from "react-router-dom";

const ProtectedAdminRoute = ({ children }) => {
  const isAdmin = localStorage.getItem("isAdmin") === "true";

  return isAdmin ? children : <Redirect to="/adminlogin" />;
};

export default ProtectedAdminRoute;