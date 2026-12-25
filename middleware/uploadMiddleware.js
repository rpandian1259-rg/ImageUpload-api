// Import Multer to receive files from form data.
const multer = require("multer");

// Import path to build the temporary folder path.
const path = require("path");

// Configure Multer to save uploaded files in the temporary folder.
const storage = multer.diskStorage({
  // Set the folder where Multer saves the original uploaded file.
  destination: (req, file, cd) => {
    cd(null, path.join(__dirname, "../temp"));
  },

  // Create a temporary file name using the current time.
  filename: (req, file, cd) => {
    cd(null, Date.now() + "-" + file.originalname);
  },
});

// Allow only JPEG, PNG, and WebP files based on the uploaded MIME type.
const allowImage = ["image/jpeg", "image/png", "image/webp"];

// Validate the uploaded file type before saving it.
const fileFilter = (req, file, cb) => {
  if (allowImage.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Only JPEG, PNG and WebP images are allowed"), false);
  }
};

// Configure Multer storage, file validation, and upload limits.
const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    // Allow a maximum file size of 2 MB.
    fileSize: 2 * 1024 * 1024,

    // Allow a maximum of four files in one request.
    files: 4,
  },
});

// Export the Multer upload middleware.
module.exports = upload;
