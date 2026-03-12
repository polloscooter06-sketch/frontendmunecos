const API_URL = "https://backendmunecos-1.onrender.com";
const token = localStorage.getItem("token");

if (!token) {
  window.location.href = "index.html";
}

let idActual = null;
function irACrear() {
  window.location.href = "crear.html";
}
// 🔹 Filtro por estado
document.getElementById("filtroEstado").addEventListener("change", cargarMunecos);

// 🔹 Cargar herramientas
async function cargarMunecos() {
  const res = await fetch(`${API_URL}/herramientas`, {
    headers: {
      "Authorization": `Bearer ${token}`
    }
  });

  const data = await res.json();
  let herramientas = data.data;

  const filtro = document.getElementById("filtroEstado").value;
  const buscarBase = document.getElementById("buscarBase").value.toLowerCase();


  if (filtro !== "") {
    herramientas = herramientas.filter(h => h.estado === filtro);
  }
  if (buscarBase !== "") {
    herramientas = herramientas.filter(h =>
     h.numero_base.toString().toLowerCase().includes(buscarBase)
    );
  }
  const lista = document.getElementById("lista");
  const listaCards = document.getElementById("listaCards");

  lista.innerHTML = "";
  listaCards.innerHTML = "";
  herramientas.forEach(h => {

  let color = "black";

  if (h.estado === "STOCK") color = "green";
  if (h.estado === "ALQUILER") color = "blue";
  if (h.estado === "MANTENIMIENTO") color = "orange";
  if (h.estado === "VENDIDO") color = "red";

  lista.innerHTML += `
    
    <tr>

      <td>${h.numero_base}</td>

      <td>${h.figura}</td>

      <td style="color:${color}; font-weight:bold;">
        ${h.estado}
      </td>

      <td>${h.cliente || "-"}</td>

      <td>${h.localidad || "-"}</td>

      <td>${h.negocio || "-"}</td>

      <td>${h.pendientes || "-"}</td>

      <td>${h.ultimo_recaudo || "-"}</td>

      <td>
        <button onclick="abrirModalEstado(${h.id}, '${h.estado}')">
          Estado
        </button>

        <button onclick="registrarRecaudo(${h.id})">
          Recaudo
        </button>
      </td>

    </tr>
  `;
  listaCards.innerHTML += `
  <div class="card" style="border-left:5px solid ${color}">

    <h3>${h.figura}</h3>

    <p><strong>Base:</strong> ${h.numero_base}</p>

    <p style="color:${color}; font-weight:bold;">
      ${h.estado}
    </p>

    ${h.cliente ? `<p><strong>Cliente:</strong> ${h.cliente}</p>` : ""}

    ${h.localidad ? `<p><strong>Localidad:</strong> ${h.localidad}</p>` : ""}

    ${h.negocio ? `<p><strong>Negocio:</strong> ${h.negocio}</p>` : ""}

    ${h.ultimo_recaudo ? `<p><strong> Ultimo recaudo:</strong> ${h.ultimo_recaudo}</p>` : ""}

    ${h.pendientes ? `<p><strong>Pendientes:</strong> ${h.pendientes}</p>` : ""}

    <button onclick="abrirModalEstado(${h.id}, '${h.estado}')">
      Cambiar Estado
    </button>

    <button onclick="registrarRecaudo(${h.id})">
      Recaudo
    </button>

  </div>
`;
});
}

function abrirModalCrear(){
  document.getElementById("modalCrear").style.display = "block";
}

function cerrarModalCrear(){
  document.getElementById("modalCrear").style.display = "none";
}
// 🔹 Abrir modal para cambiar estado
function abrirModalEstado(id, estadoActual) {
  idActual = id;

  document.getElementById("nuevo_estado").value = estadoActual;
  document.getElementById("modalEstado").style.display = "block";

  toggleCamposEstado();
 
}
function toggleCrearCampos(){

  const estado = document.getElementById("crear_estado").value;

  const campos = document.getElementById("crearCamposAlquiler");

  if(estado === "ALQUILER"){
    campos.style.display = "block";
  }else{
    campos.style.display = "none";
  }

}
// 🔹 Mostrar campos si es ALQUILADO
function toggleCamposEstado() {
  const estado = document.getElementById("nuevo_estado").value;
  const camposAlquiler = document.getElementById("camposAlquiler");
  const camposMantenimiento = document.getElementById("camposMantenimiento");
  
  camposAlquiler.style.display = "none";
  camposMantenimiento.style.display = "none";

  if (estado === "ALQUILER") {
    camposAlquiler.style.display = "block";
  }if (estado ==="MANTENIMIENTO"){
     camposMantenimiento.style.display = "block";
  } else {
    campos.style.display = "none";
  }
}
async function crearMuneco(){

  const data = {
    numero_base: document.getElementById("crear_numero_base").value,
    figura: document.getElementById("crear_figura").value,
    estado: document.getElementById("crear_estado").value,
    localidad: document.getElementById("crear_localidad").value,
    direccion: document.getElementById("crear_direccion").value,
    negocio: document.getElementById("crear_negocio").value,
    cliente: document.getElementById("crear_cliente").value,
    cc: document.getElementById("crear_cc").value,
    telefono: document.getElementById("crear_telefono").value
  };

  await fetch(`${API_URL}/herramientas`,{
    method:"POST",
    headers:{
      "Content-Type":"application/json",
      "Authorization":`Bearer ${token}`
    },
    body: JSON.stringify(data)
  });

  cerrarModalCrear();
  cargarMunecos();
}
// 🔹 Confirmar cambio de estado
async function confirmarCambioEstado() {

  const estado = document.getElementById("nuevo_estado").value;

  let data = { estado };

  if (estado === "ALQUILER") {
    data = {
      estado,
      localidad: document.getElementById("modal_localidad").value,
      direccion: document.getElementById("modal_direccion").value,
      negocio: document.getElementById("modal_negocio").value,
      cliente: document.getElementById("modal_cliente").value,
      cc: document.getElementById("modal_cc").value,
      telefono: document.getElementById("modal_telefono").value
    };
  }if (estado === "MANTENIMIENTO"){
    data ={
      estado,
        pendientes: document.getElementById("modal_pendientes").value
    };
  }

  await fetch(`${API_URL}/herramientas/${idActual}/estado`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify(data)
  });

  cerrarModalEstado();
  cargarMunecos();
}

// 🔹 Cerrar modal
function cerrarModalEstado() {
  document.getElementById("modalEstado").style.display = "none";
}

// 🔹 Registrar recaudo
async function registrarRecaudo(id) {
  await fetch(`${API_URL}/herramientas/${id}/recaudo`, {
    method: "PUT",
    headers: {
      "Authorization": `Bearer ${token}`
    }
  });

  cargarMunecos();
}

// 🔹 Inicializar
cargarMunecos();
setInterval(() => {
  fetch("https://tu-backend.onrender.com/ping");
}, 10 * 60 * 1000);


// 📱 Registrar Service Worker (modo app)
if ("serviceWorker" in navigator) {

  window.addEventListener("load", () => {

    navigator.serviceWorker.register("/service-worker.js")
      .then(reg => {
        console.log("Service Worker registrado", reg);
      })
      .catch(err => {
        console.log("Error registrando SW", err);
      });

  });

}