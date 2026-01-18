import React from 'react'
import { techstackList } from './../utils/techstackList';

const TechStack = () => {
  return (
    <>
      <div className='flex flex-col justify-center items-center gap-5 mt-10 mb-10 ml- mr-0  md:ml-2 md:mr-0 lg:ml-2 lg:mr-0'>

        <h1 className='text-2xl md:text-3xl lg:text-3xl font-bold  text-[#138781] uppercase'>Technologies Stack</h1>

        <hr className="w-60 border-t border-gray-300 " />

        <p className='text-lg text-center'> including programming Languages, frameworks, databses, front-end, back-end tools and APIs
        </p>
      </div>
      <div className='techstack grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mr-5 ml-4 md:mr-4 md:ml-4 lg:mr-8 lg:ml-8 shadow-gray-200 border-2 border-gray-200 shadow-2xl p-5 rounded-2xl mb-5 justify-center items-center text-center'>
        {techstackList.map((tech) => (
          <div key={tech.id} className='flex flex-col justify-center items-center gap-3 mt-5 mb-5'>
            <tech.icon className='size-10 text-[#138781] shadow-gray-500 shadow-2xl ' />
            <h2 className='text-xl font-semibold '>{tech.name}</h2>
          </div>
        ))}

      </div>


    </>
  )
}

export default TechStack;
