export const ROLES_DIRECTIVOS = ['DUENO', 'CONTADOR', 'JEFE_TECNICO'];

export const normalizarCorreo = (correo) => correo.trim().toLowerCase();

export const dejaSinDuenoActivo = (usuarios, cambio) => {
  const resultantes = usuarios.map((u) => (u.id === cambio.id ? { ...u, ...cambio } : u));
  return !resultantes.some((u) => u.rol === 'DUENO' && u.activo);
};