import React from 'react'
import {assets} from '../assets/assets.js'
import {motion} from 'motion/react'
import { useNavigate } from 'react-router-dom'
import { AppContext } from '../context/AppContext.jsx'
const Header = () => {

  const {user , setShowLogin} = React.useContext(AppContext);
  const navigate = useNavigate();

  const onClickHandler = ()=>{
    if(user){
      navigate('/result');

    }else{
      setShowLogin(true);
    }
  }
      

  return (
    <motion.div className=' flex flex-col justify-center items-center
    text-center my-20 
    ' initial={{opacity:0.2 , y:100}}
    transition={{duration:1}}
    whileInView={{opacity:1 , y:0}}
    viewport={{once : true}}
    
    >
      <motion.div className='text-stone-500 inline-flex text-center gap-2bg-white px-6 py-1 rounded-full border
      border-neutral-500'
      
    initial={{opacity:0 , y:-20}}
    
    animate={{opacity:1 , y:0}}
    transition={{duration:0.8 , delay:0.2}}
    >
        <p>Best text to image generator</p>
        <img src={assets.star_icon} alt="" />
      </motion.div>
      <motion.h1 className="text-2xl sm:text-5xl font-semibold max-w-[480px] mx-auto mt-8 text-center leading-snug">
  <span className="block text-gray-800">Turn text to <span className='text-blue-600'
  initial={{opacity:0}}
  animate={{opacity:1}}
  transition={{duration:2 , delay:0.4}}
  
  
  >image</span></span>
  <span className="block text-orange-500">in seconds</span></motion.h1>
  <motion.p className='text-center max-w-xl mx-auto mt-5'
  initial={{opacity:0 , y:20}}
  animate={{opacity:1 , y:0}}
  transition={{duration:0.8, delay:0.6}} 
  
  >Unless your creativity with AI. Turn your imagination into visual art in 
    seconds - just type, and watch the magic happen.
  </motion.p>

  <motion.button
   onClick={onClickHandler}
  
  className='sm:text-lg text-white bg-black w-auto mt-8 px-12 py-2.5 flex items-center
  gap-2 rounded-full'
  whileHover={{scale:1.05}}
  whileTap={{scale:0.95}}
  initial={{opacity:0 }}
  animate={{opacity:1 }}
  transition={{default:{duration:0.5},opacity:{delay:0.8,duration:1}}}
  
  >
    Generate Images 
    <img className='h-5' src={assets.star_group} alt="" />
  </motion.button>

  <motion.div className='flex flex-wrap justify-center mt-16 gap-3'
  initial={{opacity:0}}
  animate={{opacity:1 }}
  transition={{duration:1 , delay:1}} 
  >
    {Array(6).fill('').map((item , index)=>(
        < motion.img
         whileHover={{scale:1.05,duration:0.1}}
        
        className='rounded hover:scale-105 transition-all duration-300 cursor-pointer max-sm:w-10'
        src={index % 2 ? assets.sample_img_2 : assets.sample_img_1} alt="" key={index}  width = {70}/>
    ))}
  </motion.div>

  <motion.p className='mt-2 text-neutral-600'
  initial={{opacity:0}}
  animate={{opacity:1 }}
  transition={{duration:0.8 , delay:1.2}}
  >Generated images from imagify</motion.p>
    </motion.div>
  )
}

export default Header
