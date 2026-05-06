const contenidos = {
  cuidados:
    "🐾 Cuidados básicos: alimentar, hidratar, limpiar y proteger a las mascotas mejora su bienestar.",
  vacunacion:
    "💉 Vacunación: es importante para prevenir enfermedades y cuidar también la salud comunitaria.",
  adopcion:
    "🏠 Adopción responsable: implica brindar hogar, atención, alimento y compromiso a largo plazo.",
  comunidad:
    "🌎 Impacto comunitario: el cuidado animal también mejora la seguridad, la higiene y la convivencia.",
};

const estadoBotones = {
  cuidados: false,
  vacunacion: false,
  adopcion: false,
  comunidad: false,
};

const imagenesCarrusel = [
  "img/imagen1.jpeg",
  "img/qr_registro_1.png",
  "img/imagen1.jpeg",
];

let indiceActual = 0;

function toggleInfo(tipo, boton) {
  const panel = document.getElementById("panelMensaje");

  if (estadoBotones[tipo]) {
    panel.classList.remove("mostrar");
    panel.innerHTML = "Aquí aparecerá la información interactiva del proyecto.";
    boton.textContent = obtenerTextoMostrar(tipo);
    estadoBotones[tipo] = false;
  } else {
    reiniciarBotonesPanel();
    panel.innerHTML = contenidos[tipo];
    panel.classList.add("mostrar");
    boton.textContent = obtenerTextoOcultar(tipo);
    estadoBotones[tipo] = true;
  }
}

function reiniciarBotonesPanel() {
  estadoBotones.cuidados = false;
  estadoBotones.vacunacion = false;
  estadoBotones.adopcion = false;
  estadoBotones.comunidad = false;

  const botones = document.querySelectorAll(".grid-botones button");
  if (botones[0]) botones[0].textContent = "Mostrar cuidados básicos";
  if (botones[1]) botones[1].textContent = "Mostrar vacunación";
  if (botones[2]) botones[2].textContent = "Mostrar adopción responsable";
  if (botones[3]) botones[3].textContent = "Mostrar impacto comunitario";
}

function obtenerTextoMostrar(tipo) {
  if (tipo === "cuidados") return "Mostrar cuidados básicos";
  if (tipo === "vacunacion") return "Mostrar vacunación";
  if (tipo === "adopcion") return "Mostrar adopción responsable";
  if (tipo === "comunidad") return "Mostrar impacto comunitario";
}

function obtenerTextoOcultar(tipo) {
  if (tipo === "cuidados") return "Ocultar cuidados básicos";
  if (tipo === "vacunacion") return "Ocultar vacunación";
  if (tipo === "adopcion") return "Ocultar adopción responsable";
  if (tipo === "comunidad") return "Ocultar impacto comunitario";
}

function toggleDatoCurioso(boton) {
  const dato = document.getElementById("datoCurioso");

  if (dato.classList.contains("mostrar")) {
    dato.classList.remove("mostrar");
    boton.textContent = "Mostrar dato curioso";
  } else {
    dato.classList.add("mostrar");
    boton.textContent = "Ocultar dato curioso";
  }
}

function toggleFAQ(elemento) {
  const item = elemento.parentElement;
  const abierto = item.classList.contains("active");

  document.querySelectorAll(".faq-item").forEach((faq) => {
    faq.classList.remove("active");
  });

  if (!abierto) {
    item.classList.add("active");
  }
}

function abrirModal() {
  document.getElementById("modalProyecto").style.display = "flex";
  document.body.classList.add("modal-abierto");
}

function cerrarModal() {
  document.getElementById("modalProyecto").style.display = "none";
  document.body.classList.remove("modal-abierto");
}

window.onclick = function (event) {
  const modal = document.getElementById("modalProyecto");
  if (event.target === modal) {
    cerrarModal();
  }
};

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    cerrarModal();
  }
});

