'use client'
import { useRouter } from "next/navigation"
export interface AllPostType{
post:string, 
imgUrl:string
}

export default  function UIAllPost({userName,allPosts}:{userName:string,allPosts:AllPostType[]}) {
const router= useRouter()
return (<div>

<p>{userName}</p>

<div>{
allPosts.map((elemnt,index)=>{
return <div key={index}>
<button className='bg-green-700'
onClick={()=>router.push(`/front/${userName}/singlePost/${elemnt.post}`) }
>{elemnt.post}</button>
<p className="bg-green-600">{elemnt.imgUrl}</p>
</div>
})
    }</div>




</div>)
}