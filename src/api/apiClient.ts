import { API_URL } from "../config";

// Cliente HTTP centralizado.
//
// Seguridad clave: `credentials: "include"` envía y recibe la cookie de
// sesión (HttpOnly) en cada petición. La sesión NUNCA se guarda en
// localStorage/sessionStorage ni se maneja como token JS accesible,
// porque eso sería robable mediante un XSS. Al vivir en una cookie
// HttpOnly, ni siquiera un script inyectado puede leerla.
export const apiClient = {
  async get(endpoint: string) {
    const res = await fetch(`${API_URL}${endpoint}`, {
      method: "GET",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
    });

    return res;
  },

  async post(endpoint: string, body: any) {
    const res = await fetch(`${API_URL}${endpoint}`, {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    return res;
  },
};
