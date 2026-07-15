import React, { useState } from 'react'
import { FaBars } from 'react-icons/fa'
import { FaXmark } from 'react-icons/fa6'
import { CiHome } from "react-icons/ci";
import { TbFileDescription } from "react-icons/tb";
import { SiAgentskills } from "react-icons/si";
import { GoProject } from "react-icons/go";
import { RiTimelineView } from "react-icons/ri";
import { MdOutlinePhonePaused } from "react-icons/md";
import { motion } from 'framer-motion';
const Navbar = () => {
    const [showmenu,setShowMenu]= useState(false)
    const toogleFunction= ()=>{

    }

  return (
    <div className='fixed w-full z-50 top-0 right-0 bg-dark-100/90 backdrop-blur-sm py-4 px-8 shadow-lg '>
        {/* for large device */}
      <div className='container  mx-auto flex justify-between items-center'>
        <div>
            <a href="" className='text-3xl font-bold text-white '>
                Aftab <span className='text-purple' >Khan</span>
                <div className='size-4 bg-purple rounded-full' ></div>
            </a>
        </div>

        <div className='hidden md:flex space-x-10 '>
            <a href="#home" className='text-white/80 relative transition duration-300 hover:text-purple group'>
                <span>Home</span>
                <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
            </a>
            <a href="#about" className='text-white/80 relative transition duration-300 hover:text-purple group'>
                <span>About</span>
                <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
            </a>
            <a href="#skill" className='text-white/80 relative transition duration-300 hover:text-purple group'>
                <span>Skills</span>
                <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
            </a>
            <a href="#project" className='text-white/80 relative transition duration-300 hover:text-purple group'>
                <span>Project</span>
                <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
            </a>
            <a href="#work" className='text-white/80 relative transition duration-300 hover:text-purple group'>
                <span>Experience</span>
                <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
            </a>
            <a href="#form" className='text-white/80 relative transition duration-300 hover:text-purple group'>
                <span>Contact</span>
                <span className='absolute left-0 -bottom-1 w-0 h-0.5 bg-purple transition-all duration-300 group-hover:w-full'></span>
            </a>
        </div>
         {/* for small device  */}
      <div className='md:hidden'> 
        {
            showmenu ? <FaXmark  onClick={()=>setShowMenu(!showmenu)} className='text-2xl cursor-pointer'/>:<FaBars onClick={()=>setShowMenu(!showmenu)} className='text-2xl cursor-pointer' />
        }
       
       
      </div>
      <div className={`md:hidden fixed top-0 right-0  w-[60%]  bg-white h-screen ${showmenu?'translate-x-0':'translate-x-full '} transition-all duration-500 px-2 py-2`}>
        <FaXmark  onClick={()=>setShowMenu(!showmenu)} className='text-2xl cursor-pointer text-black'/>
            
            <div
           
             className='flex flex-col mt-8 gap-5 ml-5'> <a
             
             onClick={()=>setShowMenu(!showmenu)} href="#home" className='text-black relative transition duration-300 flex justify-between mr-5  hover:bg-slate-200 p-2 rounded-lg'>
                <span>Home</span>
                <CiHome className='size-5' />
              </a>  
            <a 
             
            onClick={()=>setShowMenu(!showmenu)} href="#about" className='text-black relative transition duration-300 hover:bg-slate-200 p-2 rounded-lg flex justify-between mr-5 '>
                <span>About</span>
                <TbFileDescription className='size-5' />
            </a>
            <a
            
             onClick={()=>setShowMenu(!showmenu)} href="#skill" className='text-black relative transition duration-300  hover:bg-slate-200 p-2 rounded-lg flex justify-between mr-5'>
                <span>Skills</span>
                <SiAgentskills className='size-5' />
            </a>
            <a 
             
             onClick={()=>setShowMenu(!showmenu)} href="#project" className='text-black relative transition duration-300  hover:bg-slate-200 p-2 rounded-lg flex justify-between mr-5'>
                <span>Project</span>
                <GoProject className='size-5' />
            </a>
            <a onClick={()=>setShowMenu(!showmenu)} href="#work" className='text-black relative transition duration-300  hover:bg-slate-200 p-2 rounded-lg flex justify-between mr-5'>
                <span>Experience</span>
                <RiTimelineView className='size-5' />
            </a>
            <a onClick={()=>setShowMenu(!showmenu)} href="#form" className='text-black relative transition duration-300  hover:bg-slate-200 p-2  rounded-lg flex justify-between mr-5'>
                <span>Contact</span>
                <MdOutlinePhonePaused  className='size-5'/>

            </a>
            </div>
      </div>
      </div>
      
      
    </div>
  )
}

export default Navbar
