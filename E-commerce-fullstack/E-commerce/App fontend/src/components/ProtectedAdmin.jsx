import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

export default function ProtectedAdmin({ children }) {
  const { isLoggedIn, user } = useSelector((state) => state.user);

  if (!isLoggedIn || !user) return <Navigate to="/" replace />;
  if (!(user.role === "admin" || user.role === "superadmin")) return <Navigate to="/" replace />;

  return children;
}
