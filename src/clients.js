const { Router } = require("express");
const router = Router();

router.get("/", function (req, res) {
  res.send("Ruta clientes");
});

// GET /clients/list/:limit
router.get("/list/:limit", (req, res) => {
  const { limit } = req.params;
  res.send(`Listado de ${limit} autos`);
});

// GET /clients/filter?filter=precio
router.get("/filter", (req, res) => {
  const query = req.query;
  const filter = query.filter;
  res.send(`Resultados filtrados por ${filter}`);
});

module.exports = router;
