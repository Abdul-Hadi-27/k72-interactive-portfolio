import React from 'react'
import { Link } from 'react-router-dom'

const HomeBottomText = () => {
  
  return (
    <div className='font-[font2] flex items-center justify-center gap-2 '>
     <div className='border-3 hover:border-[#d3fd50] hover:text-[#d3fd50] flex items-center border-white rounded-full uppercase px-10'>
      <Link className='text-[6vw] mt-1 leading-[0.9] ' to='/projects'>Projets</Link>
      

     </div>
     <div className='border-3 flex items-center  hover:border-[#d3fd50] hover:text-[#d3fd50] border-white rounded-full uppercase'>
      <Link className='text-[6vw] mt-1 px-10 leading-[0.9] ' to='/agence'>agence</Link>
      

     </div>
     
    </div>
  )
}

export default HomeBottomText