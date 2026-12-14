import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router";
import { addUser } from "../features/authSlice";

export const useAuth = () => {
  let navigate = useNavigate();
  const [registredUsers, setRegistredUsers] = useState(
    JSON.parse(localStorage.getItem("registred_Users")) || [],
  );
  let dispatch = useDispatch();

  let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const registerForm = (data) => {
    let arr = [...registredUsers, data];
    setRegistredUsers(arr);
    dispatch(addUser(arr));
    localStorage.setItem("registred_Users", JSON.stringify(arr));
    localStorage.setItem("logged_user", JSON.stringify(arr));
    navigate("/main");
    reset();
  };
  const loginForm = (data) => {
    const isLoggedUser = registredUsers.find((val) => {
      return val.email === data.email && val.password === data.password;
    });

    if (isLoggedUser) {
      dispatch(addUser(isLoggedUser));
      localStorage.setItem("logged_user", JSON.stringify(isLoggedUser));
      navigate("/main");
      reset;
    } else {
      reset();
    }
  };

  return {
    navigate,
    register,
    handleSubmit,
    reset,
    errors,
    registerForm,
    loginForm,
  };
};
