import React, { useContext } from "react";
import { Menu, Search, Bell, ChevronDown, ShoppingCart } from "lucide-react";
import { Auth } from "../context/AppContext";

const Navbar = () => {
  const { setSearchData, registeredUser } = useContext(Auth);
  return (
    <nav className="sticky top-0 z-30 w-full border-b border-gray-200 bg-white">
      <div className="flex h-16 items-center justify-between gap-4 px-4 sm:px-6">
        {/* Left: Menu toggle + Logo */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="Toggle sidebar"
            className="rounded-lg p-2 text-gray-600 hover:bg-gray-100 lg:hidden"
          >
            <Menu className="h-6 w-6" />
          </button>

          <a href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-lg font-bold text-white">
              D
            </div>
            <span className="hidden text-xl font-bold text-gray-800 sm:block">
              Dashboard
            </span>
          </a>
        </div>

        {/* Center: Search */}
        <div className="hidden max-w-md flex-1 md:block">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
            <input
              onChange={(e) => setSearchData(e.target.value)}
              type="text"
              placeholder="Search..."
              className="w-full rounded-lg border border-gray-300 bg-gray-50 py-2 pl-10 pr-4 text-sm focus:border-transparent focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Right: Notifications + Profile */}
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            type="button"
            aria-label="Notifications"
            className="relative rounded-lg p-2 text-gray-600 cursor-pointer hover:bg-gray-100"
          >
            <ShoppingCart size={23} />
            <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
              1
            </span>
          </button>

          <div className="h-8 w-px bg-gray-200"></div>

          <button
            type="button"
            className="flex items-center gap-3 rounded-lg p-1.5 hover:bg-gray-100"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-100 text-sm font-semibold text-blue-700">
              {registeredUser[0].name[0]}
            </div>
            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold leading-tight text-gray-800">
                {registeredUser[0].name}
              </p>
              <p className="text-xs text-gray-500">Admin</p>
            </div>
            <ChevronDown className="hidden h-5 w-5 text-gray-400 sm:block" />
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
