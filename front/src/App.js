import { useEffect, useState } from "react";

function App() {
  const [usuarios, setUsuarios] = useState([]);
  const [nombre, setNombre] = useState("");

  const API = "/api/usuarios";

  const cargar = () => {
    fetch(API)
      .then(res => res.json())
      .then(data => setUsuarios(data));
  };

  const crear = () => {
    if (!nombre) return;

    fetch(API, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ nombre })
    }).then(() => {
      setNombre("");
      cargar();
    });
  };

  useEffect(() => {
    cargar();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Usuarios</h1>

      <input
        value={nombre}
        onChange={e => setNombre(e.target.value)}
        placeholder="Nombre"
      />

      <button onClick={crear}>Agregar</button>

      <ul>
        {usuarios.map(u => (
          <li key={u.id}>{u.nombre}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;