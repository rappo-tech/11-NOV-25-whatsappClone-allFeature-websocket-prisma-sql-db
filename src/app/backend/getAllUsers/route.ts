import {  NextResponse } from "next/server";
import prisma from "../../../../lib/prisma";
export async function GET() {
console.log(` backend req came`)
    try{
const all=await prisma.allInstaUser.findMany({include:{allPosts:true}})
console.log(all)
return NextResponse.json(all,{status:201})
    }catch{
return NextResponse.json('try catch error ',{status:500})
    }
}