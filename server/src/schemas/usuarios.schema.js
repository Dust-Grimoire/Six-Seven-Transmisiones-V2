import { z } from 'zod';

const datosCuenta = {
  nombre: z.string().trim().min(3, 'Ingrese el nombre completo').max(100),
  correo: z.string().trim().email('Ingrese un correo válido').max(120),
  rol: z.enum(['DUENO', 'CONTADOR', 'JEFE_TECNICO'], { message: 'El rol debe ser Dueño, Contador o Jefe Técnico' }),
};

const contrasena = z.string().min(8, 'La contraseña debe tener al menos 8 caracteres').max(72);

export const crearUsuarioSchema = z.object({ ...datosCuenta, contrasena });

export const editarUsuarioSchema = z.object({ ...datosCuenta, contrasena: contrasena.optional() });

export const estadoUsuarioSchema = z.object({ activo: z.boolean() });