
const mongoose = require("mongoose");   
const express = require("express");
const cors = require("cors");
const app = express();

const formRouter = require("./router/FormRouter");


app.use(cors());
app.use(express.json());

app.use("/api", formRouter);



const PORT = 5000;

mongoose.connect("mongodb://localhost/myapp").then(() => {
  console.log("Connected to MongoDB");
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}).catch((err) => {
  console.error("Error connecting to MongoDB:", err);
});

