import mongoose from "mongoose";

const loninSchema = new mongoose.Schema({
    name:String,
    email:String
})

export default mongoose.models.login || mongoose.model("login" , loninSchema)