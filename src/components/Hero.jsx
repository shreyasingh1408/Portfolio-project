import React from 'react'

const Hero = () => {
  return (
    <section id='home' className="h-[90vh] flex flex-col justify-center items-center text-center bg-[#ffb4a2] ">
      
      <h1 className="text-5xl font-bold mb-4 text-red-500">
        Hello, I am <span className="text-red-800">Shreya Singh</span>
      </h1>

      <p className="text-lg max-w-xl mb-6 text-red-500"> 
        I’m a web developer who crafts sleek, responsive websites with clean code and creative design. I turn ideas into digital experiences that are fast, functional, and fun to use. Always curious, always building.
      </p>
      <a href="https://drive.google.com/drive/u/0/folders/1nHjJkxDCz8_6EVHr3OBv7lN3potQF38m" download>
  <button className="bg-[#ffb3c6] text-red-900  hover:bg-[#ffe5ec] px-6 py-2 gap-3  rounded ml-4">
    Download CV
  </button><br></br>
</a>
<br></br>
      <div className="flex gap-4">
        <button onClick={()=>document.getElementById("projects").scrollIntoView({behavior:'smooth'})} className="bg-[#ffb3c6] text-red-900  hover:bg-[#ffe5ec] px-6 py-2 gap-3  rounded ml-4">
          View Projects
        </button>

        <button onClick={()=>document.getElementById("contact").scrollIntoView({behavior:'smooth'})} className="bg-[#ffb3c6] text-red-900  hover:bg-[#ffe5ec] px-6 py-2 gap-3  rounded ml-4">   
          Contact Me
        </button>
      </div>

    </section>
  );
}

export default Hero;