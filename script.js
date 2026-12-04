// Prototipo: reservas de turismo comunitario
// Todo ocurre en el navegador. Los datos son ficticios y no se guardan.

const CAPACIDAD = 20;

// Salidas de la excursión (datos ficticios)
const salidas = [
  { id: "2026-12-12", texto: "Sábado 12 de diciembre de 2026", cupos: 12 },
  { id: "2026-12-19", texto: "Sábado 19 de diciembre de 2026", cupos: 5 },
  { id: "2026-12-26", texto: "Sábado 26 de diciembre de 2026", cupos: 0 },
  { id: "2027-01-02", texto: "Sábado 2 de enero de 2027", cupos: 18 }
];

let contadorReservas = 0;

// Elementos de la página
const pantallas = {
  inicio: document.getElementById("pantalla-inicio"),
  formulario: document.getElementById("pantalla-formulario"),
  confirmacion: document.getElementById("pantalla-confirmacion")
};
const listaFechas = document.getElementById("lista-fechas");
const formulario = document.getElementById("formulario");
const campoNombre = document.getElementById("nombre");
const campoTelefono = document.getElementById("telefono");
const campoFecha = document.getElementById("fecha");
const campoPersonas = document.getElementById("personas");

const campos = {
  nombre: campoNombre,
  telefono: campoTelefono,
  fecha: campoFecha,
  personas: campoPersonas
};

// ---------- Navegación entre pantallas ----------
function mostrarPantalla(nombre) {
  Object.keys(pantallas).forEach(function (clave) {
    pantallas[clave].hidden = clave !== nombre;
  });
  // Lleva el foco al título para que lectores de pantalla anuncien el cambio
  const titulo = pantallas[nombre].querySelector("h2");
  titulo.focus();
  window.scrollTo(0, 0);
}

function irAlInicio() {
  formulario.reset();
  limpiarErrores();
  pintarFechas();
  pintarSelect();
  mostrarPantalla("inicio");
}

 function irAlFormulario(fechaId) {
     limpiarErrores();
     if (fechaId) {
       campoFecha.value = fechaId;
     }
     mostrarPantalla("formulario");
   }
// ---------- Pantalla 1: tarjetas de fechas ----------
function pintarFechas() {
  listaFechas.innerHTML = "";
  salidas.forEach(function (salida) {
    const item = document.createElement("li");
    item.className = "tarjeta-fecha";

    const info = document.createElement("div");
    const titulo = document.createElement("h3");
    titulo.textContent = salida.texto;
    const detalle = document.createElement("p");
    if (salida.cupos > 0) {
      detalle.textContent = "Cupos disponibles: " + salida.cupos + " de " + CAPACIDAD;
    } else {
      detalle.textContent = "Agotado";
      detalle.className = "agotado";
    }
    info.appendChild(titulo);
    info.appendChild(detalle);

    const boton = document.createElement("button");
    boton.type = "button";
    boton.className = "boton";
    boton.dataset.fecha = salida.id;
    if (salida.cupos > 0) {
      boton.textContent = "Reservar";
      boton.setAttribute("aria-label", "Reservar para el " + salida.texto);
      boton.addEventListener("click", function () {
         irAlFormulario(salida.id);
      });
    } else {
      boton.textContent = "Sin cupos";
      boton.disabled = true;
    }

    item.appendChild(info);
    item.appendChild(boton);
    listaFechas.appendChild(item);
  });
}

// ---------- Pantalla 2: lista desplegable de fechas ----------
function pintarSelect() {
  campoFecha.innerHTML = "";
  const opcionInicial = document.createElement("option");
  opcionInicial.value = "";
  opcionInicial.textContent = "Seleccione una fecha";
  campoFecha.appendChild(opcionInicial);

  salidas.forEach(function (salida) {
    if (salida.cupos > 0) {
      const opcion = document.createElement("option");
      opcion.value = salida.id;
      opcion.textContent = salida.texto;
      campoFecha.appendChild(opcion);
    }
  });
}

// ---------- Validación con mensajes junto a cada campo ----------
function limpiarErrores() {
  Object.keys(campos).forEach(function (clave) {
    document.getElementById("error-" + clave).textContent = "";
    campos[clave].removeAttribute("aria-invalid");
  });
}

function buscarSalida(id) {
  return salidas.find(function (salida) {
    return salida.id === id;
  });
}

function validar() {
  const errores = {};

  if (campoNombre.value.trim().length < 3) {
    errores.nombre = "Escriba un nombre de al menos 3 letras.";
  }

  if (!/^\d{7,8}$/.test(campoTelefono.value.trim())) {
    errores.telefono = "El teléfono debe tener 7 u 8 números, sin espacios ni letras.";
  }

  if (campoFecha.value === "") {
    errores.fecha = "Seleccione una fecha de la lista.";
  }

  const personas = Number(campoPersonas.value);
  if (campoPersonas.value === "" || !Number.isInteger(personas) || personas < 1) {
    errores.personas = "Indique cuántas personas viajan (mínimo 1).";
  } else if (personas > CAPACIDAD) {
    errores.personas = "La capacidad máxima de una salida es de " + CAPACIDAD + " personas.";
  } else if (campoFecha.value !== "") {
    const salida = buscarSalida(campoFecha.value);
    if (personas > salida.cupos) {
      errores.personas = "No hay suficientes cupos en esa fecha.";
    }
  }

  return errores;
}

function mostrarErrores(errores) {
  limpiarErrores();
  let primerCampo = null;
  Object.keys(campos).forEach(function (clave) {
    if (errores[clave]) {
      document.getElementById("error-" + clave).textContent = errores[clave];
      campos[clave].setAttribute("aria-invalid", "true");
      if (primerCampo === null) {
        primerCampo = campos[clave];
      }
    }
  });
  if (primerCampo !== null) {
    primerCampo.focus();
  }
}

// ---------- Envío del formulario ----------
formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const errores = validar();
  if (Object.keys(errores).length > 0) {
    mostrarErrores(errores);
    return;
  }

  // Se leen los valores antes de reiniciar el formulario
  const nombre = campoNombre.value.trim();
  const personas = Number(campoPersonas.value);
  const salida = buscarSalida(campoFecha.value);

  // Simulación: se descuentan los cupos y se genera un número de reserva
  salida.cupos = salida.cupos - personas;
  contadorReservas = contadorReservas + 1;
  const numero = "TC-" + String(contadorReservas).padStart(4, "0");

  document.getElementById("numero-reserva").textContent = numero;
  document.getElementById("resumen-nombre").textContent = nombre;
  document.getElementById("resumen-fecha").textContent = salida.texto;
  document.getElementById("resumen-personas").textContent =
    personas + (personas === 1 ? " persona" : " personas");

  formulario.reset();
  limpiarErrores();
  pintarFechas();
  pintarSelect();
  mostrarPantalla("confirmacion");
});

// ---------- Botones de volver ----------
document.getElementById("volver-formulario").addEventListener("click", irAlInicio);
document.getElementById("volver-confirmacion").addEventListener("click", irAlInicio);

// ---------- Inicio ----------
pintarFechas();
pintarSelect();
