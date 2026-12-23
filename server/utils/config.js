require("dotenv").config();


module.exports = {
  SECRET: process.env.JWT_SECRET
};
console.log("JWT_SECRET loaded:", Boolean(process.env.JWT_SECRET));