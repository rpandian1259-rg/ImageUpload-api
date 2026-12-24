//import express to create the router
const express = require("express");
const router = express.Router();

//import the multer upload middleware
const uploadMiddleware = require("../middleware/uploadMiddleware");

//import the single and multiple upload controllers
const{singleUpload,multipleUpload} = require("../controllers/uploadControllers")

//upload one image with the image field name
router.post("/single",
    uploadMiddleware.single("image"),
    singleUpload);

//upload up to four images with the image field name
router.post("/multiple",
    uploadMiddleware.array("image",4),
    multipleUpload);

//export the upload router to the server
module.exports = router;
