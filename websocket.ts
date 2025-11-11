import { WebSocketServer,WebSocket } from "ws";
import http from 'http'
const server= http.createServer()
const  wss=new WebSocketServer({server})
const allGroups :Map<string,Map<string,WebSocket>>= new Map()
//.has(),.set(),.get() ,.delete()
/* 
allGroups={
boyGroup:{alex:chromeSocket,roy:edgeSocket,ramy:chromeSocket}, 
familyGroup:{brother:chromeSocket,sister:chromeSocket,cousion:edgeSocket}, 
frndGroup:{joe:chromeSocket,ross:chromeSocket,larry:edgeSocket}
}
*/
wss.on('connection',(socket:WebSocket)=>{

socket.on('message',(data:string)=>{
const parsedMsg=
JSON.parse(data) as {type:string,groupId:string,senderId:string,reciverId:string,msg?:string}
const {type,groupId,senderId,reciverId,msg}= parsedMsg

const JoinSendMsgToAllGroups=()=>{
if(!allGroups.has(groupId)){
allGroups.set(groupId,new Map())
}
allGroups.get(groupId)!.set(senderId,socket)
const allUsersFromGroups=Array.from(allGroups.get(groupId)?.keys()||[])
allGroups.get(groupId)?.forEach((socket)=>{
if(socket.readyState===WebSocket.OPEN){
console.log(`joined  msg for this ${senderId} user came; allGroups:${allUsersFromGroups},obj: ${allUsersFromGroups} `)
socket.send(JSON.stringify({type:"JOIN",msg:` this  new user has joined ${senderId} the group  ${groupId};allGroups:${allUsersFromGroups} `,
    obj:allUsersFromGroups}))
}
})
}
const sendMsgToOneGroup=()=>{
const findGroup=allGroups.get(groupId)
if(!findGroup){
console.log(`ccant find the group `)
return 
}
findGroup.forEach((socket)=>{
if(socket.readyState===WebSocket.OPEN){
socket.send(JSON.stringify({type:`SEND_MSG_TO_ONE_GROUP`,msg:msg?.toUpperCase()}))
}
})
}
const OneOnOneChat=()=>{
if(allGroups.has(groupId)){
const findReciver=allGroups.get(groupId)?.get(reciverId)
if(!findReciver){
return 
}
if(findReciver && findReciver.readyState===WebSocket.OPEN){
findReciver.send(JSON.stringify({
type:"ONE_ON_ONE_CHAT", 
msg:msg?.toUpperCase(), 
sender:senderId, 
reciverId
}))
socket.send(JSON.stringify({type:'MSG_SENT',msg:'only message sent sucessfully not seen '}))
}
} 
}
const seenMsg=()=>{
if(allGroups.has(groupId)){
const findReciver=allGroups.get(groupId)?.get(reciverId)
console.log(reciverId)
if(findReciver && findReciver.readyState===WebSocket.OPEN){
findReciver.send(JSON.stringify({type:"MSG_SEEN",msg:"msg is seen by reciver "}))
}
}
}








if(type==='JOIN'){
JoinSendMsgToAllGroups()
console.log('join msg call')
}else if(type==='SEND_MSG_TO_ONE_GROUP'){
sendMsgToOneGroup()
}else if(type==='ONE_ON_ONE_CHAT'){
OneOnOneChat()
}else if(type==='MSG_SEEN'){
seenMsg()
}
})


})


//send msg  to all Groups
//send msg to all members in one Groups 
//send msg to allMembers in one Groups except your self 
//sedn msg to only 1 guy  from one group 1:1 chat 

server.listen(5001,()=>console.log(`server started at port 5001`))