import React from 'react'
import { motion } from 'framer-motion'
import { skills } from '../assets/assets'
import { div } from 'framer-motion/client'
const Skills = () => {
  return (
    <motion.div
     initial={{opacity:0, y:50}} 
          whileInView={{opacity:1,y:0}}
          transition={{duration:1,ease:"easeOut"}}
          viewport={{once:false,amount:0.2}}
          id='skills'
          className='bg-dark-100'
    >
     <div className='container mx-auto px-6 mb-20'>
        <h2 className='text-3xl font-bold text-center mb-4'>My <span className='text-purple'>Skills</span>  </h2>
        <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>Technologies I work with to bring ideas to life</p>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-8'>
          {skills.map((item,index)=>(
            <div className='bg-slate-200/10 rounded-2xl p-2'>
                <div className='flex  items-center gap-3 font-semibold mb-2 ml-2'>
                    <item.icon className='text-purple'/>
                    <h2>{item.title}</h2>

                </div>
                <p className='text-sm mb-5 ml-2 text-gray-400'>{item.description}</p>
                {item.tags.map((data,i)=>(
                    <button className='bg-slate-100/10 ml-2 rounded-md mb-2 p-2'>{data}</button>
                ))}
            </div>
          ))}
        </div>
     </div>
    </motion.div>
  )
}

export default Skills
