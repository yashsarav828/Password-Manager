import React from 'react'

const navbar = () => {
  return (
    <div className='bg-gray-700 flex items-center justify-around h-16'>
      <div className="">
        <span className='text-green-500 font-bold text-xl'>&lt;</span>
       <span className='text-white font-bold text-xl'>Pass</span>
       <span className='text-green-500 font-bold text-xl'>OP/&gt;</span>
      </div>
      <button className='bg-green-400 px-3 py-1 rounded-full text-white font-semibold hover:scale-120'>GitHub</button>
    </div>
  )
}

export default navbar
