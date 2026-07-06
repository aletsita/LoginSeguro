// La URL del API nunca se hardcodea: se toma de una variable de entorno
// (.env -> VITE_API_URL). Esto evita filtrar endpoints internos en el
// bundle final y facilita usar distintos backends por ambiente
// (dev / staging / producción) sin tocar código.
export const API_URL = import.meta.env.VITE_API_URL;
