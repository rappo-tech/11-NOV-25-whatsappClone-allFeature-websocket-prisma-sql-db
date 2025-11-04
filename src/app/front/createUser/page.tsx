'use client'
import { useSearchParams } from "next/navigation"
import { useState } from "react"
import axios from "axios"

export default  function CreateUser() {
const searchParams=useSearchParams()
const userName= searchParams.get('userName')
const  [post,setPost]=useState<string>('')
const [imgUrl,setImgUrl]=useState<string>('')
const  [status,setStatus]=useState<string>('')

const createPost=async()=>{
try{
const response=await axios.post('/backend/createPost',{userName,imgUrl,post},{headers:{'Content-Type':"application/json"}})
if(response.status===201){
setStatus(response.data.id)
}
}catch{
setStatus('try catch error')
}
}


return (<div>

<input
type="text"
placeholder="enter post..."
value={post}
onChange={(e)=>setPost(e.target.value)}
/>

<input
type="text"
placeholder="enter imgurl... "
value={imgUrl}
onChange={(e)=>setImgUrl(e.target.value)}
/>

<button onClick={createPost}>create post </button>

<p>warning:- {status}</p>


</div>)
}