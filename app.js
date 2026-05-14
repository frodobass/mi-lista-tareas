// Aquí guardamos todas las tareas
let tareas = [];

// Esta función se llama cuando el usuario hace clic en "Agregar"
function agregarTarea() {
  let input = document.getElementById("nueva-tarea");
  let texto = input.value;

  if (texto === "") {
    alert("Escribe algo primero");
    return;
  }

  tareas.push({ texto: texto, hecha: false });
  input.value = "";
  mostrarTareas();
}

// Esta función dibuja la lista en pantalla
function mostrarTareas() {
  let lista = document.getElementById("lista");
  lista.innerHTML = "";

  tareas.forEach(function(tarea, indice) {
    let elemento = document.createElement("li");
    elemento.textContent = tarea.texto;
    elemento.onclick = function() {
      tarea.hecha = !tarea.hecha;
      mostrarTareas();
    };
    lista.appendChild(elemento);
  });
}

// Agrega esto al final de tu app.js
let input = document.getElementById("nueva-tarea");

input.addEventListener("keydown", function(evento) {
  if (evento.key === "Enter") {
    agregarTarea();
  }
});

tareas.forEach(function(tarea, indice) {
  let elemento = document.createElement("li");
  elemento.textContent = tarea.texto;

  // Botón de eliminar
  let botonEliminar = document.createElement("button");
  botonEliminar.textContent = "Eliminar";
  botonEliminar.onclick = function() {
    tareas.splice(indice, 1); // elimina 1 elemento en esa posición
    mostrarTareas();
  };

  elemento.appendChild(botonEliminar);
  lista.appendChild(elemento);
});

let pendientes = tareas.filter(function(t) {
  return t.hecha === false;
});

let contador = document.getElementById("contador");
contador.textContent = "Tareas pendientes: " + pendientes.length;

if (tarea.hecha) {
  elemento.classList.add("tarea-hecha");
}

localStorage.setItem("misTareas", JSON.stringify(tareas));

let tareasGuardadas = localStorage.getItem("misTareas");

if (tareasGuardadas) {
  tareas = JSON.parse(tareasGuardadas);
  mostrarTareas();
}