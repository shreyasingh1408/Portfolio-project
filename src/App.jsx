import React from 'react'
import Navbar from './Components/Navbar';
import Hero from './Components/Hero';
import About from './Components/About';
import Work from './Components/Work';
import Contactme from './Components/ContactMe';
import Footeerr from './Components/Footeerr';

const App = () => {
  return (
    <div><Navbar></Navbar><Hero></Hero>
    <About></About>
    <Work></Work>
    <Contactme></Contactme>
    <Footeerr></Footeerr>
    </div>
  )
}

export default App