import React from 'react'
import {motion} from 'framer-motion'
import { aboutInfo, assets} from '../assets/assets'
const About = () => {
  return (
   <motion.div
   className='py-20 bg-dark-200'
    initial={{opacity:0,y:50}}
    whileInView={{opacity:1,y:0}}
    transition={{duration:0.6, ease:'easeOut'}}
    viewport={{once:true}}
    id='about'

   >
    <div className='container mx-0 px-6'>
        <h1 className='text-3xl font-bold text-center mb-4'>About  <span className='text-purple'>Me</span> </h1>
        <p className='text-gray-400 text-center max-w-2xl mx-auto mb-16'>get to know about my background and passion</p>

        {/* image +my journey */}
        <div className='flex flex-col md:flex-row items-center gap-12'>
          {/* image */}
          <div className='md:w-1/2 rounded-2xl overflow-hidden'>
          <motion.img 
          initial={{opacity:0, y:50}} 
          whileInView={{opacity:1,y:0}}
          transition={{duration:0.9,ease:"easeOut"}}
          viewport={{once:false,amount:0.2}}
          className='w-full h-full object-cover'
           src={assets.profileImg} alt="" /></div>
           {/* text-content */}
           <motion.div  
           className='md:w-1/2'
            initial={{opacity:0, y:50}} 
          whileInView={{opacity:1,y:0}}
          transition={{duration:0.9,ease:"easeOut"}}
          viewport={{once:false,amount:0.2}}
           >
            <div className='rounded-2xl p-8'>
              <h2 className='text-2xl font-semibold mb-6'>My Journey</h2>
              <p className='text-graay-300 mb-6'>I'm a passionate full-stack developer with over 5 years of experience creating digital solutions for businesses around the world. My journey started with basic HTML/CSS websites and has evolved into building complex web applications with modern frameworks.</p>
               <p className='text-graay-300 mb-12' >I'm a passionate full-stack developer with over 5 years of experience creating digital solutions for businesses around the world. My journey started with basic HTML/CSS websites and has evolved into building complex web applications with modern frameworks.</p>
             {/* cards */}
             <div className='grid grid-cols-1 md:grid-cols-2 gap-6 '>
               {aboutInfo.map((item,index)=>(
                <div key={index} className='bg-slate-200/10 rounded-2xl p-6 transition-transform duration-300 hover:translate-y-2 cursor-pointer -w-[300px] min-h-[200px]'>
                  <div className='text-purple text-4xl mb-4  '>
                    <item.icon/>
                  </div>
                  <h3 className='text-3xl font-semibold mb-3'>{item.title}</h3>
                  <p className='text-gray-400'>{item.description}</p>
                </div>
               ))}
             </div>
           </div>
           </motion.div>
        </div>
    </div>
   </motion.div>
  )
}

export default About
