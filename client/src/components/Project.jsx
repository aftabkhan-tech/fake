import React from 'react'
import { motion } from 'framer-motion'
import { projects } from '../assets/assets'
const Project = () => {
  return (
    <motion.div
          initial={{opacity:0, y:50}} 
          whileInView={{opacity:1,y:0}}
          transition={{duration:1,ease:"easeOut"}}
          viewport={{once:false}}
    >
    <div className='container mx-auto mb-6'>
       <h2  className='text-3xl font-bold text-center mb-4' >My <span className='text-purple'>Project</span> </h2> 
       <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>A selection of my recent work</p>
       <div className='grid grid-cols-1 sm:cols-2 md:grid-cols-3 justify-items-center '>
        {
         projects.map((item,index)=>(
            <div key={index} className='max-w-[300px] mb-5 bg-slate-100/10 rounded-xl'>
                <img src={item.image} className='w-full object-cover rounded-t-xl' alt="" />
                <h2 className='ml-2 font-semibold mb-2 '>{item.title}</h2>
                <p className='text-sm ml-2 mb-2 text-gray-400'>{item.description}</p>
                {item.tech.map((data,i)=>(
                    <button key={i} className='bg-slate-200/10 rounded-md ml-2 mb-2 px-[5px]'>{data}</button>
                ))}
                <div className='flex gap-5 pb-2 pl-2'>
                     <button className='px-6 py-3 bg-purple rounded-lg font-medium hover:bg-purple-700 transition-all duration-300'>View Demo</button>
            <button className='px-6 py-3 border border-purple rounded-lg font-medium hover:bg-purple/20 transition-all decoration-purple-300 '>Code</button>
                </div>
            </div>
         ))   
        }
       </div>
    </div>
    </motion.div>
  )
}

export default Project

