import bcrypt from 'bcryptjs';
import prisma from '../config/prisma.js';
import { firmarToken } from '../config/jwt.js';
import { ErrorNegocio, noEncontrado } from '../utils/errorNegocio.js';
import { normalizarCorreo } from '../utils/usuarios.reglas.js';

export const PERFIL = { id: true, nombre: true, correo: true, rol: true, activo: true };

export const iniciarSesion = async ({ correo, contrasena }) => {
  const usuario = await prisma.usuario.findUnique({ where: { correo: normalizarCorreo(correo) } });
  const valida = usuario ? await bcrypt.compare(contrasena, usuario.contrasenaHash) : false;
  if (!valida) throw new ErrorNegocio(401, 'Correo o contraseña incorrectos');
  if (!usuario.activo) throw new ErrorNegocio(403, 'Su cuenta está desactivada; contacte al Dueño');
  return { token: firmarToken(usuario), usuario: { id: usuario.id, nombre: usuario.nombre, correo: usuario.correo, rol: usuario.rol } };
};

export const obtenerPerfil = async (id) => {
  const usuario = await prisma.usuario.findUnique({ where: { id }, select: PERFIL });
  if (!usuario) throw noEncontrado('El usuario no existe');
  return usuario;
};