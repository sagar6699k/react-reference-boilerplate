import { createContext, useContext, useEffect, useState } from "react";
import {
  login,
  getCurrentUser,
  refreshAuthSession,
} from "../services/auth.service";

const TOKEN_KEY = "access_token";

type AuthContextType = {
  token: string | null;
  user: any;
  loading: boolean;
  isAuthenticated: boolean;
  signIn: (payload: { username: string; password: string }) => Promise<void>;
  signOut: () => void;
  setUser: (user: any) => void;
};

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // bootstrap
  useEffect(() => {
    const init = async () => {
      try {
        await refreshAuthSession();
        const t = localStorage.getItem(TOKEN_KEY);
        if (t) {
          setToken(t);
          const me = await getCurrentUser();
          setUser(me);
        }
      } catch {
        console.log("No active session");
      } finally {
        setLoading(false);
      }
    };

    init();
  }, []);

  // login
  const signIn = async (payload: { username: string; password: string }) => {
    try {
      setLoading(true);
      const data = await login(payload);
      setToken(data.accessToken);
    } finally {
      setLoading(false);
    }
  };

  // logout
  const signOut = () => {
    localStorage.removeItem(TOKEN_KEY);
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        loading,
        isAuthenticated: !!token,
        signIn,
        signOut,
        setUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside provider");
  return ctx;
};
