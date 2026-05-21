import mongoose from "mongoose";

let SignUpSChema = new mongoose.Schema({
    name:String,
    email:String,
    password:String

})

export default mongoose.models.SignUp ||
  mongoose.model("SignUp", SignUpSChema);