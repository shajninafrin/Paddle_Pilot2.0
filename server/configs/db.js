import mongoose from "mongoose";

const connectDB =async ()=>{
    try{
        mongoose.connection.on('Connected', ()=> console.log("Databse Connected"));
        await mongoose.connect(`${process.env.MONGODB_URI}/cycle-rental`)
    } catch(error){
        console.log(error.message);

    }
}

export default connectDB;