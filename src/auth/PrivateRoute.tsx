import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";
import { useEffect } from "react";

// Control de acceso roto (Broken Access Control - OWASP #1) mitigado en el
// cliente: ninguna ruta protegida renderiza su contenido sin que el
// backend confirme la sesión primero. Mientras se valida, se muestra un
// estado de carga; si no hay sesión válida, se redirige a /login.
export default function PrivateRoute({ children }: any) {
  const { isAuthenticated, loading } = useAuth();

  useEffect(() => {
    // Evita que, tras cerrar sesión, el botón "atrás" del navegador
    // muestre una versión cacheada de la página protegida.
    window.history.replaceState(null, "", window.location.href);
  }, []);

  if (loading) {
    return <div className="text-white p-10">Validando sesión...</div>;
  }

  return isAuthenticated ? children : <Navigate to="/login" replace />;
}
