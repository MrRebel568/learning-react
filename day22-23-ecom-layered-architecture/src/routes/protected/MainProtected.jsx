import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";
import { removeUsers } from "../../features/auth/state/authSlice";

const MainProtected = () => {
  let { user, isLoading } = useSelector((store) => store.auth);

  if (isLoading) return <h1>Loading state...</h1>;

  if (!user) return <Navigate to={"/"} />;

  return <Outlet />;
};

export default MainProtected;
