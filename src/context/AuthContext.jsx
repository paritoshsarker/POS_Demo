import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(!!localStorage.getItem("token"));
  const [user, setUser] = useState(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");
    setIsAuthenticated(!!token);
    setUser(savedUser ? JSON.parse(savedUser) : null);
  }, []);
  // Function to login (store token)
  const login = (token, user) => {
    localStorage.setItem("token", token);
    localStorage.setItem("user", user);
    setIsAuthenticated(true);
    setUser(user);
  };

  // Function to logout (remove token)
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated,user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
