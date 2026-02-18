require("dotenv").config();

const express = require("express");
const app = express();

const taskRoutes = require("./routes/taskRoutes");

app.use(express.json());

app.use("/api/tasks", taskRoutes);

app.listen(3000, () => {
    console.log("Server berjalan di http://localhost:3000");
});
