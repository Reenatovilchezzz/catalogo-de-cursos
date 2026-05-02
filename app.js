let todosLosCursos = [];
let cursosFiltrados = [];

document.addEventListener("DOMContentLoaded", () => {
  cargarCursos();
  configurarEventos();
});

async function cargarCursos() {
  try {
    const response = await fetch("courses.json");
    todosLosCursos = await response.json();
    cursosFiltrados = todosLosCursos;
    mostrarCursos(cursosFiltrados);
    llenarSelectCursos();
  } catch (error) {
    console.error("Error cargando cursos:", error);
  }
}

function mostrarCursos(cursos) {
  const catalogo = document.getElementById("catalogo-cursos");
  catalogo.innerHTML = "";

  cursos.forEach((curso) => {
    const tarjeta = document.createElement("div");
    tarjeta.className = "tarjeta-curso";
    tarjeta.innerHTML = `
            <img src="${curso.imagen}" alt="${curso.nombre}">
            <div class="tarjeta-info">
                <h3>${curso.nombre}</h3>
                <p><strong>Categoría:</strong> ${curso.categoria} - ${curso.nivel}</p>
                <p><strong>Profesor:</strong> ${curso.profesor}</p>
                <p><strong>Duración:</strong> ${curso.duracion}</p>
                <p class="precio">$${curso.precio}</p>
                <span class="estado ${curso.disponible ? "disponible" : "no-disponible"}">
                    ${curso.disponible ? "Disponible" : "No disponible"}
                </span>
                <button class="btn-ver-mas" data-id="${curso.id}">Ver más</button>
            </div>
        `;
    catalogo.appendChild(tarjeta);
  });

  document.querySelectorAll(".btn-ver-mas").forEach((btn) => {
    btn.addEventListener("click", (e) => mostrarDetalle(e.target.dataset.id));
  });
}

function configurarEventos() {
  document.getElementById("buscador").addEventListener("input", aplicarFiltros);

  document.querySelectorAll(".btn-categoria").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      document
        .querySelectorAll(".btn-categoria")
        .forEach((b) => b.classList.remove("active"));
      e.target.classList.add("active");
      aplicarFiltros();
    });
  });

  document
    .querySelector(".cerrar-modal")
    .addEventListener("click", cerrarModal);
  document.getElementById("modal-detalle").addEventListener("click", (e) => {
    if (e.target.id === "modal-detalle") cerrarModal();
  });

  document
    .getElementById("form-consulta")
    .addEventListener("submit", validarFormulario);
}

function aplicarFiltros() {
  const textoBusqueda = document.getElementById("buscador").value.toLowerCase();
  const categoriaActiva = document.querySelector(".btn-categoria.active")
    .dataset.categoria;

  cursosFiltrados = todosLosCursos.filter((curso) => {
    const coincideNombre = curso.nombre.toLowerCase().includes(textoBusqueda);
    const coincideCategoria =
      categoriaActiva === "Todos" || curso.categoria === categoriaActiva;
    return coincideNombre && coincideCategoria;
  });

  mostrarCursos(cursosFiltrados);
}

function mostrarDetalle(id) {
  const curso = todosLosCursos.find((c) => c.id == id);
  const detalle = document.getElementById("detalle-curso");

  detalle.innerHTML = `
        <h2>${curso.nombre}</h2>
        <span class="estado ${curso.disponible ? "disponible" : "no-disponible"}">
            ${curso.disponible ? "Disponible" : "No disponible"}
        </span>
        <p>${curso.descripcion}</p>
        <p><strong>Profesor:</strong> ${curso.profesor}</p>
        <p><strong>Duración:</strong> ${curso.duracion}</p>
        <p><strong>Nivel:</strong> ${curso.nivel}</p>
        <p><strong>Precio:</strong> $${curso.precio}</p>
        <h3>Temario:</h3>
        <ul>
            ${curso.temario.map((tema) => `<li>${tema}</li>`).join("")}
        </ul>
    `;

  document.getElementById("modal-detalle").style.display = "block";
}

function cerrarModal() {
  document.getElementById("modal-detalle").style.display = "none";
}

function llenarSelectCursos() {
  const select = document.getElementById("curso-interes");
  todosLosCursos.forEach((curso) => {
    const option = document.createElement("option");
    option.value = curso.nombre;
    option.textContent = curso.nombre;
    select.appendChild(option);
  });
}

function validarFormulario(e) {
  e.preventDefault();
  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const curso = document.getElementById("curso-interes").value;
  const mensaje = document.getElementById("mensaje").value.trim();
  const mensajeForm = document.getElementById("mensaje-form");

  if (nombre && correo && curso && mensaje) {
    mensajeForm.textContent =
      "Consulta enviada correctamente. Te contactaremos pronto.";
    mensajeForm.className = "mensaje-form exito";
    document.getElementById("form-consulta").reset();
  } else {
    mensajeForm.textContent = "Por favor completa todos los campos.";
    mensajeForm.className = "mensaje-form error";
  }
}
