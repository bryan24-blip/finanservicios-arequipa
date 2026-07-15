/* ============================================================
   clases.js  –  FinanServicios Arequipa
   Trabajo Final 04 – Taller de Programación Web
   Flores Cañazaca, Bryan Alexander
   ============================================================
   q. Clases y estructura de datos
   r. Operaciones: insertar, buscar, editar, eliminar, mostrar, ordenar
   ============================================================ */

/* ═══════════════════════════════════════════════════════════
   CLASE: Cliente
   ═══════════════════════════════════════════════════════════ */
class Cliente {
  constructor(id, nombres, apellidos, dni, correo, telefono, servicio) {
    this.id        = id;
    this.nombres   = nombres;
    this.apellidos = apellidos;
    this.dni       = dni;
    this.correo    = correo;
    this.telefono  = telefono;
    this.servicio  = servicio;
    this.fechaReg  = new Date().toLocaleDateString("es-PE");
  }

  // Método: mostrar datos completos
  mostrar() {
    return `[${this.id}] ${this.nombres} ${this.apellidos} | DNI: ${this.dni} | ${this.servicio}`;
  }

  // Método: obtener nombre completo
  nombreCompleto() {
    return `${this.nombres} ${this.apellidos}`;
  }
}

/* ═══════════════════════════════════════════════════════════
   CLASE: Servicio
   ═══════════════════════════════════════════════════════════ */
class Servicio {
  constructor(id, nombre, categoria, descripcion, tasa, estado) {
    this.id          = id;
    this.nombre      = nombre;
    this.categoria   = categoria;
    this.descripcion = descripcion;
    this.tasa        = tasa;          // número
    this.estado      = estado;        // "Activo" / "Inactivo"
  }

  // Método: mostrar resumen
  mostrar() {
    return `[${this.id}] ${this.nombre} | ${this.categoria} | Tasa: ${this.tasa}% | ${this.estado}`;
  }

  // Método: calcular monto con tasa
  aplicarTasa(monto) {
    return Math.round(monto * (1 + this.tasa / 100) * 100) / 100;
  }
}

/* ═══════════════════════════════════════════════════════════
   CLASE: Prestamo
   ═══════════════════════════════════════════════════════════ */
class Prestamo {
  constructor(id, cliente, monto, tasaMensual, plazo, estado) {
    this.id          = id;
    this.cliente     = cliente;       // nombre del cliente
    this.monto       = parseFloat(monto);
    this.tasaMensual = parseFloat(tasaMensual);
    this.plazo       = parseInt(plazo);
    this.estado      = estado;        // "Activo" / "Pagado" / "Mora"
    this.fechaReg    = new Date().toLocaleDateString("es-PE");
  }

  // Método: calcular cuota mensual (fórmula francesa)
  calcularCuota() {
    if (this.tasaMensual === 0) return Math.round((this.monto / this.plazo) * 100) / 100;
    const r = this.tasaMensual / 100;
    const cuota = (this.monto * r * Math.pow(1 + r, this.plazo)) /
                  (Math.pow(1 + r, this.plazo) - 1);
    return Math.round(cuota * 100) / 100;
  }

  // Método: total a pagar
  totalPagar() {
    return Math.round(this.calcularCuota() * this.plazo * 100) / 100;
  }

  // Método: total intereses
  totalIntereses() {
    return Math.round((this.totalPagar() - this.monto) * 100) / 100;
  }

  // Método: mostrar resumen
  mostrar() {
    return `[${this.id}] ${this.cliente} | S/ ${this.monto} | Cuota: S/ ${this.calcularCuota()} | ${this.estado}`;
  }
}

/* ═══════════════════════════════════════════════════════════
   REPOSITORIOS (arreglos que actúan como base de datos)
   ═══════════════════════════════════════════════════════════ */

