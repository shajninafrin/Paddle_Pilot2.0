import Booking from "../models/Booking.js";
import Cycle from "../models/Cycle.js"; // Assuming cycles are tracked
import mongoose from "mongoose";

const checkAvailability = async (cycle, pickupDate, returnDate)=>{
    const bookings= await Booking.find({
        cycle,
        pickupDate: {$lte: returnDate},  //less than =lte
        returnDate: {$gte: pickupDate},  //greater than
    })
    return bookings.length === 0;

}
//check avalbility fro given date and location
export const checkAvailabilityofCycle = async (req,res)=>{
    try {
        const{location, pickupDate, returnDate} = req.body

        //fetching all cycles for given locationo...

        const cycles =await Cycle.find({location, isAvailable: true})

    //availabily based on pickup retun=rn date using promise

        const availableCyclesPromises = cycles.map(async (cycle)=>{
            const isAvailable= await checkAvailability( cycle._id, pickupDate, returnDate)
            return {...cycle._doc, isAvailable: isAvailable}
        })
        let availableCycles = await Promise.all(availableCyclesPromises);
        availableCycles= availableCycles.filter(cycle => cycle.isAvailable === true)
        res.json({success: true, availableCycles})
        
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message})
        
    }
}







// Create Booking
export const createBooking = async (req, res) => {
    try {
        const{cycle, pickupDate, returnDate} = req.body

        const isAvailable = await checkAvailability(cycle, pickupDate, returnDate)
        if(!isAvailable) {
            res.json({success: false, message: "Cycle not available"})
        }
        const cylceData =await Cycle.findById(cycle)
        //calculating price based on pick and ret date
        const picked =new Date(pickupDate);
        const returned = new Date(returnedDate);
        const numofDays = Math.ceil((returned -picked)/(1000*60*60*24))
        const price = cylceData.pricePerDay * numofDays;


        //saving booking data in mongo
        await Booking.create({cycle,owner: cylceData.owner, user:_id, pickupDate,returnDate, price})

        res.json({success: true, message: "Booking made successfully"})
        
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message})
        
    }
}
//booking details of a particular user
//api to list user booking
export const getUserBookings = async (req,res)=>{
    try {
        const{_id} = req.user;
        const bookings = await Booking.find({user: _id}).populate("cycle").sort({createAt: -1})  //populate for entire cyle details to see
        res.json({success: true, bookings})
        
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message})
    }

}    

//booking details fro owner, api for ownernookings
export const getOwnerBookings = async (req,res)=>{
    try {
        if(req.user.role !== "owner"){
            return res.json({success: false, message: "unauthorized"})
        }
        const bookings = await Booking.find({owner: req.user._id}).populate
        ('cycle user').select("-user.password").sort({createAt: -1}) 
        
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message})
    }

}    //owner can list of bookings


//owner ca confirm or cancel a booking
export const ChangeBookingStatus = async (req,res)=>{
    try {
        const{_id} =req.user;
        const {bookingId, status} = req.body

        const booking = await Booking.fincById(bookingId)
        
        if (booking.owner.toStoring() !== _id.toStoring()){
            return res.json({success: false, message: "Unauthorized"})
        }

        booking.status = status;
        await booking.save(); //saving in db

        res.json({success: true,message: "Status Updated"})
    } catch (error) {
        console.log(error.message);
        res.json({success: false, message: error.message})
        
    }
}






