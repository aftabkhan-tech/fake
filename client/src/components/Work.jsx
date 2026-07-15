import React from 'react'
import { motion } from 'framer-motion'
import { workData } from '../assets/assets'
import { FiDivideCircle } from 'react-icons/fi'
const Work = () => {
  return (
    <motion.div
          initial={{opacity:0, y:50}} 
          whileInView={{opacity:1,y:0}}
          transition={{duration:1,ease:"easeOut"}}
          viewport={{once:false,amount:0.2}}
    >
     <div className='container mx-auto px-5 '>
     <h1 className='text-3xl font-bold text-center mb-4' > work <span className='text-purple'>Experince</span> </h1>
     <p  className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>My professional journey so far</p>
     <div className='flex flex-col gap-5 flex md:items-center'>
        {
            workData.map((item,index)=>(
                <motion.div
                initial={{opacity:0,y:30}}
                whileInView={{opacity:1,y:0}}
                 className='flex gap-5'>
                    <div >
                        <div className='size-[20px] bg-purple rounded-full'></div>
                        <div className='w-[2px] h-full min-h-[120px] bg-purple relative top-[-20px] left-[10px]'></div>
                    </div>
                    <div className='bg-slate-200/10 rounded-md w-[600px] max-w-[600px] p-3'>
                        <div className='flex justify-between flex-col md:flex-row'>
                            <h2 className='text-2xl font-bold mb-2 ml-2'>{item.role}</h2>
                            <button className='bg-purple rounded-sm px-3 py-1.5 max-w-[200px] md:mt-2 md:mr-2 ml-2 mb-2'>{item.duration}</button>
                            </div>
                        <p className='text-gray-400 ml-2 text-sm'>{item.company}</p>
                        <div className='ml-2' >{item.description}</div>
                    </div>
                </motion.div>
            ))
        }
     </div>
     </div>
    </motion.div>
  )
}

export default Work

