'use client'
import axios from "axios";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default  function  SrchPost() {
const searchParams=useSearchParams()
const userName=searchParams.get('userName')
const[arr,setArr]=useState<string[]>([])
const router=useRouter()



const searchInBackend=async()=>{
const response= await axios.post('/localhost3000',{userName},{headers:{'Content-Type':"application/json"}})
if(response.status===201){
setArr(response.data)
}else{
setArr([])
}
}


const send=()=>{
router.push(`/front/${userName}`)
}







return (<div>

<button className="bg-purple-500" onClick={send}> get this User AllPosts </button>



<p>{userName}</p>
<button className="bg-yellow-400" 
onClick={searchInBackend}
>srch  post from this user </button>


<div>{
arr.map((elemtn,index)=>{
return <div key={index}>
<p>{elemtn}</p>
</div>
})
    }</div>

<p>{arr.length}</p>

</div>)
}