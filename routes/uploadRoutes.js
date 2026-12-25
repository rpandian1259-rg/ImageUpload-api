// Import Express to create the router.
const express = require("express");
const router = express.Router();

// Import the Multer upload middleware.
const uploadMiddleware = require("../middleware/uploadMiddleware");

// Import the single- and multiple-upload controllers.
const { singleUpload, multipleUpload } = require("../controllers/uploadControllers");

// Upload one image using the "image" form-data field.
router.post("/single",
    uploadMiddleware.single("image"),
    singleUpload);

// Upload up to four images using the "image" form-data field.
router.post("/multiple",
    uploadMiddleware.array("image", 4),
    multipleUpload);

// Export the upload router to the server.
module.exports = router;
