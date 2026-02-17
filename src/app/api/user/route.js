import { users } from "@/util/db";
import { NextResponse } from "next/server";

// export async function GET(request,Response) {
//     return NextResponse.json({
//         name:"combo",
//         age:26,
//         city:"mohali"
//     },{status:200})
// }

export async function GET(request,Response) {
    const data = users;
    return NextResponse.json(data,{status:200})
}

export async function POST(request,response){
    const payload = await request.json();
    console.log(payload);
    if(!payload.name || !payload.email){
        return NextResponse.json({result:"Name and email is required",success:false},{status:400})
    }
    return NextResponse.json({result:"new user created",success:true},{status:201})
}