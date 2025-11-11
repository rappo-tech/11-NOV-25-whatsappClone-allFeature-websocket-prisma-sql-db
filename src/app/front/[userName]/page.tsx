import UIAllPost from "./UIAllPosts";
import { AllPostType } from "./UIAllPosts";
export  default async function DataFetch({params}:{params: Promise<{userName:string}>}) {
const  {userName}=await params

const res=await fetch(`http://localhost:3000/backend/getAllPosts`,{
method:"POST", 
headers:{'Content-Type':"application/json"}, 
body:JSON.stringify({userName}), 
cache:"no-cache"
})
const allPosts :AllPostType[]= await res.json()
return <UIAllPost userName={userName}  allPosts={allPosts}     />
}