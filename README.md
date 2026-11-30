# Sixseven Transmisiones

Sistema web de gestión interna para **Sixseven Transmisiones LTDA.**, una empresa de producción técnica y transmisión en vivo de eventos deportivos, académicos, culturales y corporativos en las regiones del Biobío y Ñuble.

El sistema reemplaza el control manual de cotizaciones, garantías, autorizaciones y acuerdos con auspiciadores. Aplica las reglas del negocio de forma automática y deja registro de las acciones importantes.

Proyecto desarrollado para el ramo Ingeniería de Software (2026-2).

![Calendario mensual de transmisiones](docs/capturas/agenda-calendario.png)

## Estado de los módulos

| Módulo | Estado | Contenido |
|---|---|---|
| **Agenda** | ✅ Disponible | Cotización, garantía, autorización a terreno, calendario, ficha y cierre |
| **Auspicios** | ✅ Disponible | Acuerdos, cumplimiento, vencidos, historial y lista negra |
| **Usuarios** | ✅ Disponible | Inicio de sesión y administración de cuentas |
| Personal | 🚧 En desarrollo | Colaboradores, disponibilidad, turnos y comisiones (la API ya está disponible) |
| Tablero | ⏳ Planificado | Indicadores por rol y reportes de gestión |
| Inventario | ⏳ Planificado | Equipos, kits, repuestos y logística de terreno |
| Financiero | ⏳ Planificado | Cobros, gastos, reembolsos y liquidaciones |

Los módulos no disponibles aparecen en el menú con una página “En construcción”. Toda la interfaz tiene **modo claro y modo oscuro**, que se cambia desde la barra lateral.

## Funcionalidades

### Acceso y usuarios

- **Inicio de sesión** con correo y contraseña. La sesión dura una jornada de trabajo (8 horas) y cada rol ve solo sus módulos en el menú.
- **Administración de cuentas** (solo Dueño): crear cuentas de Dueño, Contador o Jefe Técnico, editarlas, restablecer su contraseña y desactivarlas o reactivarlas. Las cuentas no se borran, para conservar su historial, y el sistema nunca queda sin un Dueño activo.

| Inicio de sesión | Usuarios |
|---|---|
| ![Pantalla de inicio de sesión](docs/capturas/inicio-sesion.png) | ![Administración de cuentas](docs/capturas/usuarios.png) |

### Agenda

- **Cotización con cálculo automático.** El valor se calcula a partir del personal requerido por hora, los kits de equipos y un recargo del 15 % si se usan kits de última generación. El Dueño revisa el resumen tarifario antes de guardar. Un cliente nuevo se registra desde la primera opción de la lista de clientes.
- **Garantía por adelantado.** Los eventos de más de 5 horas exigen una garantía del 50 % del valor, registrada por el Contador con su comprobante.
- **Autorización a terreno.** El sistema bloquea la autorización si falta la garantía requerida.
- **Calendario mensual.** Muestra cada transmisión con el color de su estado. Se cambia de mes con las flechas, con los selectores de mes y año o con un clic en un día de otro mes. También hay un listado del mes.
- **Ficha de la transmisión.** Reúne el resumen tarifario, el saldo por cobrar, los cobros, los acuerdos de auspicio, la nómina y los kits. Los **ingresos de la transmisión** suman lo cobrado al cliente y los aportes monetarios de auspiciadores.
- **Cierre de transmisión.** Confirma la asistencia y la función efectiva de cada colaborador, siempre que los equipos hayan retornado a bodega.

Una transmisión avanza por los estados **Cotizado → Autorizado a Terreno → Finalizada**.

| Nueva cotización | Ficha de transmisión |
|---|---|
| ![Formulario de cotización con la lista de clientes](docs/capturas/agenda-cotizacion.png) | ![Ficha con ingresos y acuerdos de auspicio](docs/capturas/agenda-ficha.png) |

### Auspicios

