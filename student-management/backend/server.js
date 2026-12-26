const express = require("express");

const cors = require("cors");

const studentRoutes = require("./routes/studentRoutes");

const app = express();

const PORT = 1000;


// MIDDLEWARE
app.use(cors());

app.use(express.json());


// HOME ROUTE
app.get("/", (req, res) => {

    res.status(200).json({
        success: true,
        message: "Student Management API is running"
    });

});


// STUDENT ROUTES
app.use("/api/students", studentRoutes);


// HANDLE UNKNOWN ROUTES
app.use((req, res) => {

    res.status(404).json({
        success: false,
        message: "Route not found"
    });

});


// GLOBAL ERROR HANDLER
app.use((err, req, res, next) => {

    console.error(err.stack);

    res.status(500).json({
        success: false,
        message: "Internal server error"
    });

});


// START SERVER
app.listen(PORT, () => {

    console.log(`Server running on http://localhost:${PORT}`);

});