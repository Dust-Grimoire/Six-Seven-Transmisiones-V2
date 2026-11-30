import { z } from 'zod';

export const loginSchema = z.object({
  correo: z.string().trim().email('Ingrese un correo válido'),
  contrasena: z.string().min(1, 'Ingrese su contraseña'),
});