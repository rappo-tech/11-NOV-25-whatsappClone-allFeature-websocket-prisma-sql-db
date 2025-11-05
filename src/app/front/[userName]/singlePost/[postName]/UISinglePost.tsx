'use client'
export interface SinglePostType{
post:string, 
imgUrl:string, 
time:string, 
id:string
}

export  default function UISinglePOst({singlePostObj}:{singlePostObj:SinglePostType}) {
return (<div>

<div>{
Object.entries(singlePostObj).map(([key,value])=>(
<p className="bg-amber-600" key={key}>{value}</p>
))
    }</div>



</div>)
}