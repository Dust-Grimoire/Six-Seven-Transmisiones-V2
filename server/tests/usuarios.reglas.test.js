import { describe, expect, it } from 'vitest';
import { dejaSinDuenoActivo, normalizarCorreo } from '../src/utils/usuarios.reglas.js';

const equipo = [
  { id: 1, rol: 'DUENO', activo: true },
  { id: 2, rol: 'CONTADOR', activo: true },
];

describe('reglas de cuentas de usuario', () => {
  it('normaliza el correo para comparar cuentas', () => {
    expect(normalizarCorreo('  Rodrigo@SixSeven.cl ')).toBe('rodrigo@sixseven.cl');
  });

  it('impide desactivar al único dueño activo', () => {
    expect(dejaSinDuenoActivo(equipo, { id: 1, activo: false })).toBe(true);
  });

  it('impide quitar el rol al único dueño activo', () => {
    expect(dejaSinDuenoActivo(equipo, { id: 1, rol: 'CONTADOR' })).toBe(true);
  });

  it('permite desactivar a otro integrante', () => {
    expect(dejaSinDuenoActivo(equipo, { id: 2, activo: false })).toBe(false);
  });
});