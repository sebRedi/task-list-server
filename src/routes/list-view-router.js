const { Router } = require("express");
const router = Router();

// "Base de datos" temporal en memoria (para demo / sprint review)
let tasks = [
  { id: 1, title: "Tarea 1", completed: false },
  { id: 2, title: "Tarea 2", completed: true },
];

// GET /tasks -> listar todas
router.get("/", (req, res) => {
  res.json(tasks);
});

// GET /tasks/:id -> ver una tarea específica
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const task = tasks.find(t => t.id === id);

  if (!task) return res.status(404).json({ message: "Tarea no encontrada" });
  res.json(task);
});

// GET /tasks/filter?completed=true|false -> filtrar
router.get("/filter/status", (req, res) => {
  const completed = req.query.completed;

  if (completed === undefined) {
    return res.status(400).json({ message: "Debes enviar ?completed=true o ?completed=false" });
  }

  const boolCompleted = completed === "true";
  const filtered = tasks.filter(t => t.completed === boolCompleted);
  res.json(filtered);
});

// Exportamos también el storage para que el otro router lo use
router._tasks = tasks;
router._setTasks = (newTasks) => (tasks = newTasks);

module.exports = router;
