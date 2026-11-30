import { Layout, Menu, Switch, Typography } from 'antd';
import { MoonOutlined, SunOutlined } from '@ant-design/icons';
import { useLocation, useNavigate } from 'react-router-dom';
import MenuUsuario from '../MenuUsuario.jsx';
import { useSesion } from '../../context/SesionContext.jsx';
import { useTema } from '../../context/TemaContext.jsx';
import { modulosDelRol } from '../../utils/modulos.js';

function Sidebar() {
  const { usuario } = useSesion();
  const { modo, alternar } = useTema();
  const navegar = useNavigate();
  const { pathname } = useLocation();

  const items = modulosDelRol(usuario?.rol).map(({ ruta, etiqueta, Icono }) => ({
    key: ruta,
    icon: <Icono />,
    label: etiqueta,
  }));

  return (
    <Layout.Sider width={230} breakpoint="lg" collapsedWidth={0} style={{ position: 'sticky', top: 0, height: '100vh' }}>
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <Typography.Title level={4} style={{ color: '#ffffff', padding: '20px 24px 8px', margin: 0 }}>
          Sixseven
        </Typography.Title>
        <Typography.Text style={{ color: '#9fb3cc', padding: '0 24px', display: 'block', marginBottom: 16 }}>
          Transmisiones
        </Typography.Text>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[`/${pathname.split('/')[1]}`]}
          items={items}
          onClick={({ key }) => navegar(key)}
          style={{ flex: 1, overflowY: 'auto' }}
        />
        <div style={{ padding: '16px 24px', borderTop: '1px solid rgba(255, 255, 255, 0.12)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
            <Typography.Text style={{ color: '#9fb3cc' }}>Modo oscuro</Typography.Text>
            <Switch
              size="small"
              checked={modo === 'oscuro'}
              onChange={alternar}
              checkedChildren={<MoonOutlined />}
              unCheckedChildren={<SunOutlined />}
              aria-label="Cambiar entre modo claro y oscuro"
            />
          </div>
          <MenuUsuario />
        </div>
      </div>
    </Layout.Sider>
  );
}

export default Sidebar;