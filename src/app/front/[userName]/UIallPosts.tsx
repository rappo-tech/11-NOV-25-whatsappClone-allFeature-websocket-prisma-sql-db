'use client'
import { useRouter } from "next/navigation"
export interface AllPostsType{
post:string, 
imgUrl:string
}

export default  function UIAllPosts({userName,allPosts}:{userName:string,allPosts:AllPostsType[]}) {
const router=useRouter()
return (<div>
<p className="bg-red-700">{userName}</p>

<div>{
allPosts.map((elemnt,index)=>{
return <div key={index}>
<button className="bg-yellow-300" 
onClick={()=>router.push(`/front/${userName}/singlePost/${elemnt.post}`)}
>{elemnt.post}</button>
<p className="bg-green-800">{elemnt.imgUrl}</p>
</div>
})
    }</div>




</div>)
}