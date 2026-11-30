import { Layout as AntLayout, Spin } from 'antd';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import Sidebar from './Sidebar.jsx';
import MenuUsuario from '../MenuUsuario.jsx';
import { useSesion } from '../../context/SesionContext.jsx';

const { Header, Content } = AntLayout;

function Layout() {
  const { usuario, cargando } = useSesion();
  const { pathname } = useLocation();

  if (cargando) return <Spin size="large" style={{ display: 'block', marginTop: 120 }} />;
  if (!usuario) return <Navigate to="/login" replace state={{ desde: pathname }} />;

  return (
    <AntLayout style={{ minHeight: '100vh' }}>
      <Sidebar />
      <AntLayout>
        <Header style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', padding: '0 24px', borderBottom: '1px solid #d9e1ec' }}>
          <MenuUsuario />
        </Header>
        <Content style={{ padding: 24 }}>
          <Outlet />
        </Content>
      </AntLayout>
    </AntLayout>
  );
}

export default Layout;