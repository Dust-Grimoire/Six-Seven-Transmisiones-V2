import { apiFetch } from './api.js';

export const iniciarSesion = (credenciales) => apiFetch('/auth/login', { method: 'POST', body: credenciales });

export const obtenerPerfil = () => apiFetch('/auth/perfil');