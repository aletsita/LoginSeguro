import { createContext, useContext, useEffect, useState } from "react";
import { API_URL } from "../config";

interface AuthContextType {
  isAuthenticated: boolean | null; // null = verificando todavía
  setIsAuthenticated: (value: boolean) => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType>({
  isAuthenticated: null,
  setIsAuthenticated: () => {},
  loading: true,
});

export const AuthProvider = ({ children }: any) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(true);

  // Al montar la app, se valida la sesión contra el backend en lugar de
  // confiar en un flag guardado en el cliente. El backend es quien decide
  // si la cookie HttpOnly sigue siendo válida (no expirada, no revocada).
  // Esto evita que alguien manipule localStorage/sessionStorage para
  // simular una sesión autenticada.
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch(`${API_URL}/api/Access/Validate`, {
          method: "GET",
          credentials: "include",
        });

        setIsAuthenticated(res.status === 200);
      } catch (error) {
        setIsAuthenticated(false);
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  return (
    <AuthContext.Provider value={{ isAuthenticated, setIsAuthenticated, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
