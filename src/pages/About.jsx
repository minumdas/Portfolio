import React from 'react'
import Hero from '../components/Hero'
import Resume from './Resume'
import { motion } from 'framer-motion'
const About = () => {
  return (
    <div>
      <motion.div
        initial={{opacity:0, y:20}}
        animate={{opacity:1 , y:0}}
        exit={{opacity:0,y:20}}
        transition={{duration:0.6}}
        className=''
        >
      <Hero />
      </motion.div>
    </div>
  )
}

export default About