- **Acuerdos monetarios o de canje** asociados a una transmisión.
- **Registro de cumplimiento** con la fecha y el monto o detalle recibido. Los aportes monetarios se suman a los ingresos de la transmisión, sin rebajar lo que debe el cliente.
- **Consulta de vencidos e historial**, con días de atraso y porcentaje de cumplimiento por marca.
- **Lista negra.** Una marca con un acuerdo vencido puede marcarse como morosa, con motivo, y queda bloqueada para nuevos acuerdos.
- **Regularización.** Solo es posible cuando todos sus acuerdos vencidos están cumplidos. El antecedente se conserva en el historial.

| Acuerdos vencidos | Auspiciadores y lista negra |
|---|---|
| ![Acuerdos vencidos](docs/capturas/auspicios-vencidos.png) | ![Lista de auspiciadores](docs/capturas/auspicios-lista-negra.png) |

### Modo oscuro

![Calendario en modo oscuro](docs/capturas/modo-oscuro.png)

## Roles

| Rol | Cuenta de ejemplo | Acceso disponible |
|---|---|---|
| Dueño | Rodrigo Fuentes · `dueno@sixseven.cl` | Agenda (cotizar, autorizar, cerrar), Auspicios y Usuarios |
| Contador | Carolina Muñoz · `contador@sixseven.cl` | Agenda (consultar y registrar garantías) |
| Jefe Técnico | Matías Rivera · `jefetecnico@sixseven.cl` | Sus módulos (Inventario y Tablero) aún están en construcción |

Las tres cuentas de ejemplo usan la contraseña `Sixseven2026`.

## Tecnologías

| Capa | Herramientas |
|---|---|
| Cliente | React 18, Vite 5, Ant Design 5, React Router 6, Day.js |
| Servidor | Node.js, Express 5, Zod, Multer, JSON Web Token, bcryptjs |
| Datos | PostgreSQL, Prisma 5 |
| Pruebas | Vitest |
| Producción | PM2 |

## Arquitectura

El cliente y el servidor son aplicaciones separadas que se comunican mediante una API REST. Una solicitud recorre estas capas:

```text
Página y componentes → Servicio del cliente → Ruta → Esquema → Controlador → Servicio → Base de datos
                                                                                ↑
                                                                  Reglas del negocio (utils)
```

Las reglas del negocio son funciones puras separadas de la base de datos, lo que permite probarlas de forma automática.

```text
.
├── client/
│   └── src/
│       ├── components/     Piezas de pantalla por módulo
│       ├── context/        Sesión y tema (claro u oscuro)
│       ├── hooks/          Carga de datos y ejecución de acciones
│       ├── pages/          Una página por módulo, más el inicio de sesión
│       ├── services/       Llamadas a la API
│       └── utils/          Formatos, etiquetas, tema y menú por rol
├── server/
│   ├── prisma/             Modelo de datos, migraciones y datos de ejemplo
│   ├── src/
│   │   ├── config/         Base de datos, subida de archivos y tokens de sesión
│   │   ├── controllers/    Reciben la solicitud y entregan la respuesta
│   │   ├── middlewares/    Sesión, validación y errores
│   │   ├── routes/         Direcciones de la API y permisos
│   │   ├── schemas/        Validación de datos
│   │   ├── services/       Operaciones sobre la base de datos
│   │   └── utils/          Reglas del negocio
│   └── tests/              Pruebas automáticas
└── docs/capturas/          Imágenes de este documento
```

## Instalación local

**Requisitos:** Node.js 20 o superior, npm y PostgreSQL con una base de datos vacía.

```bash
git clone https://github.com/Dust-Grimoire/Six-Seven-Transmisiones-V2.git
cd Six-Seven-Transmisiones-V2
```

Servidor:

```bash
cd server
npm install
cp .env.example .env
```

Edite `server/.env` con los datos de su base y una clave propia en `JWT_SECRET`. Luego cree las tablas y los datos de ejemplo:

```bash
npx prisma migrate reset --force
npm run dev
```

> ⚠️ `migrate reset` borra todo el contenido de la base indicada en `.env`. Úselo solo en su entorno local.

Cliente, en otra terminal:

```bash
cd client
npm install
npm run dev
```

Abra <http://localhost:5173> e ingrese con una de las cuentas de ejemplo. El servidor responde en <http://localhost:3000/api/health>.

### Variables de entorno

