import React from 'react'
import { useState } from 'react'
// import contact from '../assets/contact.png'
// import contact from '../assets/contact.jpg'

const Contact = () => {

  const [formData, setformData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const handleChange = (e) => {
    setformData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

    const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await fetch("https://portfolio-backend-wvn6.onrender.com/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const data = await res.json();
    alert(data.message);
  };
  return (
    <>
      <form onSubmit={handleSubmit} className='grid grid-cols-1 md:grid-cols-1 lg:grid-cols-3 relative border-2 border-gray-200 mt-4 shadow-gray-200 shadow-2xl rounded-2xl pb-5 w-[93%] md:w-[97.5%] lg:w-[96%] mb-10 ml-4 mr-5 md:ml-4 md:mr-8 lg:ml-10 lg:mr-0'>
        <div className=' m-5 flex flex-col items-center justify-center hidden md:block lg:block  '>
          <img src="https://img.freepik.com/free-photo/hot-line-contact-us-call-center-search-interface_53876-124009.jpg?semt=ais_incoming&w=740&q=80" alt=" Loading" className='size-50 w-[95%] md:w-[100%] lg:size-100 lg:w-[95%]   ' />
        </div>
        <div className="col-span-2 m-2 p-5 flex flex-col items-center justify-center bg-amber-200 rounded-2xl shadow-gray-200 shadow-2xl w-[95%] md:w-[97%] lg:w-[97%] ">
          <div className=' flex flex-col justify-center items-start gap-5 pl-2  md:pl-2 md:pr-2 lg:pl-2 lg:pr-2  mb-5 w-[90%] '>
            <input type="text" name='name' onChange={handleChange} placeholder='Enter your name' className='border-1 rounded-lg w-[100%] md:w-[90%] lg:w-[90%] h-10 p-2 ' />
          </div>
          <div className=' flex flex-col justify-center items-start gap-5 pl-2  md:pl-2 md:pr-2 lg:pl-2 lg:pr-2  mb-5 w-[90%]'>
            <input type="email" name='email' onChange={handleChange} placeholder='Enter your email' className='border-1 rounded-lg w-[100%] md:w-[90%] lg:w-[90%] h-10 p-2 ' />
          </div>
          <div className=' flex flex-col justify-center items-start gap-5 pl-2  md:pl-2 md:pr-2 lg:pl-2 lg:pr-2  mb-5 w-[90%]'>
            {/* <textarea type="text" name='name' placeholder='Enter your name' className='border-1 rounded-lg ' /> */}
            <textarea name="message" onChange={handleChange} rows="5" placeholder='Enter your message' className='border-1 rounded-lg w-[100%]  md:w-[90%] lg:w-[90%] p-2 '></textarea>
          </div>
          <div className=' flex flex-col justify-center items-center gap-5 pl-2 pr-7 md:pl-2 md:pr-2 lg:pl-2 lg:pr-2  mb-5 w-[80%]'>
            {/* <textarea type="text" name='name' placeholder='Enter your name' className='border-1 rounded-lg ' /> */}
            <button type='submit' className='border-1 rounded-lg p-2 cursor-pointer '> SEND MESSAGE</button>
          </div>
        </div>

      </form>


    </>
  )
}

export default Contact
