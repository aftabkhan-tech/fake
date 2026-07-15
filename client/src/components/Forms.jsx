import React from 'react'
import { motion } from 'framer-motion'
import { toast } from "react-toastify";
import axios from 'axios'
import { useState } from 'react';
const Forms = () => {
  const [name,setName]=useState("")
  const [email,setEmail]=useState("")
  const [number,setNumber]=useState("")
  const handlelogin= async (e)=>{
    e.preventDefault()
    try{
    const {data}= await axios.post("http://localhost:3000/api/auth/login",{
      name,
      email,
      number
    },
  {
    withCredentials:true
  })
    toast.success(data.message || "Data submitted successfully!");
    }catch(error){
     toast.error(
      error.response?.data?.message || "Something went wrong!"
    );
    }
  }
  return (
     <motion.div
          initial={{opacity:0, y:50}} 
          whileInView={{opacity:1,y:0}}
          transition={{duration:1,ease:"easeOut"}}
          viewport={{once:false,amount:0.2}}
    > 
    <div className='container mx-auto px-6 mt-15 mb-5'>
        <h1 className='text-3xl font-bold text-center mb-4'>Get In <span className='text-purple'>Touch</span></h1>
        <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16' >Have a project in mind or want to collaborate? Let's talk!</p>
        <div className=' flex w-full items-center justify-center  rounded-md'>
          <form action="" className='w-[350px] md:w-[42%] flex flex-col bg-slate-300/10 p-3 gap-2'>
            <label htmlFor="name">Your Name</label>
            <input onChange={(e)=>setName(e.target.value)} value={name} className='w-full bg-slate-100/10 p-2' type="text" name="" id="name" />
            <label htmlFor="email">Your Email</label>
            <input onChange={(e)=>setEmail(e.target.value)} value={email} className='w-full bg-slate-100/10 p-2' type="text" name="" id="email" />
            <label htmlFor="number">Your Number</label>
            <input onChange={(e)=>setNumber(e.target.value)} value={number} className='w-full bg-slate-100/10 p-2' type="text" name="" id="number" />
            <button className='bg-green-400 rounded-md px-4 py-1.5 mt-5' onClick={handlelogin} >Submit</button>
        </form>
        </div>
    </div>

    </motion.div>
  )
}

export default Forms
