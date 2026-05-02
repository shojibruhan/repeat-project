const url = require("url");
const routes = require("../routes");
const {
  notFoundHandler,
} = require("../handlers/routeHandlers/NotFoundHandler");

const handler = {};
handler.handleReqRes = (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const path = parsedUrl.path;
  const trimmedPath = path.replace(/^\/+|\/+$/g, "");

  const requestProperties = {
    parsedUrl,
    pathname,
    path,
    trimmedPath,
  };

  const choosenHandler = routes[trimmedPath]
    ? routes[trimmedPath]
    : notFoundHandler;

  choosenHandler(requestProperties, (statusCode, payload) => {
    statusCode = typeof statusCode === "number" ? statusCode : 500;
    payload = typeof payload === "object" ? payload : {};

    const payloadString = JSON.stringify(payload);
    res.writeHead(statusCode);
    res.end(payloadString);
  });
  //   console.log(trimmedPath);
  //   console.log(pathname);
  //   res.end("Heeelllloooo world!!!");
};

module.exports = handler;