| Archivo | Variable | Descripción |
|---|---|---|
| `server/.env` | `DATABASE_URL` | Conexión a PostgreSQL |
| `server/.env` | `PORT` | Puerto del servidor (3000 por defecto) |
| `server/.env` | `JWT_SECRET` | Clave para firmar las sesiones. Obligatoria: el servidor no inicia sin ella |
| `server/.env` | `JWT_EXPIRACION` | Duración de la sesión (`8h` por defecto) |
| `server/.env` | `TZ` | Opcional. Zona horaria, por ejemplo `America/Santiago` |
| `client/.env` | `VITE_API_URL` | Dirección de la API. En desarrollo se usa `/api` |

### Comandos

| Carpeta | Comando | Función |
|---|---|---|
| `server/` | `npm run dev` | Inicia el servidor y lo reinicia al detectar cambios |
| `server/` | `npm start` | Inicia el servidor sin reinicio automático |
| `server/` | `npm test` | Ejecuta las pruebas |
| `client/` | `npm run dev` | Inicia el cliente en modo desarrollo |
| `client/` | `npm run build` | Compila el cliente en `client/dist` |
| `client/` | `npm test` | Ejecuta las pruebas |

## Cómo probar el sistema

Ingrese con la cuenta del rol que quiere probar (tabla de Roles). Para cambiar de rol, cierre la sesión desde el menú de usuario de la barra lateral. Los datos de ejemplo incluyen estos casos:

| Caso | Dónde | Resultado esperado |
|---|---|---|
| Autorizar sin garantía | Agenda → “Convención anual Andalién”, como Dueño | La autorización se rechaza por garantía pendiente |
| Registrar la garantía | La misma ficha, como Contador, por $164.000 con un comprobante | La garantía queda “Recibida” y el Dueño ya puede autorizar |
| Cerrar una transmisión | Agenda → “Seminario de periodismo deportivo”, como Dueño | Queda “Finalizada” al confirmar las asistencias |
| Ingresos con auspicio | Agenda → “Festival de bandas Penco”, como Dueño | La ficha muestra los ingresos: cobros más el aporte de $30.000 de Pizzería Don Leo |
| Consultar vencidos | Auspicios → Acuerdos | Aparecen los acuerdos vencidos con sus días de atraso |
| Marca en lista negra | Auspicios → Registrar acuerdo | “Ferretería Biobío” aparece deshabilitada por estar En Lista Negra |
| Marcar como moroso | Auspicios → Auspiciadores → “Pizzería Don Leo” | Queda En Lista Negra, con motivo |
| Cuenta desactivada | Usuarios → Desactivar a Matías Rivera e intentar ingresar con su cuenta | El ingreso se rechaza; su historial se conserva |

Las fechas de ejemplo se calculan a partir del día en que se cargan los datos.

## API

Todas las direcciones parten de `/api`. Salvo `/health` y `/auth/login`, cada solicitud debe enviar el token de la sesión en la cabecera `Authorization: Bearer <token>`.

```bash
TOKEN=$(curl -s -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"correo":"dueno@sixseven.cl","contrasena":"Sixseven2026"}' | sed -E 's/.*"token":"([^"]+)".*/\1/')
curl -H "Authorization: Bearer $TOKEN" "http://localhost:3000/api/auspicios/acuerdos?situacion=VENCIDO"
```

En PowerShell use `curl.exe` en lugar de `curl`, o `Invoke-RestMethod`.

### Acceso y usuarios

| Método | Dirección | Rol | Función |
|---|---|---|---|
| POST | `/auth/login` | Sin sesión | Inicia sesión y entrega el token y el perfil |
| GET | `/auth/perfil` | Todos | Obtiene el perfil del token (restaura la sesión) |
| GET | `/usuarios` | Dueño | Lista las cuentas |
| POST | `/usuarios` | Dueño | Crea una cuenta |
| PUT | `/usuarios/:id` | Dueño | Edita una cuenta o restablece su contraseña |
| PATCH | `/usuarios/:id/estado` | Dueño | Desactiva o reactiva una cuenta |

### Agenda

