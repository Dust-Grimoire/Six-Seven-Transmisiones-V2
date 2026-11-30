import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { iniciarSesion, obtenerPerfil } from '../services/auth.service.js';
import { CLAVE_TOKEN, EVENTO_SESION_EXPIRADA } from '../services/api.js';

const SesionContext = createContext(null);

export function SesionProvider({ children }) {
  const [usuario, setUsuario] = useState(null);
  const [cargando, setCargando] = useState(() => Boolean(localStorage.getItem(CLAVE_TOKEN)));

  useEffect(() => {
    if (!localStorage.getItem(CLAVE_TOKEN)) return;
    obtenerPerfil()
      .then(setUsuario)
      .catch(() => localStorage.removeItem(CLAVE_TOKEN))
      .finally(() => setCargando(false));
  }, []);

  useEffect(() => {
    const expirar = () => setUsuario(null);
    window.addEventListener(EVENTO_SESION_EXPIRADA, expirar);
    return () => window.removeEventListener(EVENTO_SESION_EXPIRADA, expirar);
  }, []);

  const ingresar = useCallback(async (credenciales) => {
    const { token, usuario: perfil } = await iniciarSesion(credenciales);
    localStorage.setItem(CLAVE_TOKEN, token);
    setUsuario(perfil);
    return perfil;
  }, []);

  const salir = useCallback(() => {
    localStorage.removeItem(CLAVE_TOKEN);
    setUsuario(null);
  }, []);

  const valor = useMemo(() => ({ usuario, cargando, ingresar, salir }), [usuario, cargando, ingresar, salir]);

  return <SesionContext.Provider value={valor}>{children}</SesionContext.Provider>;
}

export const useSesion = () => useContext(SesionContext);