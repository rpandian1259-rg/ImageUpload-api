// Import Express to create the API server.
const express = require("express");

// Import path to build the upload directory path.
const path = require("path");

// Import the file system module to create directories when the server starts.
const fs = require("fs");

// Create the Express application.
const app = express();

// Import the upload routes.
const uploadRoutes = require("./routes/uploadRoutes");

// Create the upload directories if they do not exist.
fs.mkdirSync("upload", { recursive: true });
fs.mkdirSync("temp", { recursive: true });

// Serve processed images from the upload directory.
app.use("/upload", express.static(path.join(__dirname, "upload")));

// Mount the upload routes under the API path.
app.use("/api", uploadRoutes);

// Handle errors from Multer, Sharp, and the upload controllers.
app.use((err, req, res, next) => {
    if (err.message) {
        return res.status(400).json({
            message: err.message,
        });
    }
    next(err);
});

// Start the server on port 5000.
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
