import { Badge, Button, Calendar, Flex, Select, Space } from 'antd';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import dayjs from 'dayjs';
import { hora } from '../../utils/formato.js';
import { ESTADOS } from '../../utils/etiquetas.js';

const COLOR_ESTADO = { COTIZADA: 'processing', AUTORIZADA: 'success', FINALIZADA: 'default' };

function CalendarioTransmisiones({ mes, transmisiones, onCambiarMes, onSeleccionar }) {
  const meses = Array.from({ length: 12 }, (_, i) => ({ value: i, label: mes.month(i).format('MMMM') }));
  const anios = Array.from({ length: 11 }, (_, i) => ({ value: mes.year() - 5 + i, label: mes.year() - 5 + i }));

  const renderizarDia = (fecha, info) => {
    if (info.type !== 'date') return info.originNode;
    const delDia = transmisiones.filter((t) => dayjs(t.inicio).isSame(fecha, 'day'));
    return (
      <ul style={{ listStyle: 'none', margin: 0, padding: 0 }}>
        {delDia.map((t) => (
          <li key={t.id} onClick={() => onSeleccionar(t.id)} style={{ cursor: 'pointer' }}>
            <Badge status={COLOR_ESTADO[t.estado]} text={`${hora(t.inicio)} ${t.nombreEvento}`} />
          </li>
        ))}
      </ul>
    );
  };

  const renderizarEncabezado = () => (
    <Flex justify="space-between" align="center" wrap gap={8} style={{ paddingBottom: 12 }}>
      <Space size="large">
        {Object.entries(COLOR_ESTADO).map(([estado, color]) => (
          <Badge key={estado} status={color} text={ESTADOS.transmision[estado][0]} />
        ))}
      </Space>
      <Space>
        <Button icon={<LeftOutlined />} aria-label="Mes anterior" onClick={() => onCambiarMes(mes.subtract(1, 'month'))} />
        <Select value={mes.month()} options={meses} onChange={(m) => onCambiarMes(mes.month(m))} style={{ width: 130 }} />
        <Select value={mes.year()} options={anios} onChange={(a) => onCambiarMes(mes.year(a))} style={{ width: 90 }} />
        <Button icon={<RightOutlined />} aria-label="Mes siguiente" onClick={() => onCambiarMes(mes.add(1, 'month'))} />
      </Space>
    </Flex>
  );

  return (
    <Calendar
      value={mes.isSame(dayjs(), 'month') ? dayjs() : mes}
      headerRender={renderizarEncabezado}
      cellRender={renderizarDia}
      onSelect={(fecha, { source }) => source === 'date' && !fecha.isSame(mes, 'month') && onCambiarMes(fecha)}
    />
  );
}

export default CalendarioTransmisiones;