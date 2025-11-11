import { NextResponse,NextRequest } from "next/server";
import prisma from "../../../../lib/prisma";
export async function POST(req:NextRequest) {
try{
console.log(`get msgs req came `)
const body=await req.json()
if(!body){
return NextResponse.json('cant find the body ')
}
const {senderId}=body 
console.log(`${senderId} req came `)
const findSenderUser=await prisma.allInstaUser.findFirst({
where:{userName:senderId}, 
include:{allMsgs:true}
})
if(!findSenderUser){
console.log('cant find the userName ')
return NextResponse.json('cant find  the sender',{status:404})
}
console.log(`user allMsgs Obj:- ${findSenderUser.allMsgs}`)
const onlyMsgsArr=Array.from(findSenderUser.allMsgs).map((x)=>x.msg)
console.log(`only msgs arr :- ${onlyMsgsArr}`)
return NextResponse.json(onlyMsgsArr,{status:201})
}catch{
return NextResponse.json('try catch err backend',{status:500})
}
}