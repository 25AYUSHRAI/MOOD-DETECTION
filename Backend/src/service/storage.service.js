const ImageKit = require('imagekit')
let mongoose = require("mongoose");
let imagekit = new ImageKit({
    publicKey  : process.env.public_key_imagekit,
    privateKey : process.env.private_key_imagekit,
    urlEndpoint : process.env.url_endpoint_imagekit
});

function uploadFile(file) {

    return new Promise((resolve,reject)=>{
        imagekit.upload({
            file:file.buffer,
            fileName:(new mongoose.Types.ObjectId().toString()),
            folder:"Mood-detection"   
        },(error,result)=>{
            if(error){
                reject(error);
            }else{
                resolve(result)
            }
        })
    });
}

module.exports = uploadFile;