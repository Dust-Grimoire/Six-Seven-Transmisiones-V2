import { Result } from 'antd';
import { useSesion } from '../context/SesionContext.jsx';

function RutaPermitida({ roles, children }) {
  const { usuario } = useSesion();

  if (!roles.includes(usuario.rol)) {
    return <Result status="403" title="Sección no disponible" subTitle="Su perfil no tiene acceso a este módulo." />;
  }
  return children;
}

export default RutaPermitida;