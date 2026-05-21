import { NextResponse } from "next/server";
import login from "../../../../models/login";
import dbConnect from "../../../../lib/db";
import signUp from "../../../../models/signUp";


export async function GET() {
    const result = await login.find();
    return NextResponse.json({ massage: 'This is logi get api' })
}

export async function POST(req) {
    await dbConnect();
    const { email, password } = await req.json();
    if (!email || !password) {
        return NextResponse.json("Email and password must be filled");
    }

    const signUpUsers = await signUp.find();
    const ourUsers = signUpUsers.filter(data => data.email == email);
    if(ourUsers.length<1){
        return NextResponse.json({massage:"Email not found Please Sign Up"})
    }
    if (ourUsers[0].password != password) {
       return NextResponse.json("Password does not matched")
    }
    return NextResponse.json({ massage: 'This is Login Post APi ' });
}