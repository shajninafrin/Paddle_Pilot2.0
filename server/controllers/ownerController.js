//Api for cycle lLISTINGGGGG!!!!

import fs from "fs";
import imagekit from "../configs/imagekit";
import Cycle from "../models/Cycle";
export const addCycle = async (req, res)=>{
    try{
        //Here we are inoutting all the cycle data is require( all those i wrote in Cycle.js)
        const {_id} = req.user;
        let cycle =JSON.parse(req.body.cycleData);
        const imageFile =req.file;
        

        const fileBuffer = fs.readFileSync(imageFile.path)
        await imagekit.upload({
            file: fileBuffer,
            fileName : imageFile.originalname,
            folder: '/cycles'
        })

        //url transformation

        var optimizedImageUrl = imagekit.url({
            path : response.filePath,
            transformation: [
                {width: '1280'},
                {quality: 'auto'},
                {format: 'webp'}   //can work for all websites    
            ]
        });

        const image = optimizedImageUrl;
        await Cycle.create({...cycle, image})

        res.json({success: true, message: "Cycle Added"})

            
        
    }catch(error){
        console.log(error.message);
        res.json({success: false, message: error.message})
    }
}
