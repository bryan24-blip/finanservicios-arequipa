/* ============================================================
   app.js  –  FinanServicios Arequipa
   Avance 03 – Taller de Programación Web
   Flores Cañazaca, Bryan Alexander
   ============================================================ */

/* ─── k. Tipografía externa (Google Fonts) ─────────────────── */
(function inyectarFuente() {
  const link = document.createElement("link");
  link.rel  = "stylesheet";
  link.href = "https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap";
  document.head.appendChild(link);
  document.body.style.fontFamily = "'Poppins', 'Trebuchet MS', sans-serif";
})();

/* ─── l. Variables, constantes y arreglos ───────────────────── */
const EMPRESA   = "FinanServicios Arequipa";  // constante
const ANIO      = 2026;                        // constante numérica

var nombreUsuario   = "";          // variable simple
var servicioElegido = "";          // variable simple

// Arreglo unidimensional – servicios financieros
const servicios1D = [
  "Cuentas de Ahorro",
  "Préstamos Personales",
  "Casa de Cambio",
  "Casa de Empeños",
  "Banca Digital"
];

// Arreglo bidimensional – [servicio, tasa_referencial, plazo_max]
const servicios2D = [
  ["Préstamo Personal",  "12% anual",  "60 meses"],
  ["Préstamo Hipotecario","8% anual",  "240 meses"],
  ["Préstamo Vehicular", "10% anual",  "72 meses"],
  ["Microcrédito",       "18% anual",  "24 meses"]
];

// Operadores aritméticos y lógicos – simulador de cuota
function calcularCuota(monto, tasaMensual, plazo) {
  // Fórmula de amortización francesa
  if (plazo <= 0 || tasaMensual < 0) return 0;
  if (tasaMensual === 0) return monto / plazo;
  const r  = tasaMensual / 100;
  const cuota = (monto * r * Math.pow(1 + r, plazo)) / (Math.pow(1 + r, plazo) - 1);
  return Math.round(cuota * 100) / 100;
}

/* ─── m. Estructuras de control y funciones ─────────────────── */

// IF-ELSE: clasificar monto de préstamo
function clasificarPrestamo(monto) {
  var clasificacion;
  if (monto <= 0) {
    clasificacion = "Monto inválido";
  } else if (monto < 5000) {
    clasificacion = "Microcrédito";
  } else if (monto < 20000) {
    clasificacion = "Préstamo Pequeño";
  } else if (monto < 100000) {
    clasificacion = "Préstamo Mediano";
  } else {
    clasificacion = "Préstamo Grande";
  }
  return clasificacion;
}

// SWITCH-CASE: descripción de servicio según tipo
function descripcionServicio(tipo) {
  var desc;
  switch (tipo.toLowerCase()) {
    case "ahorro":
      desc = "Cuenta de ahorro: genera intereses y no tiene costos de mantenimiento.";
      break;
    case "prestamo":
      desc = "Préstamo: financiamiento a cuotas con tasa fija o variable.";
      break;
    case "cambio":
      desc = "Casa de cambio: conversión de divisas al mejor tipo de cambio.";
      break;
    case "empeno":
      desc = "Casa de empeño: préstamo con garantía de objetos de valor.";
      break;
    default:
      desc = "Servicio no reconocido. Consulte con un asesor.";
  }
  return desc;
}

// FOR: mostrar servicios 1D en consola
function mostrarServicios1D() {
  console.log("=== Servicios disponibles ===");
  for (let i = 0; i < servicios1D.length; i++) {
    console.log((i + 1) + ". " + servicios1D[i]);
  }
}
mostrarServicios1D();

// FOR-EACH: iterar arreglo 2D
function mostrarServicios2D() {
  console.log("=== Tabla de Préstamos ===");
  servicios2D.forEach(function(fila, idx) {
    console.log(
      "Producto: " + fila[0] +
      " | Tasa: "  + fila[1] +
      " | Plazo: " + fila[2]
    );
  });
}
mostrarServicios2D();

// WHILE: contador regresivo educativo
function contadorRegresivo(inicio) {
  var n = inicio;
  var resultado = "";
  while (n >= 0) {
    resultado += n + " ";
    n--;
  }
  return resultado.trim();
}

/* ─── n. DOM y propiedades de navegación ───────────────────── */

function inyectarInfoNavegador() {
  const contenedor = document.getElementById("nav-info");
  if (!contenedor) return;

  // navigator
  const nav     = window.navigator;
  // location
  const loc     = window.location;
  // screen
  const scr     = window.screen;
  // history
  const hist    = window.history;

  const info = [
    ["Navegador",        nav.appName],
    ["User Agent",       nav.userAgent.substring(0, 60) + "..."],
    ["Idioma",           nav.language],
    ["Plataforma",       nav.platform],
    ["En línea",         nav.onLine ? "Sí" : "No"],
    ["URL actual",       loc.href],
    ["Protocolo",        loc.protocol],
    ["Hostname",         loc.hostname || "localhost"],
    ["Ruta",             loc.pathname],
    ["Resolución",       scr.width + " x " + scr.height + " px"],
    ["Profundidad color",scr.colorDepth + " bits"],
    ["Entradas historial", hist.length]
  ];

  let html = "<table><thead><tr><th>Propiedad</th><th>Valor</th></tr></thead><tbody>";
  info.forEach(function(par) {
    html += "<tr><td><strong>" + par[0] + "</strong></td><td>" + par[1] + "</td></tr>";
  });
  html += "</tbody></table>";
  contenedor.innerHTML = html;
}

