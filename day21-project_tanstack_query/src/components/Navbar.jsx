import React from "react";
import { NavLink } from "react-router";
import { LogOut, ShoppingCart } from "lucide-react";
import { removeUser } from "../features/authSlice";
import { useDispatch } from "react-redux";

const Navbar = () => {
  let dispatch = useDispatch();
  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded-md text-sm font-medium transition-colors ${
      isActive ? "bg-indigo-600 text-white" : "text-gray-700 hover:bg-gray-100"
    }`;

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        {/* Left: Logo */}
        <h1 className="text-xl font-bold text-indigo-600">MyShop</h1>

        {/* Middle: Links */}
        <div className="flex items-center gap-2">
          <NavLink to={"/main"} end className={linkClass}>
            Home
          </NavLink>
          <NavLink to={"/main/shop"} className={linkClass}>
            Shop
          </NavLink>
          <NavLink to={"/main/about"} className={linkClass}>
            About
          </NavLink>
        </div>

        {/* Right: User + Logout */}
        <div className="flex items-center gap-4">
          <NavLink
            to="/cart"
            className={({ isActive }) =>
              `relative p-2 rounded-full transition-colors ${
                isActive
                  ? "bg-indigo-100 text-indigo-600"
                  : "text-gray-700 hover:bg-gray-100"
              }`
            }
          >
            <ShoppingCart size={22} />

            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold min-w-5 h-5 px-1 flex items-center justify-center rounded-full">
              0
            </span>
          </NavLink>

          <span className="text-gray-700">
            Hey, <span className="font-bold text-indigo-600">Dev</span>
          </span>
          <button
            onClick={() => {
              localStorage.removeItem("loggedInUser");
              dispatch(removeUser());
            }}
            className=" flex gap-2 cursor-pointer items-center bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors"
          >
            Logout
            <LogOut size={17} />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
