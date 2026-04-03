const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "mysql_db",
  user: "root",
  password: "root",
  database: "appdb"
});

db.connect(err => {
  if (err) {
    console.log("Error conexión:", err);
  } else {
    console.log("Conectado a MySQL");
  }
});

app.get("/usuarios", (req, res) => {
  db.query("SELECT * FROM usuarios", (err, result) => {
    if (err) return res.status(500).json(err);
    res.json(result);
  });
});

app.post("/usuarios", (req, res) => {
  const { nombre } = req.body;

  db.query(
    "INSERT INTO usuarios (nombre) VALUES (?)",
    [nombre],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ mensaje: "Usuario creado" });
    }
  );
});

app.listen(3000, () => {
  console.log("Backend en puerto 3000");
});