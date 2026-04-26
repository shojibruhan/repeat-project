const url = require("url");

const handler = {};
handler.handleReqRes = (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const path = parsedUrl.path;
  const trimmedPath = path.replace(/^\/+|\/+$/g, "");

  console.log(trimmedPath);
  console.log(pathname);
  res.end("Heeelllloooo world!!!");
};

module.exports = handler;
