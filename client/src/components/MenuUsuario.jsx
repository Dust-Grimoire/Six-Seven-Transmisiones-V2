import { Avatar, Dropdown, Space, Typography } from 'antd';
import { LogoutOutlined, UserOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';
import { useSesion } from '../context/SesionContext.jsx';
import { ROLES } from '../utils/etiquetas.js';
import { COLORES } from '../utils/tema.js';

function MenuUsuario() {
  const { usuario, salir } = useSesion();
  const navegar = useNavigate();

  const cerrarSesion = () => {
    salir();
    navegar('/login', { replace: true });
  };

  const items = [{ key: 'salir', icon: <LogoutOutlined />, label: 'Cerrar sesión', onClick: cerrarSesion }];

  return (
    <Dropdown menu={{ items }} trigger={['click']} placement="topLeft">
      <Space style={{ cursor: 'pointer' }}>
        <Avatar icon={<UserOutlined />} style={{ background: COLORES.primario }} />
        <Space direction="vertical" size={0} style={{ lineHeight: 1.2 }}>
          <Typography.Text strong style={{ color: '#ffffff' }}>{usuario.nombre}</Typography.Text>
          <Typography.Text style={{ color: '#9fb3cc' }}>{ROLES[usuario.rol]}</Typography.Text>
        </Space>
      </Space>
    </Dropdown>
  );
}

export default MenuUsuario;