import React, { useContext } from "react";
import { Link } from "react-router";
import { Timer, ListTodo, ArrowRight, Package } from "lucide-react";
import { Auth } from "../context/AppContext";

const DashboardPage = () => {
  const { registeredUser, setRegisteredUser } = useContext(Auth);

  return (
    <div className="mx-auto w-full max-w-4xl">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">
          Welcome back, {registeredUser[0].name} 👋
        </h1>
        <p className="text-sm text-gray-500">Choose a tool to get started</p>
      </div>

      {/* Navigation Cards */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        {/* Pomodoro Card */}
        <Link
          to="/main/pomodoro"
          className="group rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
        >
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
            <Timer className="h-7 w-7" />
          </div>
          <h2 className="text-lg font-bold text-gray-800">Pomodoro Timer</h2>
          <p className="mt-1 text-sm text-gray-500">
            Focus for 25 minutes, then take a short break
          </p>
          <div className="mt-5 flex items-center gap-1 text-sm font-semibold text-blue-600">
            Open timer
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </div>
        </Link>

        {/* Todo List Card */}
        <Link
          to="/main/todolist"
          className="group rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
        >
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
            <ListTodo className="h-7 w-7" />
          </div>
          <h2 className="text-lg font-bold text-gray-800">Todo List</h2>
          <p className="mt-1 text-sm text-gray-500">
            Add, edit and manage your daily tasks
          </p>
          <div className="mt-5 flex items-center gap-1 text-sm font-semibold text-blue-600">
            Open todo list
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </div>
        </Link>

        {/* Products Card */}
        <Link
          to="/main/products"
          className="group rounded-2xl bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
        >
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
            <Package className="h-7 w-7" />
          </div>
          <h2 className="text-lg font-bold text-gray-800">Products</h2>
          <p className="mt-1 text-sm text-gray-500">
            Browse products and manage your cart
          </p>
          <div className="mt-5 flex items-center gap-1 text-sm font-semibold text-blue-600">
            Open products
            <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </div>
        </Link>
      </div>
    </div>
  );
};

export default DashboardPage;
