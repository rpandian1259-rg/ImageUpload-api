//import sharp to read, resize and convert images
const sharp = require("sharp");

//import crypto to create a unique name for every processed image
const crypto = require("crypto");

//import fs to remove temporary files after processing
const fs = require("fs");

//import path to create safe file paths
const path = require("path");

//create the path where the processed images are stored
const uploadDir = path.join(__dirname, "../upload");

//delete one temporary file after the image has been processed
const deletetempfile = async (filePath) => {
  await fs.promises.rm(filePath, { force: true });
};

//read, validate, resize and convert one image
const processImage = async (file) => {
  //create a unique output file name and save it as webp
  const filename = crypto.randomUUID() + ".webp";
  const outPath = path.join(uploadDir, filename);

  //read the temp image into memory
  const imageBuffer = await fs.promises.readFile(file.path);

  //read the actual image format from the image content
  const metadata = await sharp(imageBuffer, {
    limitInputPixels: 40000000,
  }).metadata();

  //allow only jpeg, webp and png image formats
  const imageFormats = ["jpeg", "webp", "png"];

  //reject the file when its real format is not allowed
  if (!imageFormats.includes(metadata.format)) {
    throw new Error("Invalid image. Only JPEG, PNG and WebP are allowed");
  }

  //resize the image without enlarging it and compress it as webp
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

  //return the file details used by the api response
  return {
    filename: filename,
    path: `/upload/${filename}`,
  };
};

//handle one image upload request

const singleUpload = async (req, res, next) => {
  try {
    //return an error when no image was sent
    if (!req.file) {
      return res.status(400).json({
        message: "Please upload an image",
      });
    }

    //process the uploaded image
    const result = await processImage(req.file);

    //return the processed file details
    return res.status(200).json({
      message: "Single image uploaded successfully",
      file: result,
    });
  } catch (error) {
    //send processing errors to the common error handler
    next(error);
  } finally {
    if (req.file) {
      console.log("Deleting temp file:", req.file.path);

      await deletetempfile(req.file.path).catch((error) => {
        console.log("Temp file deletion failed:", error.message);
      });

      console.log("Temp file cleanup completed");
    }
  }
};

//handle multiple image upload requests
const multipleUpload = async (req, res, next) => {
  try {
    //return an error when no images were sent
    if (!req.files || req.files.length === 0) {
      return res.status(400).json({
        message: "Please upload images",
      });
    }

    //process all uploaded images
    const result = await Promise.all(
      req.files.map((file) => processImage(file)),
    );

    //return all processed file details
    return res.status(200).json({
      message: "Multiple images uploaded successfully",
      files: result,
    });
  } catch (error) {
    //send processing errors to the common error handler
    next(error);
  } finally {
    //remove all temporary source files after the request is complete

    if (req.files) {
      await Promise.all(
        req.files.map((file) => deletetempfile(file.path).catch(() => {})),
      );
    }
  }
};

//export the upload controllers to the routes
module.exports = { singleUpload, multipleUpload };
