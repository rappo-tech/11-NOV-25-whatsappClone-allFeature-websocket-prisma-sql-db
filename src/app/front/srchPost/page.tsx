'use client'
import { useSearchParams } from "next/navigation"
import { useCallback, useEffect, useState } from "react"
import axios from "axios"
import { AllPostsType } from "../[userName]/UIAllPosts"

export default function  SrchPost() {
const searchParams=useSearchParams()
const userName=searchParams.get('userName')
const [arr,setArr]=useState<AllPostsType[]>([])
const [status,setStatus]=useState<string>('')


const srchUser=useCallback(async()=>{
try{
const response=await axios.post('/backend/getAllPosts',{userName},{headers:{'Content-Type':"application/json"}})
if(response.status===201){
setArr(response.data)
}
}catch{
setStatus('try catch error')
}
},[userName])

useEffect(()=>{
srchUser()
},[srchUser])



return (<div>
<p className="bg-green-600">{userName}</p>

<div>{
arr.map((element,index)=>{
return <div key={index}>
<p className="bg-violet-900">{element.imgUrl}</p>
<p className="bg-violet-600"  >{element.post}</p>
</div>
})
    }</div>

<p>warning:-{status}</p>

</div>)
}