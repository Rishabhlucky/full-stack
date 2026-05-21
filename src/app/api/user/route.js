import dbConnect from "../../../../lib/db";
import User from "../../../../models/user";
import { NextResponse } from "next/server";


export async function GET() {
 await dbConnect();
  const users = await User.find();
  return NextResponse.json({massase :"This is Rishabh API" , data:users});
}

export async function POST(req) {
  await dbConnect();
  const body = await req.json();
  const user = await User.create(body);
  return NextResponse.json(user);
}

export async function DELETE(){
  await dbConnect();
  const {name} =await req.json();
  const newUser = await User.findOneAndDelete(name);
  return NextResponse.json(newUser)
}