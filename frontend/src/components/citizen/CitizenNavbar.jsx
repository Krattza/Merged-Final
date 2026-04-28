import React, { useEffect } from 'react'

const CitizenNavbar = ({firstName}) => {

  
  return (
    // changes to - bg color, removing backdrop-blur-md , adjusted paddig
    <div className="w-full  bg-gray-800/80 backdrop-blur-md shadow-[0_2px_4px_rgba(0,0,0,0.08)]  py-6">

  <h1 className="text-lg text-white text-center md:text-xl font-medium  tracking-wide">
    Welcome {firstName}
  </h1>

  {/* optional right side actions */}
  {/* <div className="flex items-center gap-4"> */}
    {/* future buttons/icons */}
  {/* </div> */}

</div>
  )
}

export default CitizenNavbar