import { createContext, useState } from "react";

export const Auth = createContext();

export const AuthProvider = ({ children }) => {
  const [registeredUser, setRegisteredUser] = useState(
    JSON.parse(localStorage.getItem("register_users")) || [],
  );
  const [loggedInUser, setLoggedInUser] = useState(
    JSON.parse(localStorage.getItem("logged_users")) || null,
  );

  const [isLogginError, setisLogginError] = useState("");

  const [productsData, setProductsData] = useState([]);
  const [searchData, setSearchData] = useState(null);

  return (
    <Auth.Provider
      value={{
        registeredUser,
        setRegisteredUser,
        loggedInUser,
        setLoggedInUser,
        isLogginError,
        setisLogginError,
        productsData,
        setProductsData,
        searchData,
        setSearchData,
      }}
    >
      {children}
    </Auth.Provider>
  );
};
