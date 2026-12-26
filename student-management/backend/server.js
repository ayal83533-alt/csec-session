const express = require("express");

const cors = require("cors");

const studentRoutes = require("./routes/studentRoutes");

const app = express();

const PORT = 1000;


app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {

    res.status(200).json({
        success: true,
        message: "Student Management API is running"
    });

});


app.use("/api/students", studentRoutes);

app.use((req, res) => {

    res.status(404).json({
        success: false,
        message: "Route not found"
    });

});


app.use((err, req, res, next) => {

    console.error(err.stack);

    res.status(500).json({
        success: false,
        message: "Internal server error"
    });

});

app.listen(PORT, () => {

    console.log(`Server running on http://localhost:${PORT}`);

});