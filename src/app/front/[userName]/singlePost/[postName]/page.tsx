import { SinglePostType } from "./UISinglePost";
import UISinglePost from "./UISinglePost";
export default async function DataFetch({params}:{params:Promise<{userName:string,postName:string}>}) {
const  {userName,postName}=await params
const res=await fetch(`http://localhost:3000/backend/getSinglePost`,{
method:"POST", 
headers:{'Content-Type':"application/json"}, 
body:JSON.stringify({userName,postName}), 
cache:'no-cache'
})
const singlePost :SinglePostType=await res.json()
return <UISinglePost singlePost={singlePost} userName={userName}   />

}