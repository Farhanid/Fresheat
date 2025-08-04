import React from 'react'
import { motion } from "framer-motion";

const Words = () => {
     const items = [
    "GRILLED CHICKEN",
    "CHICKEN PIZZA",
    "BURGER",
    
  ];
  return ( 
    <motion.div 
    initial ={{opacity: 0, y: 40 }} 
                     whileInView={{opacity: 1, y: 0 }}
                     transition={{duration:0.5}}
                     viewport={{once:true}}
    className='w-full '>
    <div className='max-w-7xl mx-auto'>
        <div className="w-full bg-[#181818]  py-12 overflow-hidden">
  <motion.div
    className="flex gap-10 text-[5vw] sm:text-[4vw] md:text-[3vw] lg:text-[2.5vw] font-extrabold text-black whitespace-nowrap"
    animate={{ x: ["100%", "-100%"] }}
    transition={{
      duration: 30,
      repeat: Infinity,
      repeatType: "loop",
      ease: "linear",
    }}
  >
    {[...items, ...items, ...items].map((text, index) => (
      <span
        key={index}
        className="mr-10 font-bold text-8xl text-black/40 hover:text-red-600 relative group cursor-pointer"
      >
        {text}
       
      </span>
    ))}
  </motion.div>
</div>
    </div>
    </motion.div>
  )
}

export default Words