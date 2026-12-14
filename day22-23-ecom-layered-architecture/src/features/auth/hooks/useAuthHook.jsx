import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { addUsers } from "../state/authSlice";
import { logginUserApi } from "../api/authApi";
import { logginUserAction } from "../state/authAction";

export const useAuth = () => {
  let navigate = useNavigate();
  let dispatch = useDispatch();

  // const [registeredUsers, setRegisteredUsers] = useState(
  //   JSON.parse(localStorage.getItem("registered_users")) || [],
  // );

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onChange",
  });

  const registerForm = (data) => {
    console.log("register", data);
  };

  const loginForm = (data) => {
    try {
      // let response = await logginUserApi(data);
      // dispatch(addUsers(response));
      dispatch(logginUserAction(data));
    } catch (error) {
      console.log("login from api error", error);
    }
  };

  const ValidationError = ({ error }) => {
    if (!error) return;

    return <p className="text-red-600 font-xs">{error.message}</p>;
  };

  return {
    navigate,
    register,
    handleSubmit,
    reset,
    errors,
    registerForm,
    loginForm,
    ValidationError,
  };
};