// ── Arreglo unidimensional de Clientes (datos iniciales)
let repoClientes = [
  new Cliente(1, "Ana", "García Torres",    "45123456", "ana.garcia@email.com",    "987654321", "Préstamos"),
  new Cliente(2, "Luis", "Mamani Quispe",   "43567890", "luis.mamani@email.com",   "976543210", "Casa de Cambio"),
  new Cliente(3, "Rosa", "Flores Cáceres",  "47890123", "rosa.flores@email.com",   "965432109", "Cuentas de Ahorro"),
  new Cliente(4, "Juan", "Huanca Peralta",  "41234567", "juan.huanca@email.com",   "954321098", "Casa de Empeños"),
  new Cliente(5, "María","Condori Apaza",   "48901234", "maria.condori@email.com", "943210987", "Préstamos"),
];

// ── Arreglo unidimensional de Servicios
let repoServicios = [
  new Servicio(1, "Cuenta Ahorro",       "Cuentas",    "Sin mantenimiento, acceso banca móvil",        3.2,  "Activo"),
  new Servicio(2, "Préstamo Personal",   "Préstamos",  "Financiamiento a cuotas fijas hasta 60 meses", 12.0, "Activo"),
  new Servicio(3, "Casa de Cambio USD",  "Cambio",     "Compra/venta de dólares al mejor tipo",        0.5,  "Activo"),
  new Servicio(4, "Empeño de Joyas",     "Empeños",    "Préstamo con garantía de joyas de oro",        15.0, "Activo"),
  new Servicio(5, "Préstamo Vehicular",  "Préstamos",  "Financiamiento de autos hasta 72 meses",       10.0, "Activo"),
  new Servicio(6, "Cuenta Joven",        "Cuentas",    "Beneficios para estudiantes",                   2.9, "Inactivo"),
];

// ── Arreglo unidimensional de Préstamos
let repoPrestamos = [
  new Prestamo(1, "Ana García Torres",   10000, 1.5, 24, "Activo"),
  new Prestamo(2, "Luis Mamani Quispe",   5000, 1.8, 12, "Pagado"),
  new Prestamo(3, "Rosa Flores Cáceres", 20000, 1.2, 36, "Activo"),
  new Prestamo(4, "Juan Huanca Peralta",  3000, 2.0,  6, "Mora"),
  new Prestamo(5, "María Condori Apaza", 15000, 1.5, 48, "Activo"),
];

// ── Arreglo bidimensional: resumen estadístico [categoria, cantidad, monto_total]
const estadisticas2D = [
  ["Cuentas",   2,  0],
  ["Préstamos", 2,  25000],
  ["Cambio",    1,  0],
  ["Empeños",   1,  3000],
];

// Contador de IDs
let contadorCliente  = repoClientes.length  + 1;
let contadorServicio = repoServicios.length + 1;
let contadorPrestamo = repoPrestamos.length + 1;

/* ═══════════════════════════════════════════════════════════
   OPERACIONES CRUD — CLIENTES
   ═══════════════════════════════════════════════════════════ */

// r. INSERTAR cliente
function insertarCliente(nombres, apellidos, dni, correo, telefono, servicio) {
  // Validación IF-ELSE
  if (!nombres || !apellidos || !dni || !correo) {
    return { ok: false, msg: "Todos los campos son obligatorios." };
  }
  if (dni.length !== 8 || isNaN(dni)) {
    return { ok: false, msg: "El DNI debe tener 8 dígitos numéricos." };
  }
  // Buscar duplicado
  const existe = repoClientes.find(c => c.dni === dni);
  if (existe) {
    return { ok: false, msg: `Ya existe un cliente con DNI ${dni}.` };
  }
  const nuevo = new Cliente(contadorCliente++, nombres, apellidos, dni, correo, telefono, servicio);
  repoClientes.push(nuevo);
  return { ok: true, msg: `Cliente "${nuevo.nombreCompleto()}" registrado con ID ${nuevo.id}.`, data: nuevo };
}

