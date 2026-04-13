import React from 'react'

const Navbar = () => {
  return (
    <nav className='flex justify-between items-center px-8 py-4 bg-grey-900 text-red-900 bg-[#ffcdb2]' > <h1 className='text-xl font-bold'>My Portfolio</h1>
    <ul className='flex gap-6'><li onClick={()=>document.getElementById("home").scrollIntoView({behavior:'smooth'})} className='hover:text-blue-400 cursor-pointer'>Home</li>
    <li onClick={()=>document.getElementById("about").scrollIntoView({behavior:'smooth'})} className='hover:text-blue-400 cursor-pointer'>About</li>
    <li onClick={()=>document.getElementById("projects").scrollIntoView({behavior:'smooth'})} className='hover:text-blue-400 cursor-pointer'>Projects</li>
    <li onClick={()=>document.getElementById("contact").scrollIntoView({behavior:'smooth'})} className='hover:text-blue-400 cursor-pointer'>Contacts</li></ul></nav>
  )
}

export default Navbar