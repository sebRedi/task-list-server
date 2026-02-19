const { Router } = require("express");
const router = Router();

// Recibe referencia a la lista de tareas desde afuera
let tasksRef = [];
let setTasksRef = () => {};

router.setStore = (tasks, setTasks) => {
  tasksRef = tasks;
  setTasksRef = setTasks;
};

// POST /tasks -> crear tarea
router.post("/", (req, res) => {
  const { title, completed } = req.body;

  if (!title) return res.status(400).json({ message: "title es obligatorio" });

  const newTask = {
    id: tasksRef.length ? Math.max(...tasksRef.map(t => t.id)) + 1 : 1,
    title,
    completed: Boolean(completed),
  };

  const updated = [...tasksRef, newTask];
  setTasksRef(updated);

  res.status(201).json(newTask);
});

// DELETE /tasks/:id -> eliminar tarea
router.delete("/:id", (req, res) => {
  const id = Number(req.params.id);

  const exists = tasksRef.some(t => t.id === id);
  if (!exists) return res.status(404).json({ message: "Tarea no encontrada" });

  const updated = tasksRef.filter(t => t.id !== id);
  setTasksRef(updated);

  res.json({ message: "Tarea eliminada", id });
});

// PUT /tasks/:id -> actualizar tarea
router.put("/:id", (req, res) => {
  const id = Number(req.params.id);
  const { title, completed } = req.body;

  const idx = tasksRef.findIndex(t => t.id === id);
  if (idx === -1) return res.status(404).json({ message: "Tarea no encontrada" });

  const updatedTask = {
    ...tasksRef[idx],
    ...(title !== undefined ? { title } : {}),
    ...(completed !== undefined ? { completed: Boolean(completed) } : {}),
  };

  const updated = [...tasksRef];
  updated[idx] = updatedTask;
  setTasksRef(updated);

  res.json(updatedTask);
});

module.exports = router;