// r. BUSCAR cliente por DNI o nombre
function buscarCliente(termino) {
  if (!termino) return repoClientes;
  const t = termino.toLowerCase();
  return repoClientes.filter(c =>
    c.dni.includes(t) ||
    c.nombres.toLowerCase().includes(t) ||
    c.apellidos.toLowerCase().includes(t)
  );
}

// r. EDITAR cliente
function editarCliente(id, datos) {
  const idx = repoClientes.findIndex(c => c.id === parseInt(id));
  if (idx === -1) return { ok: false, msg: `No se encontró cliente con ID ${id}.` };
  // Actualizar solo campos enviados
  if (datos.nombres)   repoClientes[idx].nombres   = datos.nombres;
  if (datos.apellidos) repoClientes[idx].apellidos = datos.apellidos;
  if (datos.correo)    repoClientes[idx].correo    = datos.correo;
  if (datos.telefono)  repoClientes[idx].telefono  = datos.telefono;
  if (datos.servicio)  repoClientes[idx].servicio  = datos.servicio;
  return { ok: true, msg: `Cliente ID ${id} actualizado correctamente.`, data: repoClientes[idx] };
}

// r. ELIMINAR cliente
function eliminarCliente(id) {
  const idx = repoClientes.findIndex(c => c.id === parseInt(id));
  if (idx === -1) return { ok: false, msg: `No se encontró cliente con ID ${id}.` };
  const eliminado = repoClientes.splice(idx, 1)[0];
  return { ok: true, msg: `Cliente "${eliminado.nombreCompleto()}" eliminado.` };
}

// r. MOSTRAR todos los clientes (consola)
function mostrarClientes() {
  console.log("=== CLIENTES REGISTRADOS ===");
  repoClientes.forEach(c => console.log(c.mostrar()));
}

// r. ORDENAR clientes
function ordenarClientes(criterio) {
  switch (criterio) {
    case "nombre":
      return [...repoClientes].sort((a, b) => a.nombres.localeCompare(b.nombres));
    case "apellido":
      return [...repoClientes].sort((a, b) => a.apellidos.localeCompare(b.apellidos));
    case "id":
      return [...repoClientes].sort((a, b) => a.id - b.id);
    case "servicio":
      return [...repoClientes].sort((a, b) => a.servicio.localeCompare(b.servicio));
    default:
      return repoClientes;
  }
}

/* ═══════════════════════════════════════════════════════════
   OPERACIONES CRUD — SERVICIOS
   ═══════════════════════════════════════════════════════════ */

function insertarServicio(nombre, categoria, descripcion, tasa, estado) {
  if (!nombre || !categoria || !descripcion) {
    return { ok: false, msg: "Nombre, categoría y descripción son obligatorios." };
  }
  const nuevo = new Servicio(contadorServicio++, nombre, categoria, descripcion, parseFloat(tasa) || 0, estado || "Activo");
  repoServicios.push(nuevo);
  return { ok: true, msg: `Servicio "${nuevo.nombre}" registrado con ID ${nuevo.id}.`, data: nuevo };
}

function buscarServicio(termino) {
  if (!termino) return repoServicios;
  const t = termino.toLowerCase();
  return repoServicios.filter(s =>
    s.nombre.toLowerCase().includes(t) ||
    s.categoria.toLowerCase().includes(t)
  );
}

function editarServicio(id, datos) {
  const idx = repoServicios.findIndex(s => s.id === parseInt(id));
  if (idx === -1) return { ok: false, msg: `No se encontró servicio con ID ${id}.` };
  if (datos.nombre)      repoServicios[idx].nombre      = datos.nombre;
  if (datos.categoria)   repoServicios[idx].categoria   = datos.categoria;
  if (datos.descripcion) repoServicios[idx].descripcion = datos.descripcion;
  if (datos.tasa !== undefined) repoServicios[idx].tasa = parseFloat(datos.tasa);
  if (datos.estado)      repoServicios[idx].estado      = datos.estado;
  return { ok: true, msg: `Servicio ID ${id} actualizado.`, data: repoServicios[idx] };
}

