import { SinglePostType } from "./UISinglePost"
import UISinglePOst from "./UISinglePost"

export  default async function DataFetch({params}:{params:Promise<{userName:string,postName:string}>}) {
const  {userName,postName}= await params
const response=await fetch(`http://localhost:3000/backend/getSinglePost`,{
method:"POST", 
headers:{'Content-type':'application/json'}, 
body:JSON.stringify({userName,postName}), 
cache:"no-cache"
})
const  singlePostObj :SinglePostType =await response.json()
return <UISinglePOst singlePostObj={singlePostObj}  />
}