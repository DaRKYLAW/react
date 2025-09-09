
import React, { useState, useEffect } from "react";
import '../style/Todo1.css'
const API_URL = "http://localhost:3001/tareas";

export default function Todo1() {
  const [tareas, setTareas] = useState([]);
  const [nuevaTarea, setNuevaTarea] = useState("");
  const [mensaje, setMensaje] = useState("No existen tareas.");
  <link rel="stylesheet" href="todo.css" />

  useEffect(() => {
    cargarTareas();
  }, []);

  async function cargarTareas() {
    const res = await fetch(API_URL);
    const data = await res.json();
    setTareas(data);
    setMensaje(data.length === 0 ? "No existen tareas." : "");
  }

  async function agregarTarea() {
    const texto = nuevaTarea.trim();
    if (texto === "") {
      alert("Ingrese un texto");
      return;
    }
    const nueva = { texto, completada: false };
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(nueva)
    });
    setNuevaTarea("");
    cargarTareas();
  }

  async function eliminarTarea(id) {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    cargarTareas();
  }

  async function completarTarea(id, estado) {
    await fetch(`${API_URL}/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ completada: estado })
    });
    cargarTareas();
  }

  const tareasCompletadas = tareas.filter(t => t.completada).length;

  return (
    <>
      <h1>Lista de Tareas</h1>
      <div id="contador">Tareas completadas: {tareasCompletadas}</div>
      <input
        type="text"
        id="nuevaTarea"
        placeholder="Escribe una tarea..."
        value={nuevaTarea}
        onChange={e => setNuevaTarea(e.target.value)}
        onKeyPress={e => {
          if (e.key === "Enter") agregarTarea();
        }}
      />
      <button id="btnAgregar" onClick={agregarTarea}>Agregar</button>
      <ul id="listaTareas">
        {tareas.map(tarea => (
          <li key={tarea.id}>
            <input
              type="checkbox"
              checked={tarea.completada}
              onChange={e => completarTarea(tarea.id, e.target.checked)}
            />
            <span className={tarea.completada ? "completada" : ""}>
              {tarea.texto}
            </span>
            <button onClick={() => eliminarTarea(tarea.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
      {mensaje && <div id="mensaje" className="mensaje">{mensaje}</div>}
    </>
  );
}

