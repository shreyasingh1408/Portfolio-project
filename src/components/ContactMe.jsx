import React from 'react'
import {FaGithub, FaLinkedin} from "react-icons/fa"
import {SiLeetcode} from "react-icons/si"
import emailjs from '@emailjs/browser'
import { useRef } from 'react'

const Contactme = () => {
  
   const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs
      .sendForm(
        "service_1hi5z6s",
        "template_hqmzqog",
        form.current,
        "9HGLqhh3D6X_RaB6G"
      )
      .then((result) => {
        console.log(result.text)
        alert("Message Sent ✅");
      })
      .catch((error) => {
        console.log(error)
        alert("Error ❌");
      });
  };

  return (
    <section id='contact' className="py-16 px-8 bg-[#efd3d7] text-center text-red-900">
      
      <h2 className="text-3xl font-bold mb-6">Contact Me</h2>

      <p className="text-red-400 mb-6">
        Feel free to reach out for collaborations.
      </p>

      <div className="flex flex-col items-center gap-4">
        <form ref={form} onSubmit={sendEmail} className='flex flex-col items-center gap-4'>
        
        <input
          type="text"
          placeholder="Your Name"
          className="w-full max-w-md px-4 py-2 border rounded-lg"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="w-full max-w-md px-4 py-2 border rounded-lg"
        />

        <textarea
          placeholder="Your Message"
          className="w-full max-w-md px-4 py-2 border rounded-lg"
          rows="4"
        ></textarea>

        <button className="bg-[#ffb3c6] text-red-900 px-6 py-2 rounded-lg hover:bg-[#ffe5ec]">
          Send Message
        </button>
</form>
      </div>
      
      <div className="flex gap-9 text-2xl mt-6 ">

  <a href="https://github.com/shreyasingh1408" target="_blank">
    <FaGithub />
  </a>

  <a href="https://www.linkedin.com/in/shreya-singh-9b7216377?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank">
    <FaLinkedin />
  </a>

  <a href="https://leetcode.com/u/7007668166/" target="_blank">
    <SiLeetcode />
  </a>

</div>

    </section>
  );
}

export default Contactme;