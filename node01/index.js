const http = require("http");
const { handleReqRes } = require("./helpers/handleReqRes");
// app object - module scaffolding
const app = {};

// configeration
app.config = {
  port: 3000,
};

// createServer
app.createServer = () => {
  const server = http.createServer(app.handleReqRes);
  server.listen(app.config.port, () => {
    console.log(`🟢 Server start successfully run in ${app.config.port}`);
  });
};

// handle request/ response
app.handleReqRes = handleReqRes;
app.createServer();

// module.exports= app
