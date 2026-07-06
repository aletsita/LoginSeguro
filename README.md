# Login Seguro

Proyecto reducido a **solo el flujo de login** (extraído de un proyecto más
grande donde se implementó el OWASP Top 10 completo). Aquí quedan
únicamente las piezas necesarias para autenticación y su seguridad
asociada.

## Estructura

```
src/
├── components/
│   ├── Login.tsx        <- Formulario de login
│   ├── Dashboard.tsx     <- Ejemplo de ruta protegida (reemplázala por tu contenido)
│   └── ui/               <- Button, Input, Label, Alert (dependencias visuales del login)
├── auth/
│   ├── AuthContext.tsx   <- Estado global de sesión
│   └── PrivateRoute.tsx  <- Guard de rutas protegidas
├── api/
│   └── apiClient.ts      <- Cliente fetch centralizado
└── config.ts             <- URL del API vía variable de entorno
```

## Medidas de seguridad implementadas (lado cliente)

1. **Sesión en cookie HttpOnly, no en localStorage/sessionStorage.**
   Todas las peticiones usan `credentials: "include"` para que el
   navegador envíe la cookie automáticamente. El código JS nunca lee ni
   guarda el token de sesión, así que un XSS no puede robarlo (a
   diferencia de guardar un JWT en localStorage).

2. **Verificación de sesión contra el servidor, no contra un flag local.**
   `AuthContext` llama a `GET /api/Access/Validate` al montar la app. La
   confianza de "estoy logueado" siempre viene del backend, nunca de un
   valor que el cliente pudo manipular.

3. **Control de acceso en rutas (`PrivateRoute`).**
   Ninguna vista protegida se renderiza mientras no se confirme la sesión.
   Mitiga *Broken Access Control* (A01 del OWASP Top 10).

4. **Mensajes de error genéricos.**
   El login siempre responde "Credenciales incorrectas", sin indicar si
   falló el correo o la contraseña. Evita enumeración de usuarios.

5. **No hay caché de páginas protegidas tras cerrar sesión.**
   `PrivateRoute` usa `history.replaceState` para que el botón "atrás" del
   navegador no muestre una versión cacheada del dashboard.

6. **Validación básica en cliente (UX), la real vive en el servidor.**
   Los campos vacíos se validan antes de enviar la petición, pero esto es
   solo cosmético: la validación/sanitización que realmente previene
   Inyección SQL, XSS almacenado, etc. debe hacerse en el backend (fuera
   del alcance de este extracto, ya que es solo frontend).

## Qué falta a propósito

Este extracto **no incluye** registro de usuarios, recuperación de
contraseña, ni el resto del catálogo OWASP (esas piezas viven en el
proyecto original). Si tu backend usa otras rutas (`/api/Access/Login`,
`/api/Access/Validate`, `/api/Access/Logout`), ajusta las llamadas en
`Login.tsx`, `AuthContext.tsx` y `Dashboard.tsx`.

## Cómo correrlo

```bash
npm install
cp .env.example .env   # y ajusta VITE_API_URL a tu backend
npm run dev
```
