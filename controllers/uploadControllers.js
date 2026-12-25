// Import Sharp to read, resize, and convert images.
const sharp = require("sharp");

// Import crypto to create a unique name for every processed image.
const crypto = require("crypto");

// Import the file system module to remove temporary files after processing.
const fs = require("fs");

// Import path to create safe file paths.
const path = require("path");

// Create the directory path where processed images are stored.
const uploadDir = path.join(__dirname, "../upload");

// Delete one temporary file after the image has been processed.
const deletetempfile = async (filePath) => {
  await fs.promises.rm(filePath, { force: true });
};

// Read, validate, resize, and convert one image.
const processImage = async (file) => {
  // Create a unique output file name and save it as WebP.
  const filename = crypto.randomUUID() + ".webp";
  const outPath = path.join(uploadDir, filename);

  // Read the temporary image into memory.
  const imageBuffer = await fs.promises.readFile(file.path);

  // Read the actual image format from the image content.
  const metadata = await sharp(imageBuffer, {
    limitInputPixels: 40000000,
  }).metadata();

  // Allow only JPEG, WebP, and PNG image formats.
  const imageFormats = ["jpeg", "webp", "png"];

  // Reject the file when its actual format is not allowed.
  if (!imageFormats.includes(metadata.format)) {
    throw new Error("Invalid image. Only JPEG, PNG and WebP are allowed");
  }

  // Resize the image without enlarging it and compress it as WebP.
  await sharp(imageBuffer, {
    limitInputPixels: 40000000,
  })
    .resize({
      width: 500,
      height: 500,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 80 })
    .toFile(outPath);

  // Return the file details used by the API response.
  return {
    filename: filename,
    path: `/upload/${filename}`,
  };
};

// Handle one-image upload requests.

const singleUpload = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Please upload an image",
      });
    }

    // Process the uploaded image.
    const result = await processImage(req.file);

    return res.status(200).json({
      message: "Single image uploaded successfully",
      file: result,
    });
  } catch (error) {
    // Send processing errors to the common error handler.
    next(error);
  } finally {
    if (req.file) {
      await deletetempfile(req.file.path).catch(() => {});
    }
  }
};

// Handle multiple-image upload requests.
const multipleUpload = async (req, res, next) => {
  try {
    // Return an error when no images were sent.
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        message: "Please upload images",
      });
    }

    // Process all uploaded images.
    const result = await Promise.all(
      req.files.map((file) => processImage(file)),
    );

    // Return all processed file details.
    return res.status(200).json({
      message: "Multiple images uploaded successfully",
      files: result,
    });
  } catch (error) {
    // Send processing errors to the common error handler.
    next(error);
  } finally {
    // Remove all temporary source files after the request is complete.

    if (req.files) {
      await Promise.all(
        req.files.map((file) => deletetempfile(file.path).catch(() => {})),
      );
    }
  }
};

// Export the upload controllers to the routes.
module.exports = { singleUpload, multipleUpload };
