import prisma from '../config/prisma.js';
import { verificarToken } from '../config/jwt.js';
import { ErrorNegocio } from '../utils/errorNegocio.js';

export const identificarUsuario = async (req, res, next) => {
  const [esquema, token] = (req.get('authorization') ?? '').split(' ');
  if (esquema !== 'Bearer' || !token) return next();
  let carga;
  try {
    carga = verificarToken(token);
  } catch {
    throw new ErrorNegocio(401, 'Su sesión expiró; inicie sesión nuevamente');
  }
  const usuario = await prisma.usuario.findUnique({
    where: { id: Number(carga.sub) },
    select: { id: true, nombre: true, correo: true, rol: true, activo: true },
  });
  if (!usuario?.activo) throw new ErrorNegocio(401, 'Su cuenta ya no está activa');
  req.usuario = usuario;
  next();
};

export const permitirRoles = (...roles) => (req, res, next) => {
  if (!req.usuario) {
    throw new ErrorNegocio(401, 'Debe iniciar sesión para continuar');
  }
  if (!roles.includes(req.usuario.rol)) {
    throw new ErrorNegocio(403, 'Su perfil no tiene permiso para esta acción');
  }
  next();
};