const express = require("express");

const fs = require("fs");

const app = express();
const uploadRoutes = require("./routes/uploadRoutes");

//create the folder if they not exists
fs.mkdirSync("upload",({recursive:true}))
fs.mkdirSync("temp",({recursive:true}))

// Serve uploaded images
app.use("/upload",express.static(path.join(__dirname,"upload")));

//routes
app.use("/api",uploadRoutes);

//error handler
app.use((err,req,res,next)=>{
    if(err.message){
        return res.status(400).json({
            message:err.message
        });
    }
    next(err);
})

//server start
app.listen(5000,()=>{
    console.log("server running on port 5000");
})