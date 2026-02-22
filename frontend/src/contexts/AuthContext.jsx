import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axios";
import axios from "axios";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Load token from localStorage on mount
  useEffect(() => {
    const token = localStorage.getItem("auth_token");
    if (token) {
      api
        .get("/user")
        .then((res) => setUser(res.data))
        .catch(() => {
          setUser(null);
          localStorage.removeItem("auth_token");
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }
  }, []);

  // Login function
  const login = async (email, password) => {
    await axios.get("/sanctum/csrf-cookie"); // Only needed for SPA cookie auth
    const res = await api.post("/login", { email, password });

    // If your API returns a token, store it
    const token = res.data.token; // Make sure Laravel returns a 'token'
    if (token) {
      localStorage.setItem("auth_token", token);
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    }

    setUser(res.data.user);
    return res;
  };

  const register = async (name, email, password, password_confirmation) => {
    await axios.get("/sanctum/csrf-cookie");
    const res = await api.post("/register", {
      name,
      email,
      password,
      password_confirmation,
    });
    const token = res.data.token;
    if (token) {
      localStorage.setItem("auth_token", token);
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    }

    setUser(res.data.user);
    return res;
  };

  // Logout function
  const logout = async () => {
    await api.post("/logout");
    setUser(null);
    localStorage.removeItem("auth_token");
    delete axios.defaults.headers.common["Authorization"];
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading, register }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
