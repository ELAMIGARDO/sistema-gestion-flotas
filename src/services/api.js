import axios from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000
})

api.interceptors.request.use(config => {
  // Agrega aquí el mecanismo de autenticación que implemente tu backend.
  // No se presupone JWT ni Basic Auth en esta plantilla.
  return config
})
