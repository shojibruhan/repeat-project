const handler = {};

handler.notFoundHandler = (requestProperties, callback) => {
  callback(404, {
    msg: "Your requested url was not found!",
  });
  console.log("Not Found");
};

module.exports = handler;
