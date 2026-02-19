// TODO: Completa tu código aquí ⬇️

const express = require("express");
const app = express();
const PORT = 3000;

// Middleware para leer JSON (POST / PUT)
app.use(express.json());

// ---------- Router del lab anterior ----------
const clientsRouter = require("./clients.js");
app.use("/clients", clientsRouter);

// ---------- Routers del project-2 ----------
const listViewRouter = require("./routes/list-view-router");
const listEditRouter = require("./routes/list-edit-router");

// Compartimos el almacenamiento entre routers
listEditRouter.setStore(
  listViewRouter._tasks,
  listViewRouter._setTasks
);

// Ambos routers trabajan sobre /tasks
app.use("/tasks", listViewRouter);
app.use("/tasks", listEditRouter);

// Ruta raíz
app.get("/", (req, res) => {
  res.send("Bienvenid@ al laboratorio de routing");
});

//Se recomienda no editar ni eliminar la instancia del servidor.
// Instancia del servidor
const server = app.listen(PORT, () => {
  console.log(`listening on port http://localhost:${PORT}`);
});

// Exportación del servidor
module.exports = server;
