'use client'

import { useCallback, useEffect, useState } from "react"
import axios from "axios"
import { useRouter } from "next/navigation"

export  interface AllPostsType{
post:string, 
imgUrl:string
}


export interface AllUsersType{
userName:string, 
allPosts:AllPostsType[]
}


export default  function  GetAllUsers() {
const [allUsersArr,setAllUsersArr]=useState<AllUsersType[]>([])
const [status,setStatus]=useState<string>('')
const [srchParams,setSrchParams]=useState<string>('')
const router=useRouter()


const getAllUsers=useCallback(async()=>{
try{
const response=await axios.get('/backend/getAllUsers')
if(response.status===201){
setAllUsersArr(response.data)
}
}catch{
setStatus('try catch error ')
}
},[])

useEffect(()=>{
getAllUsers()
},[getAllUsers])

const veiwAllPosts=(userName:string)=>{
router.push(`/front/${userName}`)
}






return (<div>

<input
type="text"
placeholder="enter user srch names "
value={srchParams}
onChange={(e)=>setSrchParams(e.target.value)}
/>
<button className="bg-green-500" onClick={()=>router.push(`/front/srchPost?userName=${srchParams}`)}>srch</button>



<div>{
allUsersArr.map((elemnt,index)=>{
return <div key={index}>
<button className="bg-green-600">{elemnt.userName}</button>
<button className="bg-yellow-600" 
onClick={()=>veiwAllPosts(elemnt.userName)} >veiw all posts of this user  </button>
</div>
})
  }</div>
<p>warning:- {status}</p>



</div>)
}