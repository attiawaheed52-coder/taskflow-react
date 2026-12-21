import { Navigate } from "react-router-dom";

function AuthGuard({ children }) {
  const token = localStorage.getItem("token");
  const user = localStorage.getItem("user");

  if (!token || !user) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

export default AuthGuard;
