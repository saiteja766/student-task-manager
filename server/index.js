require("dotenv").config();           // read the .env file
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose"); // talks to MongoDB

const app = express();
app.use(cors());
app.use(express.json());
app.get("/", (req, res) => {
    res.send("Server is working");
});
app.use("/tasks", require("./routes/tasks")); // use the tasks router
mongoose
    .connect(process.env.MONGO_URI)     // connect to database
    .then(() => console.log("Database connected"))
    .catch((err) => console.log("Database error:", err.message));

app.listen(5000, () => console.log("Running on port 5000"));