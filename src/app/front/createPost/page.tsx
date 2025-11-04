'use client'
import { useState } from "react"
import axios from "axios"
import { useSearchParams } from "../../../../node_modules/next/navigation"

export default function CreatePost() {
const searchParams=useSearchParams()
const userName=searchParams.get('userName')
const [post,setPost]=useState<string>('')
const [status,setStatus]=useState<string>('')
const [imgUrl,setImgUrl]=useState<string>('')


const createPost=async()=>{
try{
const response= await axios.post('/backend/createPost',{userName,post,imgUrl}, 
{headers:{'Content-Type':"application/json"}})
if(response.status===201){
setStatus(response.data.id)
}
}catch{
setStatus('try catch  error ')
}
}


return (<div>

<p>{userName}</p>  

<input
type="text"
placeholder="enter your post... "
value={post}
onChange={(e)=>setPost(e.target.value)}
/>

<input
type="text"
placeholder="enter img url"
value={imgUrl}
onChange={(e)=>setImgUrl(e.target.value)}
/>

<button  onClick={createPost}>create post </button>

<p>warning:{status}</p>

</div>)
}












/*
import { useSearchParams } from "next/navigation"
export default function CreatePost() {
  const searchParams = useSearchParams()
  const userName = searchParams.get("userName")

  return (
    <div>
      <p className="bg-yellow-600">User: {userName}</p>
  
    </div>
  )
}
*/ 