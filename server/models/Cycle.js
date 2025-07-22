import mongoose from "mongoose";
const {ObjectId} = mongoose.Schema.Types
const cycleSchema = new mongoose.Schema({
    owner: {type:ObjectId, ref:'User'},
    model: {type: String, required: true},
    image: {type: String, required: true},
    category: {type: String, required: true},
    pricePerDay: {type: Number, required: true},
    location: {type: String, required: true},
    description: {type: String, required: true},
    isAvailable: {type: Boolean, default: true}
}, {timestamps: true})

const Cycle = mongoose.model('Cycle', cycleSchema)

export default Cycle;