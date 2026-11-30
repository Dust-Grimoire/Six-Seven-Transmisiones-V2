import { theme } from 'antd';

export const COLORES = {
  primario: '#1d4f91',
  barraLateral: '#0f2a4a',
  fondo: '#f0f3f8',
  exito: '#237804',
  alerta: '#ad6800',
  peligro: '#a8071a',
};

export const temaDe = (modo) => {
  const oscuro = modo === 'oscuro';
  return {
    algorithm: oscuro ? theme.darkAlgorithm : theme.defaultAlgorithm,
    token: {
      colorPrimary: COLORES.primario,
      colorSuccess: COLORES.exito,
      colorWarning: COLORES.alerta,
      colorError: COLORES.peligro,
      borderRadius: 6,
      fontSize: 14,
    },
    components: {
      Layout: { siderBg: COLORES.barraLateral, bodyBg: oscuro ? '#000000' : COLORES.fondo },
      Menu: { darkItemBg: COLORES.barraLateral, darkItemSelectedBg: COLORES.primario },
      Table: { headerBg: oscuro ? '#1d2939' : '#e6edf7', cellPaddingBlockSM: 6 },
    },
  };
};