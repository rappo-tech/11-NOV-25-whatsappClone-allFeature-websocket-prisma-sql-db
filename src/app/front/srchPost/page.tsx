'use client'
import { useSearchParams } from "next/navigation"
import { AllPostType } from "../[userName]/UIAllPosts"
import axios from "axios"
import { useCallback, useEffect, useState } from "react"
export  default  function SrchPost() {
const srchParams=useSearchParams()
const userName=srchParams.get('userName')
const [status,setStatus]=useState<string>('')
const [postArr,setPostArr]=useState<AllPostType[]>([])



const getPosts=useCallback(async()=>{
try{
const  response=await  axios.post('/backend/getAllPosts',{userName},{headers:{'Content-Type':"application/json"}})
if(response.status===201){
setPostArr(response.data)
}
}catch{
setStatus(`try catch errror `)
}
},[userName])

 
useEffect(()=>{
getPosts()
},[getPosts])

return (<div>

<div>{
postArr.map((elemnt,index)=>{
return <div key={index}>
<p>{elemnt.post}</p>
<p>{elemnt.imgUrl}</p>
</div>
})
    }</div>

<p>warning :-{status}</p>


</div>)
}