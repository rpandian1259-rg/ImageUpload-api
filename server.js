//import express to create the api server
const express = require("express");

//import path to create the upload folder url
const path = require("path");

//import fs to create folders when the server starts
const fs = require("fs");

//create the express application
const app = express();

//import all upload routes
const uploadRoutes = require("./routes/uploadRoutes");

//create the upload folder if it does not exist
fs.mkdirSync("upload",({recursive:true}))
fs.mkdirSync("temp",({recursive:true}))

//serve processed images from the upload folder
app.use("/upload",express.static(path.join(__dirname,"upload")));

//connect the upload routes with the api path
app.use("/api",uploadRoutes);

//handle errors from multer, sharp and the upload controllers
app.use((err,req,res,next)=>{
    if(err.message){
        return res.status(400).json({
            message:err.message
        });
    }
    next(err);
})

//start the server on port 5000
app.listen(5000,()=>{
    console.log("server running on port 5000");
})
