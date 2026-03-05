import React from 'react'
import { FaInstagram } from "react-icons/fa";
import { FaWhatsappSquare } from "react-icons/fa";
import { FaTelegramPlane } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
const footer = () => {
  return (
    <>
    <hr />
    <footer className='py-12'>
      <div className="max-w-screen-2xl container mx-auto px-4 md:px-20">
        <div className='flex flex-col items-center justify-center'>
          <div className='flex space-x-4 '>
            <a href="https://www.instagram.com/_kamal2085/" target="_blank"><FaInstagram size={24} /></a>
            <a href="https://wa.me/917007534825" target="_blank"><FaWhatsappSquare size={24} /></a>
            <a href="https://t.me/kamal2085" target="_blank"><FaTelegramPlane size={24} /></a>
            <a href="https://www.linkedin.com/in/kamal-singh-19b637250/" target="_blank"><FaLinkedin size={24} /></a>
          </div>
          <div className='mt-8 border-t border-gray-700 pt-8 flex flex-col items-center'>
            <p className='text-sm'>&copy; 2026 Portfolio. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
    </>
  )
}

export default footer