const express = require("express");

const app = express();

app.get("/", (_, res) => {
  res.send("Heeelloooo World!!!!");
});

app.get("/about", (req, res) => {
  console.log(req.originalUrl);
  res.send("About Page!!!");
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`🟢 App is listening on port ${PORT}`);
});
