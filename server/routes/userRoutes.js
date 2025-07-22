import express from "express";
import { loginUser, registerUser } from "../controllers/userController.js";
import upload from "../middleware/multer.js";

const userRouter = express.Router();

userRouter.post('/register', registerUser)

userRouter.post('/login', loginUser)

//ownerRouter.post("/add-cycle", upload.single("image"),protect, addycle)}}
export default userRouter;