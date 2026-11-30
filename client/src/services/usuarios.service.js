import { apiFetch } from './api.js';

export const listarUsuarios = () => apiFetch('/usuarios');

export const crearUsuario = (datos) => apiFetch('/usuarios', { method: 'POST', body: datos });

export const editarUsuario = (id, datos) => apiFetch(`/usuarios/${id}`, { method: 'PUT', body: datos });

export const cambiarEstadoUsuario = (id, activo) => apiFetch(`/usuarios/${id}/estado`, { method: 'PATCH', body: { activo } });