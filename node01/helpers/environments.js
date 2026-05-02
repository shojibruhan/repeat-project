const environments = {};

environments.stagging = {
  port: 3000,
  envName: "stagging",
};

environments.production = {
  port: 4000,
  envName: "production",
};

const currentEnvironment =
  typeof process.env.NODE_ENV === "string" ? process.env.NODE_ENV : "stagging";

const environmentsToExport =
  typeof environments[currentEnvironment] === "object"
    ? environments[currentEnvironment]
    : environments["stagging"];

module.exports = environmentsToExport;
