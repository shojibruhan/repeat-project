const handler = {};

handler.sampleHandler = (requestProperties, callback) => {
  console.log(requestProperties);
  callback(200, {
    msg: "This is a sample url",
  });
};

module.exports = handler;
