import React from 'react'

const HeroCard = () => {
  return (
   <>
<div className="w-[450px] h-[400px] border-2 border-white rounded-3xl flex flex-col items-center justify-center gap-4 p-6 transition duration-300 hover:bg-gray-800">

  <img
    className="w-24 h-24 rounded-full object-cover"
    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeXtCaHtBsmsNlsHJyxQKa0IuC8yQz-RggvQ&s"
    alt="Factories"
  />

  <h1 className="text-xl font-semibold relative group cursor-pointer">
    Factories
    <span className="block h-[2px] w-0 bg-blue-600 transition-all duration-300 group-hover:w-full mt-1"></span>
  </h1>

  <p className="text-center text-gray-300 text-sm px-4">
    Procedure/Documents/Checklist Inspection of factories
  </p>

</div>

{/* Boiler Card */}

<div className="w-[450px] h-[400px] border-2 border-white rounded-3xl flex flex-col items-center justify-center gap-4 p-6 transition duration-300 hover:bg-gray-800">

  <img
    className="w-24 h-24 rounded-full object-cover"
    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeXtCaHtBsmsNlsHJyxQKa0IuC8yQz-RggvQ&s"
    alt="Factories"
  />

  <h1 className="text-xl font-semibold relative group cursor-pointer">
    Boilers
    <span className="block h-[2px] w-0 bg-blue-600 transition-all duration-300 group-hover:w-full mt-1"></span>
  </h1>

  <p className="text-center text-gray-300 text-sm px-4">
    Procedure/Documents/Checklist Inspection of factories
  </p>

</div>

{/* Aboiut Us Card */}

<div className="w-[450px] h-[400px] border-2 border-white rounded-3xl flex flex-col items-center justify-center gap-4 p-6 transition duration-300 hover:bg-gray-800">

  <img
    className="w-24 h-24 rounded-full object-cover"
    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeXtCaHtBsmsNlsHJyxQKa0IuC8yQz-RggvQ&s"
    alt="Factories"
  />

  <h1 className="text-xl font-semibold relative group cursor-pointer">
    About Us
    <span className="block h-[2px] w-0 bg-blue-600 transition-all duration-300 group-hover:w-full mt-1"></span>
  </h1>

  <p className="text-center text-gray-300 text-sm px-4">
    Know more about our services.
  </p>

</div>

{/* Guide me wizards  */}


<div className="w-[450px] h-[400px] border-2 border-white rounded-3xl flex flex-col items-center justify-center gap-4 p-6 transition duration-300 hover:bg-gray-800">

  <img
    className="w-24 h-24 rounded-full object-cover"
    src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeXtCaHtBsmsNlsHJyxQKa0IuC8yQz-RggvQ&s"
    alt="Factories"
  />

  <h1 className="text-xl font-semibold relative group cursor-pointer">
    Guide Me Wizard
    <span className="block h-[2px] w-0 bg-blue-600 transition-all duration-300 group-hover:w-full mt-1"></span>
  </h1>

  <p className="text-center text-gray-300 text-sm px-4">
    A step by step guide to know how to fill our forms and inspection guidelines.
  </p>

</div>
   </>
  )
}

export default HeroCard