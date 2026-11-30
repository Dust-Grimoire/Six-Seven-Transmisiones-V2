import { useState } from 'react';
import { Alert, Button, Card, Form, Input, Typography } from 'antd';
import { LockOutlined, MailOutlined } from '@ant-design/icons';
import { Navigate, useLocation, useNavigate } from 'react-router-dom';
import { useSesion } from '../context/SesionContext.jsx';
import { COLORES } from '../utils/tema.js';

function Login() {
  const { usuario, ingresar } = useSesion();
  const navegar = useNavigate();
  const { state } = useLocation();
  const [error, setError] = useState(null);
  const [ingresando, setIngresando] = useState(false);

  if (usuario) return <Navigate to="/tablero" replace />;

  const enviar = async (credenciales) => {
    setIngresando(true);
    setError(null);
    try {
      await ingresar(credenciales);
      navegar(state?.desde ?? '/tablero', { replace: true });
    } catch (e) {
      setError(e.message);
    } finally {
      setIngresando(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', background: COLORES.primario, padding: 16 }}>
      <Card style={{ width: '100%', maxWidth: 400 }}>
        <Typography.Title level={3} style={{ marginBottom: 0 }}>Sixseven Transmisiones</Typography.Title>
        <Typography.Paragraph type="secondary">Ingrese con su cuenta para comenzar su jornada</Typography.Paragraph>
        {error && <Alert type="error" showIcon message={error} style={{ marginBottom: 16 }} />}
        <Form layout="vertical" onFinish={enviar} requiredMark={false}>
          <Form.Item name="correo" label="Correo" rules={[{ required: true, type: 'email', message: 'Ingrese un correo válido' }]}>
            <Input prefix={<MailOutlined />} autoComplete="username" autoFocus />
          </Form.Item>
          <Form.Item name="contrasena" label="Contraseña" rules={[{ required: true, message: 'Ingrese su contraseña' }]}>
            <Input.Password prefix={<LockOutlined />} autoComplete="current-password" />
          </Form.Item>
          <Button type="primary" htmlType="submit" block loading={ingresando}>Ingresar</Button>
        </Form>
      </Card>
    </div>
  );
}

export default Login;