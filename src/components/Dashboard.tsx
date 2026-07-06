import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { API_URL } from "../config";
import { Button } from "./ui/button";

// Placeholder de la página protegida. Reemplázala por el contenido real
// de tu app; lo importante es que sigue viviendo dentro de <PrivateRoute>.
export function Dashboard() {
  const navigate = useNavigate();
  const { setIsAuthenticated } = useAuth();

  const handleLogout = async () => {
    try {
      await fetch(`${API_URL}/api/Access/Logout`, {
        method: "POST",
        credentials: "include",
      });
    } finally {
      setIsAuthenticated(false);
      navigate("/login", { replace: true });
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 text-white p-10">
      <h1 className="text-2xl mb-4">Sesión iniciada correctamente</h1>
      <Button onClick={handleLogout}>Cerrar sesión</Button>
    </div>
  );
}
