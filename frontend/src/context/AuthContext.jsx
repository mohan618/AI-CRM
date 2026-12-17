import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
} from "react";

import { authApi } from "../lib/services";
import { TOKEN_KEY } from "../lib/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Restore session on page refresh
  useEffect(() => {
    let active = true;

    const restoreSession = async () => {
      const token = localStorage.getItem(TOKEN_KEY);

      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const res = await authApi.me();

        if (active) {
          setUser(res.user);
        }
      } catch (error) {
        if (active && error.status === 401) {
          localStorage.removeItem(TOKEN_KEY);
          setUser(null);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    restoreSession();

    return () => {
      active = false;
    };
  }, []);

  // Save authentication session
  const persist = useCallback((res) => {
    localStorage.setItem(TOKEN_KEY, res.token);
    setUser(res.user);

    return res.user;
  }, []);

  // Login
  const login = useCallback(async (credentials) => {
    const res = await authApi.login(credentials);
    return persist(res);
  }, [persist]);

  // Register
  const register = useCallback(async (data) => {
    const res = await authApi.register(data);
    return persist(res);
  }, [persist]);

  // Logout
  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    setUser(null);
  }, []);

  // Update user details
  const updateUser = useCallback((patch) => {
    setUser((prev) => prev ? { ...prev, ...patch } : null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}