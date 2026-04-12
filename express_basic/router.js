const router = require("express").Router();

router.get("/", (req, res) => {
  res.send("Heeeelllo from router!!!");
});

module.exports = router;