| Método | Dirección | Rol | Función |
|---|---|---|---|
| POST | `/agenda/resumen-tarifario` | Dueño | Calcula el valor sin guardar |
| POST | `/agenda/transmisiones` | Dueño | Crea una cotización |
| GET | `/agenda/transmisiones?desde=&hasta=` | Dueño, Contador | Lista las transmisiones de un rango |
| GET | `/agenda/transmisiones/:id` | Dueño, Contador | Obtiene la ficha, con sus acuerdos e ingresos |
| POST | `/agenda/transmisiones/:id/garantia` | Contador | Registra la garantía |
| PATCH | `/agenda/transmisiones/:id/autorizar` | Dueño | Autoriza la salida a terreno |
| PATCH | `/agenda/transmisiones/:id/cerrar` | Dueño | Cierra la transmisión |

### Auspicios (solo Dueño)

| Método | Dirección | Función |
|---|---|---|
| GET | `/auspicios/auspiciadores` | Lista las marcas y su cumplimiento |
| POST | `/auspicios/auspiciadores` | Registra una marca |
| GET | `/auspicios/auspiciadores/:id` | Obtiene el historial de una marca |
| PATCH | `/auspicios/auspiciadores/:id/lista-negra` | Marca como moroso |
| PATCH | `/auspicios/auspiciadores/:id/regularizar` | Retira de la lista negra |
| GET | `/auspicios/acuerdos?situacion=` | Lista acuerdos. Filtros: `PENDIENTE`, `VENCIDO`, `CUMPLIDO` |
| POST | `/auspicios/acuerdos` | Registra un acuerdo |
| PATCH | `/auspicios/acuerdos/:id/cumplimiento` | Registra el cumplimiento |

### Catálogos y comprobantes

| Método | Dirección | Rol | Función |
|---|---|---|---|
| GET | `/catalogos/funciones`, `/catalogos/clientes` | Todos | Funciones del personal y clientes |
| GET | `/catalogos/transmisiones`, `/catalogos/colaboradores` | Todos | Búsqueda para formularios |
| POST | `/comprobantes` | Contador | Sube un comprobante (PDF o imagen, hasta 5 MB) |
| GET | `/comprobantes/:id/archivo` | Dueño, Contador | Descarga un comprobante |

La API de Personal (`/personal/...`) ya está disponible para el Dueño; su pantalla está en desarrollo.

### Códigos de respuesta

| Código | Significado |
|---|---|
| 400 | Los datos no son válidos o el cuerpo no es un JSON válido |
| 401 | No hay sesión, la sesión expiró o la cuenta fue desactivada |
| 403 | El rol no tiene permiso |
| 404 | El registro no existe |
| 409 | La operación va contra una regla del negocio |

## Pruebas

```bash
cd server && npm test
cd client && npm test
```

Las pruebas automáticas cubren las reglas tarifarias y de garantía, los vencimientos, el cumplimiento y la suma de aportes de auspicio, las reglas de cuentas de usuario, las reglas de personal, los cálculos de fechas y los formatos del cliente.

La API se prueba además con una colección de Postman (61 casos de Acceso, Agenda y Auspicios), documentada en el entregable de pruebas del proyecto.

## Producción

En producción se ejecutan dos procesos con PM2: la API (`node index.js` en `server/`) y el cliente compilado (`pm2 serve dist <puerto> --spa` en `client/`). Antes de compilar, `VITE_API_URL` debe contener la dirección pública completa de la API, porque el cliente en producción no tiene el proxy de Vite. En el servidor, `JWT_SECRET` debe ser una clave larga, aleatoria y distinta de la de desarrollo.

## Limitaciones conocidas

- El cierre de una transmisión requiere registrar el retorno de sus equipos, lo que pertenece al módulo Inventario. Por ahora solo pueden cerrarse las transmisiones de los datos de ejemplo que ya tienen ese retorno.
- La asignación de personal a una transmisión será posible desde la pantalla cuando se complete el módulo Personal.
- El panel principal (Tablero) aún no muestra indicadores: después de iniciar sesión se abre su página “En construcción”.

## Flujo de desarrollo

- `main` contiene las versiones entregadas y `dev` integra el trabajo en curso.
- Cada función se desarrolla en su propia rama (`feature/<funcion>`) creada desde `dev` y se integra mediante un Pull Request revisado. Las correcciones usan ramas `fix/<tema>`.
- Los commits siguen el formato `tipo(alcance): descripción`.
