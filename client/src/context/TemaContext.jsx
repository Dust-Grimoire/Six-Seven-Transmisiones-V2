import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ConfigProvider } from 'antd';
import esES from 'antd/locale/es_ES';
import { temaDe } from '../utils/tema.js';

const CLAVE_TEMA = 'sixseven.tema';

const TemaContext = createContext(null);

export function TemaProvider({ children }) {
  const [modo, setModo] = useState(() => (localStorage.getItem(CLAVE_TEMA) === 'oscuro' ? 'oscuro' : 'claro'));

  useEffect(() => {
    document.body.dataset.tema = modo;
    localStorage.setItem(CLAVE_TEMA, modo);
  }, [modo]);

  const valor = useMemo(() => ({ modo, alternar: () => setModo((m) => (m === 'oscuro' ? 'claro' : 'oscuro')) }), [modo]);

  return (
    <TemaContext.Provider value={valor}>
      <ConfigProvider locale={esES} theme={temaDe(modo)}>
        {children}
      </ConfigProvider>
    </TemaContext.Provider>
  );
}

export const useTema = () => useContext(TemaContext);