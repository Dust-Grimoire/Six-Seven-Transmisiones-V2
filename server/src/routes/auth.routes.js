import { Router } from 'express';
import * as authController from '../controllers/auth.controller.js';
import { validar } from '../middlewares/validar.middleware.js';
import { permitirRoles } from '../middlewares/sesion.middleware.js';
import { loginSchema } from '../schemas/auth.schema.js';
import { ROLES_DIRECTIVOS } from '../utils/usuarios.reglas.js';

const router = Router();

router.post('/login', validar(loginSchema), authController.login);
router.get('/perfil', permitirRoles(...ROLES_DIRECTIVOS), authController.perfil);

export default router;