/* ─── o. Menú responsivo (hamburguesa) y ventanas flotantes ─── */

// Hamburguesa
function initMenuHamburguesa() {
  const btn  = document.getElementById("menu-toggle");
  const menu = document.getElementById("main-nav-list");
  if (!btn || !menu) return;

  btn.addEventListener("click", function () {
    const abierto = menu.classList.toggle("nav-open");
    btn.setAttribute("aria-expanded", abierto);
    btn.textContent = abierto ? "✕" : "☰";
  });

  // Cerrar al hacer click fuera
  document.addEventListener("click", function (e) {
    if (!btn.contains(e.target) && !menu.contains(e.target)) {
      menu.classList.remove("nav-open");
      btn.setAttribute("aria-expanded", false);
      btn.textContent = "☰";
    }
  });
}

// Ventana flotante / modal genérico
function abrirModal(idModal) {
  const modal = document.getElementById(idModal);
  if (!modal) return;
  modal.classList.add("modal-visible");
  document.body.style.overflow = "hidden";
}

function cerrarModal(idModal) {
  const modal = document.getElementById(idModal);
  if (!modal) return;
  modal.classList.remove("modal-visible");
  document.body.style.overflow = "";
}

// Cerrar modal con ESC
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape") {
    document.querySelectorAll(".modal.modal-visible").forEach(function (m) {
      m.classList.remove("modal-visible");
      document.body.style.overflow = "";
    });
  }
});

// Cerrar al hacer click en el fondo oscuro
document.addEventListener("click", function (e) {
  if (e.target.classList.contains("modal")) {
    e.target.classList.remove("modal-visible");
    document.body.style.overflow = "";
  }
});

/* ─── Calculadora de cuota (usa prompt/confirm/alert según m.) ─ */
function abrirCalculadora() {
  // prompt – entrada de datos
  var montoStr = prompt("Ingrese el monto del préstamo (S/):", "10000");
  if (montoStr === null) return;                      // cancelado

  var monto = parseFloat(montoStr);

  // if-else para validar
  if (isNaN(monto) || monto <= 0) {
    alert("⚠️ Monto inválido. Por favor ingrese un número positivo.");
    return;
  }

  var tasaStr = prompt("Ingrese la tasa mensual (%):", "1.5");
  if (tasaStr === null) return;
  var tasa = parseFloat(tasaStr);

  if (isNaN(tasa) || tasa < 0) {
    alert("⚠️ Tasa inválida.");
    return;
  }

  var plazoStr = prompt("Ingrese el plazo en meses:", "24");
  if (plazoStr === null) return;
  var plazo = parseInt(plazoStr);

  if (isNaN(plazo) || plazo <= 0) {
    alert("⚠️ Plazo inválido.");
    return;
  }

  var cuota = calcularCuota(monto, tasa, plazo);
  var tipo  = clasificarPrestamo(monto);
  var total = Math.round(cuota * plazo * 100) / 100;

  // confirm – confirmación
  var continuar = confirm(
    "Resumen del préstamo:\n" +
    "─────────────────────\n" +
    "Monto solicitado : S/ " + monto.toFixed(2) + "\n" +
    "Tasa mensual     : " + tasa + "%\n" +
    "Plazo            : " + plazo + " meses\n" +
    "Cuota mensual    : S/ " + cuota + "\n" +
    "Total a pagar    : S/ " + total + "\n" +
    "Tipo de préstamo : " + tipo + "\n\n" +
    "¿Desea simular otra vez?"
  );

  // alert – resultado
  alert("✅ Simulación completada para " + EMPRESA + " — " + ANIO);

  if (continuar) abrirCalculadora();
}

/* ─── Tooltip flotante para nav links ───────────────────────── */
function initTooltips() {
  document.querySelectorAll(".nav a").forEach(function (enlace) {
    enlace.addEventListener("mouseenter", function (e) {
      var tip = document.createElement("div");
      tip.className = "tooltip-fs";
      tip.textContent = "Ir a " + enlace.textContent.trim();
      document.body.appendChild(tip);

      var rect = enlace.getBoundingClientRect();
      tip.style.top  = (rect.bottom + window.scrollY + 4) + "px";
      tip.style.left = (rect.left  + window.scrollX)     + "px";

      enlace._tooltip = tip;
    });

    enlace.addEventListener("mouseleave", function () {
      if (enlace._tooltip) {
        enlace._tooltip.remove();
        enlace._tooltip = null;
      }
    });
  });
}

/* ─── Resaltar enlace activo en navegación ──────────────────── */
function marcarEnlaceActivo() {
  const ruta = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav a").forEach(function (a) {
    const href = a.getAttribute("href");
    if (href === ruta) a.classList.add("active");
  });
}

/* ─── Año dinámico en footer ────────────────────────────────── */
function actualizarAnioFooter() {
  document.querySelectorAll(".anio-footer").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
}

/* ─── Inicialización global (DOMContentLoaded) ──────────────── */
document.addEventListener("DOMContentLoaded", function () {
  initMenuHamburguesa();
  inyectarInfoNavegador();
  initTooltips();
  marcarEnlaceActivo();
  actualizarAnioFooter();

  console.log(
    "✅ " + EMPRESA + " cargado correctamente.\n" +
    "Servicios disponibles: " + servicios1D.length + "\n" +
    "Contador regresivo demo: " + contadorRegresivo(5)
  );
});
