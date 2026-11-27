# Sistema de Gestión de Flotas Vehiculares (SGFV)

Frontend inicial construido con React + Vite + JavaScript, tomando como referencia las pantallas del archivo Figma.

## Requisitos
- Node.js 20 o superior (recomendado)
- npm

## Instalación
```bash
npm install
cp .env.example .env
npm run dev
```
En Windows PowerShell, si `cp` no está disponible:
```powershell
Copy-Item .env.example .env
```

Abre la URL que indique Vite, normalmente http://localhost:5173.

## Acceso de demostración
- Usuario: `operaciones.demo`
- Contraseña: cualquier valor no vacío

El acceso es simulado por ahora. No representa autenticación real ni reemplaza la validación de Spring Security.

## Estructura
- `src/components/layout`: sidebar, header y layout protegido.
- `src/components/common`: tabla, formulario modal y badges.
- `src/pages`: login, dashboard y módulos.
- `src/services`: configuración Axios y servicios por recurso.
- `src/data`: datos de demostración y configuración de módulos.
- `src/context`: sesión de demostración.

## Conexión con Spring Boot
1. Cambia `VITE_USE_MOCK_DATA=false` en `.env`.
2. Verifica `VITE_API_URL` y los endpoints del backend.
3. Ajusta los nombres de campos y rutas de `src/services` para que coincidan con tus controladores.
4. No se ha asumido JWT: el proyecto deja la autenticación aislada en `authService.js` para integrarla con el mecanismo que realmente implementes en Spring Security.

Los datos actuales de los módulos son demostrativos y se guardan en `localStorage`. No se guardan en MySQL hasta conectar el backend.
