import { createContext, useState, useEffect } from "react";
import api from "../api/axios";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [accessToken, setAccessToken] = useState(localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // === CEK SESSION PERTAMA KALI ===
  useEffect(() => {
    const checkAuth = async () => {
      const savedToken = localStorage.getItem("token");

      // 🔹 1. Jika tidak ada access token → berarti belum login
      if (!savedToken) {
        setLoading(false);
        return;
      }

      try {
        // 🔹 2. Jika ada access token → coba validasi via endpoint /me
        const meRes = await api.get("/auth/me");
        if (meRes.data.user) {
          setUser(meRes.data.user);
          setAccessToken(savedToken);
          setLoading(false);
          return;
        }
      } catch (err) {
        // 🔹 3. Jika access token invalid/expired → coba refresh token
        if (err?.response?.status === 401) {
          try {
            const refreshRes = await api.post(
              "/auth/refresh",
              {},
              { withCredentials: true }
            );
            const newAccessToken = refreshRes.data.accessToken;

            if (newAccessToken) {
              localStorage.setItem("token", newAccessToken);
              setAccessToken(newAccessToken);
            }

            if (refreshRes.data.user) setUser(refreshRes.data.user);
          } catch (refreshErr) {
            // Jika refresh gagal, hapus token & set user null
            localStorage.removeItem("token");
            setAccessToken(null);
            setUser(null);
          }
        }
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  // === REGISTER ===
  const register = async (name, email, password) => {
    try {
      await api.post("/auth/register", { name, email, password });
      return true;
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
      return false;
    }
  };

  // === LOGIN ===
  const login = async (email, password) => {
    try {
      const res = await api.post(
        "/auth/login",
        { email, password },
        { withCredentials: true }
      );
      const token = res.data.accessToken;

      if (token) {
        localStorage.setItem("token", token);
        setAccessToken(token);
      }

      if (res.data.user) setUser(res.data.user);
      return true;
    } catch (err) {
      setError(err.response?.data?.message || "Login failed");
      return false;
    }
  };

  // === LOGOUT ===
  const logout = async () => {
    try {
      await api.post("/auth/logout", {}, { withCredentials: true });
    } catch {
      // abaikan error logout
    } finally {
      localStorage.removeItem("token");
      setAccessToken(null);
      setUser(null);
    }
  };

  const value = {
    user,
    accessToken,
    loading,
    error,
    register,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};
