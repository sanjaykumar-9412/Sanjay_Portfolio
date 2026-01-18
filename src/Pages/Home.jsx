import React from 'react'
import Typewriter from 'typewriter-effect';
import Resume from '../assets/docs/resume.pdf';



// css: flex flex-wrap content-section min-h-svh overflow-scroll border-1 rounded-1 ml-5

const Home = () => {
  return (
    <>
    <div className=' text-white ml-2 mr-2'>
      <div className="home-content  h-50 bg-black m-5 p-5 flex flex-col justify-center items-start gap-3">
        <h2 className='text-xl font-lato '> Hi  i'm Sanjay Kumar </h2>
        <h1 className=' text-[#e0b50f] text-3xl font-lato'>
          <Typewriter
            options={{
              strings: ['A FullStack Developer !', 'A Mern Stack Developer !', 'A Web Developer !', 'A React Developer !', 'A Node js Developer !'],
              autoStart: true,
              loop: true,
            }}
          />
        </h1>
        <div className="home-buttons mt-3 flex gap-3">
          <button className='btn-hire bg-blue-500  hover:bg-white hover:text-blue-500 hover:transition hover:duration-400 text-white w-20 rounded-xl'> 
            <a href="https://api.whatsapp.com/send?phone=9983609412">Hire Me</a>
          </button>
          <a className='btn-cv bg-[#e7ad42] hover:bg-white hover:text-[#dabe4f] hover:transition hover:duration-400 w-30 rounded-xl pl-4.5' href={Resume} download='Resume_Sanjay_Kumar.pdf'> My Resume</a>
        </div>
      </div>
    </div>
    </>
  )
}

export default Home
