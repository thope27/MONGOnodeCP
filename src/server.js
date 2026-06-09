

require("dotenv").config();
const express = require("express");
const connectDB = require("./helpers/db-config");

const app = express();

const startServer = async () => {
  await connectDB();

  app.listen(4003, () => {
    console.log("Server running on port 4003");
  });
};

startServer();