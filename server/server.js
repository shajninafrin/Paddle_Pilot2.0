import express from "express";
import "dotenv/config";
import cors from "cors";
import connectDB from "./configs/db.js";
import userRouter from "./routes/userRoutes.js";
import ownerRouter from "./routes/ownerRoutes.js";
import bookingRouter from "./routes/bookingRoutes.js";

const app= express()

await connectDB()

app.use(cors());
app.use(express.json());


app.get('/' , (req, res)=> res.send("server is running"))
app.use('/api/user', userRouter)  //endpoint for reg & login
app.use('/api/user', ownerRouter) //anyusercan become cycle owner, endpoint to chnage role
app.use('/api/booking', bookingRouter)


const PORT = process.env.PORT || 3000;
app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`))

