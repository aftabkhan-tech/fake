import React from 'react'
import { motion } from 'framer-motion'
import { div } from 'framer-motion/client'
import  { assets } from '../assets/assets'
const Hero = () => {
  return (
    <motion.div
    className='min-h-screen flex items-center pt-25 pb-16 bg-gradient-to-r from-[#1a1a1a] via-[#2d2d2d] to-[#1a1a1a]'
    initial={{opacity:0,y:50}}
    whileInView={{opacity:1,y:0}}
    transition={{duration:0.6, ease:'easeOut'}}
    viewport={{once:true}}
    
    >
      <div className='container mx-auto px-10 flex flex-col md:flex-row items-center justify-between'>
        {/* left side content */}
        <div className='md:w-1/2 w-full mb-10 md:mb-0'>
         <h1 className='text-4xl md:text-6xl font-bold mb-4' >Hi, I'm <span className='text-purple'>Aftab Khan</span> </h1>
         <h2  className='text-2xl md:text-4xl font-semibold mb-6 typewriter '>Full Stack Developer</h2>
         <p className='text-lg text-gray-300 mb-8' >I develop modern full-stack web applications with clean code, responsive design, and seamless user experiences.</p>
         <div className='flex gap-10'>
            <button className='px-6 py-3 bg-purple rounded-lg font-medium hover:bg-purple-700 transition-all duration-300'> Work</button>
            <button className='px-6 py-3 border border-purple rounded-lg font-medium hover:bg-purple/20 transition-all decoration-purple-300 '>Contact</button>
         </div>
        </div>
        {/* right side content */}
        <div className='md:w-1/2  flex justify-center '>
           <div  className='relative size-64 md:size-80'>
            <div  className='absolute inset-0 rounded-full bg-gradient-to-r from-purple to-pink animate-pulse-slow opacity-70'>
                <motion.img 
                animate={{y:[0,-20,0]}}
                transition={{duration:4,repeat:Infinity,repeatType:"loop",ease:"easeInOut"}}
                 className=' relative  size-64 md:size-80 object-cover z-10 animate-float rounded-full' src={assets.profileImg} alt="" />
            </div>
           </div>
        </div>
      </div>
    </motion.div>
  )
}

export default Hero
