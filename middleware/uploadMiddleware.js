//import multer to receive files from form data
const multer = require("multer");

//import path to create the temporary folder path
const path = require("path");

//configure multer to save uploaded files in the temporary folder
const storage = multer.diskStorage({
  //set the folder where multer saves the original uploaded file
  destination: (req, file, cd) => {
    cd(null, path.join(__dirname, "../temp"));
  },

  //create a temporary file name using the current time
  filename: (req, file, cd) => {
    cd(null, Date.now() + "-" + file.originalname);
  },
});

//allow only jpeg, png and webp files from the uploaded file mime type
const allowImage = ["image/jpeg", "image/png", "image/webp"];

//validate the uploaded file type before saving it
const fileFilter = (req, file, cb) => {
  if (allowImage.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only JPEG, PNG and WebP images are allowed"), false);
  }
};

//configure multer storage, file validation and upload limits
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    //allow a maximum file size of 2 mb
    fileSize: 2 * 1024 * 1024,

    //allow a maximum of 4 files in one request
    files: 4,
  },
});

//export the multer upload middleware
module.exports = upload;
