import { useForm } from "react-hook-form";
import { useNavigate } from "react-router";
import { logginUserApi } from "../api/api";
import { useDispatch } from "react-redux";
import { ClockFading } from "lucide-react";
import { addUser } from "../state/authSlice";

export const useAuth = () => {
  let dispatch = useDispatch();
  let navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const registerForm = (data) => {
    console.log(data);
  };

  const loginForm = async (data) => {
    try {
      let response = await logginUserApi(data);
      console.log(response);
      dispatch(addUser(response));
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
