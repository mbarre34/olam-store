import axios from 'axios';

// Instancia única de Axios: todas las peticiones salen de aquí.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'api',
  timeout: 8000,
});

export default api;
