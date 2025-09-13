import express from "express";
import { protect } from "../middleware/auth.js";
import { addCycle, changeRoleToOwner, deleteCycle, getDashboardData, getOwnerCycles, toggleCycleAvailability } from "../controllers/ownerController.js";
import upload from "../middleware/multer.js";

const ownerRouter = express.Router();

ownerRouter.post("/change-role", protect, changeRoleToOwner)
ownerRouter.post("/add-cycle", upload.single("image"), protect, addCycle)
ownerRouter.post("/cycles", protect, protect, getOwnerCycles)
ownerRouter.post("/toggle-cycle", protect, toggleCycleAvailability)
ownerRouter.post("/delete-cycle", protect, deleteCycle)

ownerRouter.get('/dashboard', protect, getDashboardData)

export default ownerRouter;