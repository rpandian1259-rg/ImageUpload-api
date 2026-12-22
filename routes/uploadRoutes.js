const express = require("express");
const router = express.Router();

const uploadMiddleware = require("../middleware/uploadMiddleware");

const{singleUpload,multipleUpload} = require("../controllers/uploadControllers")

//single 
router.post("/single",
    uploadMiddleware.single("image"),
    singleUpload);

//multiple
router.post("/multiple",
    uploadMiddleware.array("image",4),
    multipleUpload);

module.exports = router;