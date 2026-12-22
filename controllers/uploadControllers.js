const express = require("express");
const sharp = require("sharp");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");

const uploadRoutes = require("../routes/uploadRoutes");

//upload folder path
const uploadDir = path.join(__dirname, "../upload");

//delete the temp file

//image proccess
const processImage = async (file) => {
  const filename = crypto.randomUUID() + ".webp";
  const outPath = path.join(uploadDir, filename);

  await sharp("file.path")
    .resize({
      width: 500,
      height: 500,
      fit: "inside",
      withoutEnlargement: true,
    })
    .webp({ quality: 80 })
    .toFile(outPath);

  return {
    filename: filename,
    path: `/upload/${filename}`,
  };
};

//single image uploadcontroller

const singleUpload = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Please upload an image",
      });
    }

    const result = await processImage(req.file);

    res.status(200).json({
      message: "Single image uploaded successfully",
      file: result,
    });
  } catch (error) {}
};
