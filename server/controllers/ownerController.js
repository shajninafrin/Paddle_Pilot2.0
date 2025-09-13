


//Api for cycle lLISTINGGGGG!!!!

import fs from "fs";
import imagekit from "../configs/imagekit.js";
import Cycle from "../models/Cycle.js";
import User from "../models/User.js";
import Booking from "../models/Booking.js";


//api for changing role
export const changeRoleToOwner = async (req, res) => {
    try{
        const{_id} = req.user;
        await User.findByIdAndUpdate(_id, {role: "owner"})
        res.json({success: true, message: "NOw you can list cycle"})
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: "NOw you can list cycle"})
    }
}

//API to list cycle
export const addCycle = async (req, res)=>{
    try{
        //Here we are inoutting all the cycle data is require( all those i wrote in Cycle.js)
        const {_id} = req.user;
        let cycle =JSON.parse(req.body.cycleData);
        const imageFile =req.file;
        
//uplaoad image to imagekit
        const fileBuffer = fs.readFileSync(imageFile.path)
        await imagekit.upload({
            file: fileBuffer,
            fileName : imageFile.originalname,
            folder: '/cycles'
        })

        //url transformation(optimization through imagekit)

        var optimizedImageUrl = imagekit.url({
            path : response.filePath,
            transformation: [
                {width: '1280'},  ///width resizing
                {quality: 'auto'},  //compressing auto
                {format: 'webp'}   //can work for all fromats all websites    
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


//Api to list owner cars
export const getOwnerCycles = async ()=>{
    try {
        const {_id} = req.user;
        const cycles  = await Cycle.find({owner: _id})
        res.json({success: true, cycles})
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error})
        
    }
    
}

//api to toggle car availability
export const toggleCycleAvailability = async (req, res) =>{
     try {
        const {_id} = req.user;
        const {cycleId} = req.body
        const cycle  = await Cycle.findById(cycleId)

        //checking if cycle belongs to to the user
        if(cycle.owner.toString() !==_id.toString()){
            return res.json({success: false, message: "Unauthorized"});

        }
        cycle.isAvailable = !cycle.isAvailable;
        await cycle.save()
        res.json({success: true, message: "Availability Toggleeed"});
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error})
    }
}

//Api to delete a cycle
export const deleteCycle= async (req, res) =>{
     try {
        const {_id} = req.user;
        const {cycleId} = req.body
        const cycle  = await Cycle.findById(cycleId)

        //checking if cycle belongs to to the user
        if(cycle.owner.toString() !==_id.toString()){
            return res.json({success: false, message: "Unauthorized"});

        }
        cycle.owner= null;
        cycle.isAvailable = false;

        await cycle.save()
        res.json({success: true, message: "Cycle Removed"});
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error})
    }
}

//Api to get dashboard data
export const getDashboardData= async (req, res) =>{
    try {
        const {_id, role} = req.user
        if (role !== 'owner'){
            return res.json({success: false, messsage: "Unauthorized"})
        }
        const cycles = await Cycle.find({owner: _id})
        const bookings = await Booking.find({_id}).populate('cycle').sort({createAt: -1});
        
        const pendingBookings= await Booking.find({owner: _id, status: "Pending"})
        const completedBookings= await Booking.find({owner: _id, status: "Confirmed"})

        //monthly rev for owner from booking where stat confirmed
        const monthlyRevenue = bookings.slice().filter(booking=> booking.
        status === 'confrimed').reduce((acc, booking)=> acc + booking.price, 0)
        
        
        const dashboardData ={
            totalCycles: cycles.length,
            totalBookings: bookings.length,
            pedingBookings: pendingBookings.lenght,
            completedBookings: completedBookings.length,
            recentBookings: bookings.slice(0,3),
            monthlyRevenue
            
        }

        res.json({ success: true, dashboardData});

    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error}) 
        
    }
}