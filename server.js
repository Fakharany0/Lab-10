const mongoose = require("mongoose");
const app = require("./app");

const PORT = process.env.PORT || 5000;

const MONGO_URI = process.env.MONGO_URI ||
  "mongodb://127.0.0.1:27017/courseDB";

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");

    app.listen(PORT, "0.0.0.0", () => {
      console.log("Server is running on port " + PORT);
    });
  })
  .catch((error) => {
    console.log(error);
    process.exit(1);
  });