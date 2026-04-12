const express = require("express");
const shortid = require("shortid");
const fs = require("fs/promises");
const { json } = require("stream/consumers");

const app = express();
app.use(express.json());

app.get("/", async (req, res) => {
  const data = await fs.readFile("./data.json");
  const players = JSON.parse(data);

  res.status(201).json(players);
});

app.post("/", async (req, res) => {
  const player = {
    ...req.body,
    id: shortid.generate(),
  };
  const data = await fs.readFile("./data.json");
  const players = JSON.parse(data);
  console.log(data);
  console.log(players);
  players.push(player);

  await fs.writeFile("./data.json", JSON.stringify(players));

  res.status(201).json(player);
});

// find a single player
app.get("/:id", async (req, res) => {
  const id = req.params.id;

  const data = await fs.readFile("./data.json");
  const players = JSON.parse(data);

  const player = players.find((item) => item.id === id);

  if (!player) {
    res.status(404).json({ message: "Player not found" });
  } else {
    res.status(201).json(player);
  }
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`🟢 App is listening on port ${PORT}`);
});
