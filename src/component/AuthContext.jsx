import { createContext, useContext, useEffect, useState } from "react";

export const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [isLoggedIn, setIsLoggedIn] = useState(
    localStorage.getItem("userAuth") === "true"
  );
  const [theme, setTheme] = useState('light');

  const login = () => {
    localStorage.setItem("userAuth", "true");
    setIsLoggedIn(true);
  };

  const logout = () => {
    localStorage.removeItem("userAuth");
    setIsLoggedIn(false);
  };
 
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  // You might want to save the theme to localStorage as well
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    // setTheme(theme)
  }, [theme])
  return (
    <AuthContext.Provider value={{ isLoggedIn, login, logout,toggleTheme,theme }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
};
