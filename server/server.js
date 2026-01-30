const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

// API Key Security
app.use((req, res, next) => {
  const apiKey = req.headers["x-api-key"];
  if (apiKey !== "tanya123") {
    return res.status(403).json({ message: "Unauthorized" });
  }
  next();
});

app.use("/users", require("./routes/userRoutes"));
app.use("/tasks", require("./routes/taskRoutes"));

mongoose.connect(process.env.MONGO_URI)
.then(() => {
  console.log("MongoDB Connected");
  app.listen(5000, () => console.log("Server running on port 5000"));
})
.catch(err => console.log(err));
