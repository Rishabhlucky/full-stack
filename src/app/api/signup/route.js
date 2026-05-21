
import { NextResponse } from "next/server";
import dbConnect from "../../../../lib/db";
import signUp from "../../../../models/signUp";


export async function GET(){
    const data = await signUp.find();
    return NextResponse.json({data})
}

export async function POST(req){
    const {name , email , password} = await req.json();
   await dbConnect();
   if(!name || !email || !password){
    return NextResponse.json({status:400 , massage:'All fields are required'})
   }
   const user = await signUp.create({name, email,password})

return NextResponse.json(user)
}