function toggleDarkMode() {
  const body = document.body;
  const switchModo = document.getElementById("modoSwitch");

  body.classList.toggle("dark-mode");

  if (body.classList.contains("dark-mode")) {
    localStorage.setItem("modo", "oscuro");
    switchModo.checked = true;
  } else {
    localStorage.setItem("modo", "claro");
    switchModo.checked = false;
  }
}

function aplicarModoGuardado() {
  const modo = localStorage.getItem("modo");
  const switchModo = document.getElementById("modoSwitch");

  if (modo === "oscuro") {
    document.body.classList.add("dark-mode");
    switchModo.checked = true;
  } else {
    document.body.classList.remove("dark-mode");
    switchModo.checked = false;
  }
}

function cambiarColorSeccion(boton) {
  const seccion = document.getElementById("pec");
  const feedback = document.getElementById("feedbackVisual");

  seccion.classList.toggle("pec-activo");
  feedback.classList.add("mostrar-feedback");

  if (seccion.classList.contains("pec-activo")) {
    boton.textContent = "Quitar resaltado";
    feedback.textContent = "Se aplicó un resaltado visual a la sección.";
  } else {
    boton.textContent = "Resaltar esta sección";
    feedback.textContent = "Se quitó el resaltado visual de la sección.";
  }

  setTimeout(() => {
    feedback.classList.remove("mostrar-feedback");
  }, 2200);
}

function moverCarrusel(direccion) {
  indiceActual += direccion;

  if (indiceActual < 0) {
    indiceActual = imagenesCarrusel.length - 1;
  }

  if (indiceActual >= imagenesCarrusel.length) {
    indiceActual = 0;
  }

  actualizarCarrusel();
}

function irAImagen(indice) {
  indiceActual = indice;
  actualizarCarrusel();
}

function actualizarCarrusel() {
  const imagen = document.getElementById("imagenCarrusel");
  const puntos = document.querySelectorAll(".punto");

  imagen.src = imagenesCarrusel[indiceActual];

  puntos.forEach((punto) => punto.classList.remove("activo"));
  if (puntos[indiceActual]) {
    puntos[indiceActual].classList.add("activo");
  }
}

function volverArriba() {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
}

window.addEventListener("load", () => {
  aplicarModoGuardado();
  actualizarCarrusel();
});

const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let valido = true;

  const nombre = document.getElementById("nombre");
  const correo = document.getElementById("correo");
  const telefono = document.getElementById("telefono");
  const mensaje = document.getElementById("mensaje");

  limpiarErrores();

  // ===== VALIDACIONES =====

  // Nombre
  if (nombre.value.trim() === "") {
    mostrarError(nombre, "El nombre es obligatorio");
    valido = false;
  }

  // Correo
  const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!regexCorreo.test(correo.value.trim())) {
    mostrarError(correo, "Correo no válido");
    valido = false;
  }

  // Teléfono (solo números, mínimo 10 dígitos)
  const regexTelefono = /^[0-9]{10,}$/;
  if (!regexTelefono.test(telefono.value.trim())) {
    mostrarError(telefono, "Teléfono inválido (mínimo 10 dígitos)");
    valido = false;
  }

  // Mensaje
  if (mensaje.value.trim() === "") {
    mostrarError(mensaje, "El mensaje es obligatorio");
    valido = false;
  }

  // ===== SI TODO ESTÁ BIEN =====
  if (valido) {
    document.getElementById("formSuccess").textContent =
      "Mensaje enviado correctamente ✅";

    form.reset();
  }
});

// ===== FUNCIONES =====

function mostrarError(input, mensaje) {
  const small = input.parentElement.querySelector(".error");
  small.textContent = mensaje;
  input.classList.add("invalido");
}

function limpiarErrores() {
  document.querySelectorAll(".error").forEach((el) => {
    el.textContent = "";
  });

  document.querySelectorAll("input, textarea").forEach((el) => {
    el.classList.remove("invalido");
  });

  document.getElementById("formSuccess").textContent = "";
}
