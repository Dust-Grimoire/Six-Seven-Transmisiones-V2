import jwt from 'jsonwebtoken';

const SECRETO = process.env.JWT_SECRET;
const EXPIRACION = process.env.JWT_EXPIRACION ?? '8h';

if (!SECRETO) {
  throw new Error('Falta definir JWT_SECRET en el archivo .env');
}

export const firmarToken = (usuario) => jwt.sign({ rol: usuario.rol }, SECRETO, { subject: String(usuario.id), expiresIn: EXPIRACION });

export const verificarToken = (token) => jwt.verify(token, SECRETO);