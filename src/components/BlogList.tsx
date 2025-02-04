"use client";
import React, { useState } from 'react'
import Blogs from '@/components/Blogs'

const BlogList = () => {
    const [menu, setMenu] = useState("All")
  return (
    <div>
        <div className='flex justify-center mx-10 gap-6 my-10'>
            <button onClick={()=>{setMenu("All")}} className={menu==="All"?'bg-black text-white py-1 px-4 rounded-sm':""}>All</button>
            <button onClick={()=>{setMenu("Technology")}} className={menu==="Technology"?'bg-black text-white py-1 px-4 rounded-sm':""}>Technology</button>
            <button onClick={()=>{setMenu("Startup")}} className={menu==="Startup"?'bg-black text-white py-1 px-4 rounded-sm':""}>Startup</button>
            <button onClick={()=>{setMenu("AI")}} className={menu==="AI"?'bg-black text-white py-1 px-4 rounded-sm':""}>AI</button>
            <button onClick={()=>{setMenu("Lifestyle")}} className={menu==="Lifestyle"?'bg-black text-white py-1 px-4 rounded-sm':""}>Lifestyle</button>
        </div>
        <Blogs selectedCategory={menu} />
    </div>
  )
}

export default BlogList