function eliminarServicio(id) {
  const idx = repoServicios.findIndex(s => s.id === parseInt(id));
  if (idx === -1) return { ok: false, msg: `No se encontró servicio con ID ${id}.` };
  const eliminado = repoServicios.splice(idx, 1)[0];
  return { ok: true, msg: `Servicio "${eliminado.nombre}" eliminado.` };
}

function ordenarServicios(criterio) {
  switch (criterio) {
    case "nombre":    return [...repoServicios].sort((a, b) => a.nombre.localeCompare(b.nombre));
    case "tasa":      return [...repoServicios].sort((a, b) => a.tasa - b.tasa);
    case "categoria": return [...repoServicios].sort((a, b) => a.categoria.localeCompare(b.categoria));
    default:          return repoServicios;
  }
}

/* ═══════════════════════════════════════════════════════════
   OPERACIONES CRUD — PRÉSTAMOS
   ═══════════════════════════════════════════════════════════ */

function insertarPrestamo(cliente, monto, tasaMensual, plazo, estado) {
  if (!cliente || !monto || !plazo) {
    return { ok: false, msg: "Cliente, monto y plazo son obligatorios." };
  }
  if (parseFloat(monto) <= 0) return { ok: false, msg: "El monto debe ser mayor a 0." };
  if (parseInt(plazo) <= 0)   return { ok: false, msg: "El plazo debe ser mayor a 0." };
  const nuevo = new Prestamo(contadorPrestamo++, cliente, monto, tasaMensual, plazo, estado || "Activo");
  repoPrestamos.push(nuevo);
  return { ok: true, msg: `Préstamo registrado con ID ${nuevo.id}. Cuota: S/ ${nuevo.calcularCuota()}`, data: nuevo };
}

function buscarPrestamo(termino) {
  if (!termino) return repoPrestamos;
  const t = termino.toLowerCase();
  return repoPrestamos.filter(p =>
    p.cliente.toLowerCase().includes(t) ||
    p.estado.toLowerCase().includes(t)
  );
}

function editarPrestamo(id, datos) {
  const idx = repoPrestamos.findIndex(p => p.id === parseInt(id));
  if (idx === -1) return { ok: false, msg: `No se encontró préstamo con ID ${id}.` };
  if (datos.estado)  repoPrestamos[idx].estado  = datos.estado;
  if (datos.cliente) repoPrestamos[idx].cliente = datos.cliente;
  return { ok: true, msg: `Préstamo ID ${id} actualizado.`, data: repoPrestamos[idx] };
}

function eliminarPrestamo(id) {
  const idx = repoPrestamos.findIndex(p => p.id === parseInt(id));
  if (idx === -1) return { ok: false, msg: `No se encontró préstamo con ID ${id}.` };
  const eliminado = repoPrestamos.splice(idx, 1)[0];
  return { ok: true, msg: `Préstamo ID ${eliminado.id} de "${eliminado.cliente}" eliminado.` };
}

function ordenarPrestamos(criterio) {
  switch (criterio) {
    case "monto":   return [...repoPrestamos].sort((a, b) => a.monto - b.monto);
    case "cliente": return [...repoPrestamos].sort((a, b) => a.cliente.localeCompare(b.cliente));
    case "cuota":   return [...repoPrestamos].sort((a, b) => a.calcularCuota() - b.calcularCuota());
    case "estado":  return [...repoPrestamos].sort((a, b) => a.estado.localeCompare(b.estado));
    default:        return repoPrestamos;
  }
}

// Log inicial al cargar
console.log("✅ clases.js cargado — FinanServicios Arequipa TF04");
console.log("Clientes: " + repoClientes.length + " | Servicios: " + repoServicios.length + " | Préstamos: " + repoPrestamos.length);
mostrarClientes();
