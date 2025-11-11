'use client'

import { useCallback, useRef, useState } from "react"
import axios from "axios"

export default  function CreateUser() {
const ws= useRef<WebSocket|null>(null)
const [isOn,setIsOn]=useState<boolean>(false)    
const [senderId,setSenderId]=useState<string>('')
const  groupId='boys group'
const [msg,setMsg]=useState<string>('')
const [status,setStatus]=useState<string>('')
const [incomingMsg,setIncomingMsg]=useState<string>('')
const [activeUsersArr,setActiveUsersArr]=useState<string[]>([])
const [reciverId,setReciverId]=useState<string>('')
const [msgSenderId,setMsgSenderId]=useState<string>('')
const [msgArr,setMsgArr]=useState<string[]>([])
const [showMsgs,setShowMsgs]=useState<boolean>(false)




//const join 
const join=()=>{
try{
ws.current=new WebSocket('ws://localhost:5001/')
ws.current.onopen=()=>{
ws.current?.send(JSON.stringify({
type:"JOIN", 
senderId, 
groupId
}))
}
ws.current.onmessage=handleMsgFromSocket
ws.current.onclose=()=>{
ws.current=null
setIsOn(false)
}
ws.current.onerror=()=>{
ws.current=null 
setIsOn(false)
}

}catch{
setStatus('try catch error ')
}
}

const nonSocketChat=async()=>{
try{
const response=await axios.post('/backend/createMsg',{msg,reciverId,senderId},{headers:{'Content-Type':"application/json"}})
if(response.status===201){
setStatus(response.data)
}
}catch{
setStatus('try catch error ')
}
}


const socketChat=()=>{
try{
ws.current?.send(JSON.stringify({
type:"ONE_ON_ONE_CHAT", 
groupId,
reciverId,//why sucessfully seen msg is not showing inthe sender dashbored
senderId, 
msg
}))
nonSocketChat()
}catch{
setStatus('try catch error on oneOnOne chat')
}
}


const oneOnOneChat=()=>{
if(activeUsersArr.includes(reciverId)){
socketChat()
}else{
nonSocketChat()
}

}


const getUndeliverdMsg=async()=>{
try{
const response=await axios.post('/backend/getMsgs',{senderId},{headers:{'Content-Type':"application/json"}})
if(response.status===201){
setMsgArr(response.data)
}
}catch{
setStatus('try catch error frotend')
}
}






const  seenMsg=useCallback(()=>{
try{
ws.current?.send(JSON.stringify({
type:"MSG_SEEN", 
groupId,
reciverId:msgSenderId, 
senderId, 
msg:"msg  seen by reciver  "
}))
}catch{
setStatus('try catch error on oneOnOne chat')
}
},[msgSenderId,senderId])


const handleMsgFromSocket=(event:MessageEvent)=>{
const incomingParsedMsg=JSON.parse(event.data) as {type:string,msg:string,obj:string[],sender:string}
const {msg,type,obj,sender}=incomingParsedMsg
if( type==='JOIN'){
setIncomingMsg(msg)
setActiveUsersArr(obj)
setIsOn(true)
getUndeliverdMsg()
}else if(type==='ONE_ON_ONE_CHAT'){
setIncomingMsg(msg)
//send  that  incoming msg to backend postgress sql db 
oneOnOneChat()
setMsgSenderId(sender)
setMsgArr(pre=>[...pre,msg])
}else if(type==='MSG_SENT'){
setIncomingMsg(msg)
}else if(type==='MSG_SEEN'){
setIncomingMsg(msg)
}
}

const handleSeenMsg=()=>{
if(!showMsgs){
setShowMsgs(true)
}else{
setShowMsgs(false)
}
seenMsg()
}





return (<div>
<p>websocket page</p>
<p>{isOn?'websocket on':"websocket off"}</p>
<p>warning:-{status}</p>

<button onClick={handleSeenMsg} className="bg-yellow-700">msg from websocket:- {incomingMsg}</button>

{showMsgs&& 
<div className="bg-yellow-500">{
msgArr.map((elemnt,index)=>{
return <div key={index}>
<p>{elemnt}</p>
</div>
})
    }</div>

}



<input
type="text"
placeholder='enter sedner id '
value={senderId}
onChange={(e)=>setSenderId(e.target.value)}
/>
<button onClick={join}>join</button>

<p>all active user </p>
<div>{
activeUsersArr.map((element,index)=>{
return <div className="bg-red-600" key={index}>
<p>{element}</p>

</div>
})
    }</div>


<input
type="text"
placeholder="enter your reciver userName"
value={reciverId}
onChange={(e)=>setReciverId(e.target.value)} 
/>
<input
type="text"
placeholder="enter your msg "
value={msg}
onChange={(e)=>setMsg(e.target.value)}
/>
<button onClick={oneOnOneChat}>send msg </button>

<p className="bg-purple-600">who send the msg to you :-{msgSenderId}</p>


</div>)
}