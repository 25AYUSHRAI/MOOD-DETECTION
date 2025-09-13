const mongoose = require("mongoose")

function connectDB(){
  
   mongoose.connect(process.env.MONGODB_URL).then(()=>{
      console.log("Connected to mongodb");
      console.log(process.env.MONGODB_URL)
   }).catch((err)=>{
      console.error(`Error connecting to the mongoDb`,err);
   })
}
module.exports = connectDB