import { api } from '@/lib/api'

export const authService = {
  async login({ username, password }) {
    if (!username?.trim() || !password) throw new Error('Ingresa tu usuario y contraseña.')
    if (import.meta.env.VITE_USE_MOCK_DATA !== 'false') {
      // Sesión ficticia para construir y probar la interfaz antes de conectar Spring Boot.
      return { username, name: 'Usuario demo', role: 'Encargado' }
    }
    // Ajusta la ruta y el mecanismo de autenticación a tu implementación real de Spring Security.
    const { data } = await api.post('/auth/login', { username, password })
    return data
  }
}
