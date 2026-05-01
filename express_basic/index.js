const express = require("express");
const shortid = require("shortid");
const fs = require("fs/promises");
const { json } = require("stream/consumers");

const app = express();
const admin = express();

app.use(express.json());
app.use("/admin", admin);

admin.get("/user/:id", (req, res) => {
  console.log("originalUrl: ", req.originalUrl);
  console.log("baseUrl: ", req.baseUrl);
  console.log("url: ", req.url);
  console.log("path: ", req.path);
  console.log("hostname: ", req.hostname);

  console.log(
    "originalUrl:",
    req.protocol + "://" + req.hostname + ":" + PORT + req.originalUrl,
    // "/" +
    // req.params,
  );
  console.log(req.baseUrl + "/" + req.url);
  res.json({
    name: "Shojib",
  });
  // res.send("Helllo from admin user!");
});

app.get("/", async (req, res) => {
  const data = await fs.readFile("./data.json");
  const players = JSON.parse(data);

  res.status(201).json(players);
});

app.post("/", (req, res) => {
  console.log(req.body.name);
  res.send("This is a post body!");
});
// app.post("/", async (req, res) => {
//   const player = {
//     ...req.body,
//     id: shortid.generate(),
//   };
//   const data = await fs.readFile("./data.json");
//   const players = JSON.parse(data);
//   console.log(data);
//   console.log(players);
//   players.push(player);

//   await fs.writeFile("./data.json", JSON.stringify(players));

//   res.status(201).json(player);
// });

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
