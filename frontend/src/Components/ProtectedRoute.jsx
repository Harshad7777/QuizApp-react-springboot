
import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContext";

function ProtectedRoute({ children, role }) {
  const { data } = useContext(AuthContext);

  if (!data) {
    return <Navigate to="/" replace />;
  }

  if (role && data.role?.toUpperCase() !== role) {
    return <Navigate to="/" replace />;
  }

  return children;
}

export default ProtectedRoute;
