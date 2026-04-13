import React from 'react'

const About = () => {
  return (
    <section id='about' className='py-16 px-8 bg-[#e5989b] text-center text-red-900'>
        <h2 className='text-3xl font-bold mb-6'>About Me</h2>
        <p className='max-w-2xl mx-auto text-red-600'>
           I am a web developer passionate about creating modern, user‑friendly web experiences. My focus is on writing clean, efficient code and designing interfaces that feel intuitive and engaging. 
            Whether it’s building responsive layouts, optimizing performance, 
            or experimenting with new technologies, I love solving problems and bringing ideas to life on the web.</p>
            <div className="mt-10">
        <h3 className="text-2xl font-semibold mb-4">Skills</h3>

        <div className="flex flex-wrap justify-center gap-4">
          <span className="bg-[#ffb3c6] text-red-900  hover:bg-[#ffe5ec] px-4 py-2 rounded-lg float ">HTML</span>
          <span className="bg-[#ffb3c6] text-red-900  hover:bg-[#ffe5ec] px-4 py-2 rounded-lg ">CSS</span>
          <span className="bg-[#ffb3c6] text-red-900  hover:bg-[#ffe5ec] px-4 py-2 rounded-lg ">JavaScript</span>
          <span className="bg-[#ffb3c6] text-red-900  hover:bg-[#ffe5ec] px-4 py-2 rounded-lg ">React</span>
          <span className="bg-[#ffb3c6] text-red-900  hover:bg-[#ffe5ec] px-4 py-2 rounded-lg ">Tailwind CSS</span>
          <span className="bg-[#ffb3c6] text-red-900  hover:bg-[#ffe5ec] px-4 py-2 rounded-lg ">Express.js</span>
          <span className="bg-[#ffb3c6] text-red-900  hover:bg-[#ffe5ec] px-4 py-2 rounded-lg ">Node.js</span>
          <span className="bg-[#ffb3c6] text-red-900  hover:bg-[#ffe5ec] px-4 py-2 rounded-lg ">Redux</span>
          <span className="bg-[#ffb3c6] text-red-900  hover:bg-[#ffe5ec] px-4 py-2 rounded-lg ">Version Control</span>
        </div>
      </div>

    </section>
  )
}

export default About