import * as usuariosService from '../services/usuarios.service.js';
import { contextoDe } from '../utils/auditoria.js';

export const listar = async (req, res) => {
  res.json(await usuariosService.listarUsuarios());
};

export const crear = async (req, res) => {
  res.status(201).json(await usuariosService.crearUsuario(req.body, contextoDe(req)));
};

export const editar = async (req, res) => {
  res.json(await usuariosService.editarUsuario(req.params.id, req.body, contextoDe(req)));
};

export const cambiarEstado = async (req, res) => {
  res.json(await usuariosService.cambiarEstado(req.params.id, req.body, contextoDe(req)));
};