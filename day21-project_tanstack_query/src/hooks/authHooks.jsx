import { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { data, useNavigate } from "react-router";
import { addUser } from "../features/authSlice";

export const useAuth = () => {
  let navigate = useNavigate();
  let dispatch = useDispatch();
  const [registeredUsers, setrRgisteredUsers] = useState(
    JSON.parse(localStorage.getItem("registeredUsers")) || [],
  );

  const registerForm = (data) => {
    let arr = [...registeredUsers, data];
    setrRgisteredUsers(arr);
    localStorage.setItem("registeredUsers", JSON.stringify(arr));
    reset();
  };

  const loginForm = (data) => {
    const isLoggedUser = registeredUsers.find((val) => {
      return val.email === data.email && val.password === data.password;
    });

    if (isLoggedUser) {
      dispatch(addUser(isLoggedUser));
      localStorage.setItem("loggedInUser", JSON.stringify(isLoggedUser));
      navigate("/main");
      reset();
    } else {
      reset();
    }
  };

  let {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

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
