import bcrypt from 'bcryptjs';
import prisma from '../config/prisma.js';
import { PERFIL } from './auth.service.js';
import { registrarAuditoria } from '../utils/auditoria.js';
import { conflicto, noEncontrado } from '../utils/errorNegocio.js';
import { dejaSinDuenoActivo, normalizarCorreo } from '../utils/usuarios.reglas.js';

const RONDAS_HASH = 10;

const validarCorreoLibre = async (correo, excluirId) => {
  const existente = await prisma.usuario.findUnique({ where: { correo } });
  if (existente && existente.id !== excluirId) throw conflicto('El correo ya está registrado en otra cuenta');
};

const validarDuenoActivo = async (cambio) => {
  const usuarios = await prisma.usuario.findMany({ select: { id: true, rol: true, activo: true } });
  if (dejaSinDuenoActivo(usuarios, cambio)) throw conflicto('La plataforma debe conservar al menos un Dueño activo');
};

export const listarUsuarios = () =>
  prisma.usuario.findMany({
    select: { ...PERFIL, creadoEn: true, actualizadoEn: true, _count: { select: { auditorias: true } } },
    orderBy: [{ activo: 'desc' }, { nombre: 'asc' }],
  });

export const crearUsuario = async ({ contrasena, ...datos }, contexto) => {
  const correo = normalizarCorreo(datos.correo);
  await validarCorreoLibre(correo);
  const contrasenaHash = await bcrypt.hash(contrasena, RONDAS_HASH);
  return prisma.$transaction(async (tx) => {
    const usuario = await tx.usuario.create({ data: { ...datos, correo, contrasenaHash }, select: PERFIL });
    await registrarAuditoria(tx, contexto, 'USUARIO_CREADO', 'Usuario', usuario.id, `${usuario.correo} como ${usuario.rol}`);
    return usuario;
  });
};

export const editarUsuario = async (id, { contrasena, ...datos }, contexto) => {
  const actual = await prisma.usuario.findUnique({ where: { id } });
  if (!actual) throw noEncontrado('El usuario no existe');
  const correo = normalizarCorreo(datos.correo);
  await validarCorreoLibre(correo, id);
  if (datos.rol !== actual.rol) await validarDuenoActivo({ id, rol: datos.rol });
  const cambios = { ...datos, correo };
  if (contrasena) cambios.contrasenaHash = await bcrypt.hash(contrasena, RONDAS_HASH);
  return prisma.$transaction(async (tx) => {
    const usuario = await tx.usuario.update({ where: { id }, data: cambios, select: PERFIL });
    const detalle = [actual.rol !== usuario.rol && `rol ${actual.rol} → ${usuario.rol}`, contrasena && 'contraseña restablecida'].filter(Boolean).join(', ');
    await registrarAuditoria(tx, contexto, 'USUARIO_EDITADO', 'Usuario', id, detalle || 'Datos de contacto');
    return usuario;
  });
};

export const cambiarEstado = async (id, { activo }, contexto) => {
  const actual = await prisma.usuario.findUnique({ where: { id } });
  if (!actual) throw noEncontrado('El usuario no existe');
  if (actual.activo === activo) throw conflicto(activo ? 'La cuenta ya está activa' : 'La cuenta ya está desactivada');
  if (!activo && id === contexto.usuarioId) throw conflicto('No puede desactivar su propia cuenta');
  if (!activo) await validarDuenoActivo({ id, activo });
  return prisma.$transaction(async (tx) => {
    const usuario = await tx.usuario.update({ where: { id }, data: { activo }, select: PERFIL });
    await registrarAuditoria(tx, contexto, activo ? 'USUARIO_REACTIVADO' : 'USUARIO_DESACTIVADO', 'Usuario', id, usuario.correo);
    return usuario;
  });
};