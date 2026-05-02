const express = require("express");

const app = express();
const admin = express();
const diffRouter = express.Router();

app.use("/admin", admin);
app.use("/router", diffRouter);

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Home Page", a);
});

admin.get("/", (req, res) => {
  res.send("admin");
});
diffRouter.get("/", (req, res) => {
  res.send("Router");
});
app.use((req, res, next) => {
  // res.status(500).send("url not exist");
  next("URL not found!");
});
app.use((err, req, res, next) => {
  if (err.message) {
    console.log(err.message);
    res.status(500).send(err.message);
  } else {
    res.status(500).send("There is an error!");
  }
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`🟢 App is listening on port ${PORT}`);
});
