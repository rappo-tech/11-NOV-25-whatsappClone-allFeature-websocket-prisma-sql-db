import { NextRequest, NextResponse } from "next/server";
import prisma from "../../../../lib/prisma";
//import prisma from "../../../../lib/prisma";

export  async function POST(req:NextRequest) {
try{
const body=await req.json()
if(!body){
return 
}
const  {msg,reciverId,senderId}=body
console.log(`sucessfully req came ${msg}+${reciverId}+${senderId}`)
const findUser=await prisma.allInstaUser.findFirst({
where:{userName:reciverId}
})
if(!findUser){
console.log('cant find the reciver Id ')
return NextResponse.json('cant  find user ',{status:404})
}
const response=await prisma.allMsgs.create({
data:{msg,userId:findUser.id,sender:senderId}, 
select:{id:true}
})
console.log(response.id)
return NextResponse.json(response.id,{status:201})
}catch{
return NextResponse.json('try catch error ',{status:500})
}
}