import React from 'react'
import C from "../../public/c++.webp"
import tailwind from "../../public/tailwind.webp"
import express from "../../public/express.png"
import js from "../../public/javascript.png"
import mongo from "../../public/mongodb.jpg"
import react from "../../public/reactjs.png"
import html from "../../public/html.png"
const experince = () => {
  const cardItems = [
    {
      id: 1,
      logo:C,
      name:"C++",
    },
    {
      id: 2,
      logo:tailwind,
      name:"Tailwind CSS",
    },
    {
      id: 3,
      logo:express,
      name:"Express.js",
    },
    {
      id: 4,
      logo:js,
      name:"JavaScript",
    },
    {
      id: 5,
      logo:mongo,
      name:"MongoDB",
    },
    {
      id: 6,
      logo:react,
      name:"React.js",
    },
    {
        id: 7,
        logo:html,
        name:"HTML&CSS",
    }
  ]
  return (
<div name="Experience" className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-16">
      <div>
        <h1 className="text-3xl font-bold mb-5">Experince</h1>
        <span>I've more than 2 years of experiance in below technologies.</span>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-7 my-3">
          {
            cardItems.map((item)=>(
              <div className='flex flex-col items-center justify-center border-2 rounded-full md:w-50 md:h-50 shadow-md p-1 cursor-pointer hover:scale-110 duration-300' key={item.id} >
                <img src={item.logo} alt={item.name} className='w-37.5 rounded-full'/>
                <div>{item.name}</div>
                <div/>
              </div>
            ))
          }
        </div>
      </div>
    </div>
  )
}

export default experince