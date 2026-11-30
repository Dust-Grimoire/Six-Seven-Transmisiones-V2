import { Form, Input, Modal, Select } from 'antd';
import { useAccion } from '../../hooks/useAccion.js';
import { crearUsuario, editarUsuario } from '../../services/usuarios.service.js';
import { ROLES, opcionesDe } from '../../utils/etiquetas.js';

function FormularioUsuario({ usuario, onCerrar, onGuardado }) {
  const [formulario] = Form.useForm();
  const { ejecutar, ejecutando } = useAccion();
  const edicion = Boolean(usuario);

  const guardar = async (valores) => {
    const datos = { ...valores, contrasena: valores.contrasena || undefined };
    const resultado = await ejecutar(
      () => (edicion ? editarUsuario(usuario.id, datos) : crearUsuario(datos)),
      edicion ? 'Cuenta actualizada' : 'Cuenta creada',
    );
    if (resultado) onGuardado();
  };

  return (
    <Modal
      title={edicion ? `Editar cuenta de ${usuario.nombre}` : 'Crear cuenta de usuario'}
      open
      onCancel={onCerrar}
      onOk={() => formulario.submit()}
      okText="Guardar"
      confirmLoading={ejecutando}
    >
      <Form form={formulario} layout="vertical" onFinish={guardar} initialValues={usuario ?? {}}>
        <Form.Item name="nombre" label="Nombre completo" rules={[{ required: true, min: 3, message: 'Ingrese el nombre completo' }]}>
          <Input maxLength={100} />
        </Form.Item>
        <Form.Item name="correo" label="Correo" rules={[{ required: true, type: 'email', message: 'Ingrese un correo válido' }]}>
          <Input maxLength={120} autoComplete="off" />
        </Form.Item>
        <Form.Item name="rol" label="Rol" rules={[{ required: true, message: 'Seleccione el rol' }]}>
          <Select options={opcionesDe(ROLES)} />
        </Form.Item>
        <Form.Item
          name="contrasena"
          label={edicion ? 'Nueva contraseña (dejar en blanco para mantener la actual)' : 'Contraseña inicial'}
          rules={[{ required: !edicion, message: 'Ingrese la contraseña' }, { min: 8, message: 'Debe tener al menos 8 caracteres' }]}
        >
          <Input.Password autoComplete="new-password" />
        </Form.Item>
      </Form>
    </Modal>
  );
}

export default FormularioUsuario;