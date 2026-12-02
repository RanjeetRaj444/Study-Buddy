const monggose = require("mongoose");
require("dotenv").config();
const mongoConnect = async () => {
  try {
    await monggose.connect(process.env.MONGO_URL);
    console.log("Database connected🫡");
  } catch (error) {
    console.log(error.message);
  }
};

module.exports = mongoConnect;
