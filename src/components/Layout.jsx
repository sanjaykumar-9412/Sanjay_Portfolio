import React, {useState} from 'react'
import Home from '../Pages/Home'
import { AiOutlineDoubleLeft, AiOutlineDoubleRight } from 'react-icons/ai'
import Menus from '../Menus/Menus'
import About from '../Pages/About'
import TechStack from '../Pages/TechStack'
import Project from '../Pages/Project'
import Education from '../Pages/Education'
import Contact from '../Pages/Contact';

const Layout = () => {

    const [toggle, setToggle] = useState(false);
    const handleToggle = () => {
        setToggle(!toggle);
    }

  return (
    <div className="sidebar-section flex relative ">
      {/* Overlay for mobile */}
      {toggle && (
        <div className="fixed inset-0  bg-opacity-40 z-30 md:hidden" onClick={handleToggle}></div>
      )}
      {/* Sidebar */}
      <div
        className={`sidebar z-40 transition-colors duration-300
          ${toggle ? 'fixed top-0 left-0 bottom-0 w-40 h-screen bg-gray-700 md:static md:w-40' : 'fixed top-0 left-0 w-5 h-screen overflow-hidden md:static md:w-10'}
        `}
      >
        <div className='sidebar-toggle-icon flex items-end justify-end cursor-pointer'>
          <p onClick={handleToggle}>
            {toggle ? (
              <AiOutlineDoubleLeft className='mt-2 size-5 bg-[#f29f67] text-white' />
            ) : (
              <AiOutlineDoubleRight className='mt-2 size-5 bg-[#f29f67] text-white ' />
            )}
          </p>
        </div>
        <Menus toggle={toggle} />
      </div>
      {/* Content Section - scrollable */}
      <div className="content flex-1 h-screen overflow-y-auto">
        <Home />
        <hr className='mr-5 ml-5 text-gray-300' />
        <About />
        <Education />
        <TechStack />
        <Project />
        <Contact />
      </div>
    </div>
  )
}

export default Layout
