import { NextResponse } from "next/server";
import dbConnect from "../../../../lib/db";
import Ourtodo from "../../../../models/todo";


export async function GET () {
    await dbConnect();
    const data = await Ourtodo.find();
    console.log(data, "API DATA")
    return NextResponse.json({massage:'Books Data' , result:data})
    
}

export async function POST(req) {
  await dbConnect();
  const {title, subtitle, marks} =  await req.json();
  if(!title || !subtitle || !marks){
    return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 })
  }
 const user = await Ourtodo.create({
      title,
      subtitle,
      marks,
    });
  
  return NextResponse.json(user);
}