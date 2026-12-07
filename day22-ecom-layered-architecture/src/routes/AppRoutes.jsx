import React, { useEffect } from "react";
import { createBrowserRouter, RouterProvider } from "react-router";
import AuthLayout from "../app/layout/AuthLayout";
import PublicProtected from "./protected/PublicProtected";
import LoginPage from "../features/auth/ui/pages/LoginPage";
import RegisterPage from "../features/auth/ui/pages/RegisterPage";
import MainProtected from "./protected/MainProtected";
import MainLayout from "../app/layout/MainLayout";
import HomePage from "../shared/ui/pages/HomePage";
import ProductPage from "../features/products/ui/pages/ProductPage";
import CartPage from "../features/cart/ui/pages/CartPage";
import OrderPage from "../features/orders/ui/pages/OrderPage";
import { useDispatch } from "react-redux";
import { addUsers } from "../features/auth/state/authSlice";
import { hydrateUser } from "../features/auth/api/authApi";

const AppRoutes = () => {
  let dispatch = useDispatch();
  useEffect(() => {
    (async () => {
      try {
        let response = await hydrateUser();
        console.log(response);
        dispatch(addUsers(response));
      } catch (error) {
        console.log("error in hydration..", error);
      }
    })();
  }, []);

  const router = createBrowserRouter([
    {
      path: "/",
      element: <PublicProtected />,
      children: [
        {
          path: "",
          element: <AuthLayout />,
          children: [
            {
              path: "",
              element: <LoginPage />,
            },
            {
              path: "register",
              element: <RegisterPage />,
            },
          ],
        },
      ],
    },
    {
      path: "/main",
      element: <MainProtected />,
      children: [
        {
          path: "",
          element: <MainLayout />,
          children: [
            {
              path: "",
              element: <HomePage />,
            },
            // {
            //   path: "",
            //   element: <ProductPage />,
            // },
            // {
            //   path: "",
            //   element: <CartPage />,
            // },
            // {
            //   path: "",
            //   element: <OrderPage />,
            // },
          ],
        },
      ],
    },
  ]);

  return (
    <div>
      <RouterProvider router={router} />
    </div>
  );
};

export default AppRoutes;
