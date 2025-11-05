'use client'

import { useCallback, useEffect, useState } from "react"
import axios from "axios"
import { useRouter } from "next/navigation"


export interface PostType{
post:string,
}
export interface ArrType{
userName:string, 
allPosts:PostType[]

}

export  default function GetAllUsers() {
const [arr,setArr]=useState<ArrType[]>([])
const [status,setStatus]=useState<string>('')
const router=useRouter()
const [srchUser,setSrchUser]=useState<string>('')


const  getArr=useCallback(async()=>{
try{
const response=await axios.get('/backend/getAllUsers')
if(response.status===201){
setArr(response.data)
}
}catch{
setStatus('try catch error')
}
},[])


useEffect(()=>{
getArr()
},[getArr])

const searchUsers=()=>{
router.push(`/front/srchPost?userName=${srchUser}`)
}

const veiwUsers=(userName:string)=>{
router.push(`/front/${userName}`)
}




return (<div>


<input
type="text"
placeholder="search user`s post .... "
value={srchUser}
onChange={(e)=>setSrchUser(e.target.value)} 
/>
<button onClick={searchUsers} className="bg-red-500">srch users...</button>



<div>{
arr.map((element,index)=>{
return <div key={index}>
<button className="bg-teal-300">{element.userName}</button>
<button className="bg-purple-600"  onClick={()=>veiwUsers(element.userName)}>veiw this users all posts </button>
<div>{
element.allPosts.map((element2,index2)=>{
return <div key={index2}>
<p className="bg-yellow-600">{element2.post}</p>
</div>
})  
}</div>
</div>
})
  }</div>


<p>warning:- {status}</p>


</div>)
}