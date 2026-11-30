import { useState } from 'react';
import { Button, Card, Flex, Popconfirm, Space, Table, Tag } from 'antd';
import { PlusOutlined } from '@ant-design/icons';
import EncabezadoPagina from '../components/ui/EncabezadoPagina.jsx';
import FormularioUsuario from '../components/usuarios/FormularioUsuario.jsx';
import { useAccion } from '../hooks/useAccion.js';
import { useDatos } from '../hooks/useDatos.js';
import { useSesion } from '../context/SesionContext.jsx';
import { cambiarEstadoUsuario, listarUsuarios } from '../services/usuarios.service.js';
import { fecha } from '../utils/formato.js';
import { ROLES } from '../utils/etiquetas.js';

const COLORES_ROL = { DUENO: 'purple', CONTADOR: 'blue', JEFE_TECNICO: 'cyan' };

function Usuarios() {
  const { usuario: actual } = useSesion();
  const [modal, setModal] = useState(null);
  const { ejecutar } = useAccion();
  const { datos, cargando, recargar } = useDatos(listarUsuarios, []);

  const cerrarYRecargar = () => {
    setModal(null);
    recargar();
  };

  const cambiarEstado = async (usuario) => {
    const activo = !usuario.activo;
    if (await ejecutar(() => cambiarEstadoUsuario(usuario.id, activo), activo ? 'Cuenta reactivada' : 'Cuenta desactivada; su historial se conserva')) recargar();
  };

  const columnas = [
    { title: 'Nombre', dataIndex: 'nombre' },
    { title: 'Correo', dataIndex: 'correo' },
    { title: 'Rol', dataIndex: 'rol', render: (v) => <Tag color={COLORES_ROL[v]}>{ROLES[v]}</Tag> },
    { title: 'Estado', dataIndex: 'activo', render: (v) => (v ? <Tag color="green">Activa</Tag> : <Tag>Desactivada</Tag>) },
    { title: 'Acciones registradas', dataIndex: ['_count', 'auditorias'], align: 'right' },
    { title: 'Creada', dataIndex: 'creadoEn', render: fecha },
    {
      title: 'Acciones',
      render: (_, u) => (
        <Space>
          <Button size="small" onClick={() => setModal({ usuario: u })}>Editar</Button>
          {u.id !== actual.id && (
            <Popconfirm
              title={u.activo ? `¿Desactivar la cuenta de ${u.nombre}?` : `¿Reactivar la cuenta de ${u.nombre}?`}
              description={u.activo ? 'No podrá ingresar, pero su historial se conserva.' : null}
              onConfirm={() => cambiarEstado(u)}
            >
              <Button size="small" danger={u.activo}>{u.activo ? 'Desactivar' : 'Reactivar'}</Button>
            </Popconfirm>
          )}
        </Space>
      ),
    },
  ];

  return (
    <>
      <EncabezadoPagina titulo="Usuarios" descripcion="Cuentas del equipo directivo: Dueño, Contador y Jefe Técnico" />
      <Card>
        <Flex justify="end" style={{ marginBottom: 12 }}>
          <Button type="primary" icon={<PlusOutlined />} onClick={() => setModal({ usuario: null })}>Crear cuenta</Button>
        </Flex>
        <Table rowKey="id" size="small" columns={columnas} dataSource={datos ?? []} loading={cargando} pagination={false} />
      </Card>
      {modal && <FormularioUsuario usuario={modal.usuario} onCerrar={() => setModal(null)} onGuardado={cerrarYRecargar} />}
    </>
  );
}

export default Usuarios;