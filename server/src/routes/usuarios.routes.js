import { Router } from 'express';
import * as usuariosController from '../controllers/usuarios.controller.js';
import { validar } from '../middlewares/validar.middleware.js';
import { permitirRoles } from '../middlewares/sesion.middleware.js';
import { idParamSchema } from '../schemas/catalogos.schema.js';
import { crearUsuarioSchema, editarUsuarioSchema, estadoUsuarioSchema } from '../schemas/usuarios.schema.js';

const router = Router();
const idValido = validar(idParamSchema, 'params');

router.use(permitirRoles('DUENO'));
router.get('/', usuariosController.listar);
router.post('/', validar(crearUsuarioSchema), usuariosController.crear);
router.put('/:id', idValido, validar(editarUsuarioSchema), usuariosController.editar);
router.patch('/:id/estado', idValido, validar(estadoUsuarioSchema), usuariosController.cambiarEstado);

export default router;