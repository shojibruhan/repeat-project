const express = require("express");

const app = express();
app.use(require("./router"));

// app.get("/", (_, res) => {
//   res.send("Heeelloooo World!!!!");
// });

const localmiddleware = (req, res, next) => {
  console.log("Im a middleware");
  next();
};

app.get("/about", localmiddleware, (req, res) => {
  console.log(req.originalUrl);
  res.send("About Page!!!");
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`🟢 App is listening on port ${PORT}`);
});
