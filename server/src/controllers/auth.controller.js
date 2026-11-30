import * as authService from '../services/auth.service.js';

export const login = async (req, res) => {
  res.json(await authService.iniciarSesion(req.body));
};

export const perfil = async (req, res) => {
  res.json(await authService.obtenerPerfil(req.usuario.id));
};