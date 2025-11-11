'use client'
export  interface SinglePostType{
id:string, 
time:string, 
post:string, 
imgUrl:string
}

export default  function  UISinglePost({userName,singlePost}:{userName:string,singlePost:SinglePostType}) {
return (<div>
<p>userName:-{userName}</p>

<div className="bg-yellow-700">{
Object.entries(singlePost).map(([key,value])=>(
<p key={key}>{value}</p>
))
    }</div>



</div>)
}