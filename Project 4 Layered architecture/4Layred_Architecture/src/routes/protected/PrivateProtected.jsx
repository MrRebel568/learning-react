import { useSelector } from "react-redux";
import { Navigate, Outlet } from "react-router";

const PrivateProtected = () => {
  const { user, isLoading } = useSelector((store) => store.auth);

  if (isLoading) {
    return <h1>Loading state..</h1>;
  }

  if (user) {
    return <Navigate to={"/main"} />;
  }

  return (
    <div>
      <Outlet />
    </div>
  );
};

export default PrivateProtected;
