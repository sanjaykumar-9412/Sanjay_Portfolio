import React from 'react'
import HMS from '../assets/HMS.png'

const Project = () => {
    return (
        <>
            <div className='flex flex-col justify-center items-center gap-5 mt-10 mb-10 ml- mr- md:ml-2 md:mr-2 lg:ml-10 lg:mr-7'>
                <h1 className='text-3xl font-bold  text-[#138781] uppercase'>
                    Top Projects
                </h1>

                <hr className="w-60 border-t border-gray-300 " />

                <p className='text-lg text-center'>
                    here are my top projects with github link that showcase my skills and expertise in web development.
                </p>

                {/* card design */}
                <div className='projects grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mr-2 ml-2 md:mr-2 md:ml-2 lg:mr-0 lg:ml-0 shadow-gray-200 border-2 border-gray-200 shadow-2xl p-5 rounded-2xl mb-5 justify-center items-center text-center'>

                    <div className='project-card bg-white shadow-lg rounded-lg overflow-hidden border-1 border-gray-200 hover:scale-101 hover:transition hover:duration-300'>
                        <img src={HMS} alt="Project" className='w-full h-48  object-cover' />
                        <div className='p-4'>
                            <h2 className='text-xl font-semibold mb-2'>Appointment booking portel</h2>
                            <p className='text-gray-600 mb-4'>Appointment booking portel using MERN stack (Mongodb, Expressjs, Reactjs, Nodejs), authentication using JWT Token and image store using cloudinary</p>
                            <a href="https://github.com/sanjaykumar-9412/ABP-Portal" target='blank' className='text-[#138781] font-semibold hover:underline'>View on GitHub</a>
                        </div>
                    </div>
                </div>
            </div>


        

        </>
    )
}

export default Project
