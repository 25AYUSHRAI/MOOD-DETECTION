const express = require("express");
const router = express.Router();
const multer = require('multer')
const uploadFile = require("../service/storage.service")
const upload = multer({storage:multer.memoryStorage()});
const songmodel = require("../models/song.models");


router.post('/songs',upload.single("audio"),async(req,res)=>{
    console.log(req.body)
    console.log(req.file)
    const filedata = await uploadFile(req.file);
    const song = await songmodel.create({
        title : req.body.title,
        artist : req.body.artist,
        audio : filedata.url,
        mood : req.body.mood 
    })
    console.log(filedata)
    res.status(201).json({
        message: 'song created successfully',
        song:song
    });
})
router.get("/songs",async(req,res)=>{
    const {mood} = req.query;
    const songs = await songmodel.find({
        mood:mood
    })
    res.status(200).json({
        message:"Songs fetched successfully",
        songs 
    })
})
module.exports= router;
