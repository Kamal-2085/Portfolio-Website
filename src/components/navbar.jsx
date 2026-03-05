import React from 'react';
import pic from '../../public/Profile.avif'
import { CiMenuBurger } from "react-icons/ci";
import { IoMdClose } from "react-icons/io";
import { useState } from 'react';
import { Link } from 'react-scroll';
function navbar() {
    const [Menu, setMenu] = useState(false);
    const navItems = [
        {
            id: 1,
            name: 'Home'
        },
        {
            id: 2,
            name: 'About'
        },
        {
            id: 3,
            name: 'Portfolio'
        },
        {
            id: 4,
            name: 'Experience'
        },
        {
            id: 5,
            name: 'Contacts'
        }
    ]
    return (
        <>
            <div className='max-w-screen-2xl container mx-auto px-4 md:px-20 shadow-md h-16 fixed top-0 left-0 right-0 bg-white z-50'>
                <div className='flex justify-between items-center h-16'>
                    <div className='flex space-x-2'>
                        <img src={pic} className='h-12 w-12 rounded-full' alt='' />
                        <h1 className='font-semibold text-xl cursor-pointer'>Kama<span className='text-green-500 text-2xl'>l</span>
                            <p className='text-sm'>Web Developer</p>
                        </h1>
                    </div>
                    <div>
                        <ul className='hidden md:flex space-x-8'>
                            {navItems.map((item) => (//yhnaa agar curly braces lgayenge to return krna pdega agr na lgaye yaa curve braces lagaye to automatic return ho jyga
                                <li key={item.id} className="hover:scale-105 duration-200 cursor-pointer">
                                    <Link to={item.name} smooth={true}
                                    duration={500}
                                    offset={-70}
                                    activeClass='active'>{item.name}</Link>
                                    </li>
                            ))
                            }
                        </ul>
                        <div onClick={() => setMenu(!Menu)} className='md:hidden'>
                            {
                                Menu ? <IoMdClose size={24} /> : <CiMenuBurger size={24} />
                            }
                        </div>
                    </div>
                </div>
                {
                    Menu && <div>
                        <ul className=' md:hidden flex space-y-3 flex-col h-screen items-center justify-center text-xl  bg-white z-50'>
                            {navItems.map((item) => (
                                <li key={item.id} className="hover:scale-105 duration-200 cursor-pointer">
                                    <Link onClick={() => setMenu(!Menu)} to={item.name} smooth={true}
                                    duration={500}
                                    offset={-70}
                                    activeClass='active'>{item.name}</Link>
                                </li>
                            ))
                            }
                        </ul>
                    </div>
                }
            </div>
        </>
    )
}

export default navbar;