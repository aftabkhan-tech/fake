import React from 'react'
import { motion } from 'framer-motion'
import facebook from './facebook.png'
import instagram from './instagram.png'
import linkdin from './linkdin.png'
const Footer = () => {
  return (
      <motion.div
      
          initial={{opacity:0, y:50}} 
          whileInView={{opacity:1,y:0}}
          transition={{duration:1,ease:"easeOut"}}
          viewport={{once:false}}
    > 
    <div className='w-full bg-slate-200/10 flex flex-col md:flex-row p-8 mt-7 md:justify-between'>
    <div>© 2025 Created By Aftab Khan. All rights reserved.</div> 
   
    <div className='flex flex-row justify-center max-md:mt-5 gap-x-10 items-center'>
       <a href=""><img className='size-8' src={facebook} alt="" /></a>
       <a href=""><img className='size-8' src={linkdin} alt="" /></a>
      <a href=""> <img className='size-10' src={instagram} alt="" /></a>
    </div>
     </div>
      
    </motion.div>
  )
}

export default Footer
