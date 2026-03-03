import React from 'react'

const LogoComp = ({imageScr}) => {
  return (
    <div className='w-20 text-center text-2xl font-serif '>
        {imageScr?<img src={imageScr} alt="Logo" className="w-10 h-full object-contain "/>:<h1>Thoght</h1>}
      
    </div>
  )
}

export default LogoComp
