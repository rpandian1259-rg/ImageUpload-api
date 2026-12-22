const multer = require("multer");

//storage configuration
const storage = multer.diskStorage({
    destination:(req,file,cd)=>{
        cd(null,Path.join(__dirname,"../temp"))
    },

    filename:(req,file,cd)=>{
            cd(null,Data.now()+"-"+file.originalname);
    }
});

//multer configuration
const upload = multer({
    storage:storage,
    limits:{
        fileSize: 2 * 1024 * 1024,
        files:4
    }
});

module.exports=upload;