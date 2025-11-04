'use client'

import { useState } from "react"

interface  PostType{
post:string, 
imgUrl?:string
}

export default function  GetOwnUserPost() {
const[arr,setArr]=useState<PostType[]>([])
const[status,setStatus]=useState<string>('')
const[userName,setUserName]=useState<string>('')






}