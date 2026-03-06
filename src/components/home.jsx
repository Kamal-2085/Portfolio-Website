import React from "react";
import { FaInstagram } from "react-icons/fa";
import { FaWhatsappSquare } from "react-icons/fa";
import { FaTelegramPlane } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { SiMongodb } from "react-icons/si";
import { SiCplusplus } from "react-icons/si";
import { SiExpress } from "react-icons/si";
import { RiReactjsLine } from "react-icons/ri";
import { RiNextjsLine } from "react-icons/ri";
import { ReactTyped } from "react-typed";
const pic = "/image.png";
const home = () => {
  return (
    <>
      <div
        name="Home"
        className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-20"
      >
        <div className="flex flex-col md:flex-row">
          <div className="md:w-1/2 md:mt-24 mt-12 space-y-2 order-2 md:order-1">
            <span className="text-xl">Welcome To My Portfolio Website</span>
            <div className="flex space-x-1 text-2xl md:text-4xl">
              <h1>Hello, I'm </h1>
              <ReactTyped
                className="text-red-700 font-bold"
                strings={["Developer", "Programmer", "Coder"]}
                typeSpeed={40}
                backSpeed={50}
                loop={true}
              />
            </div>
            <br />
            <p className="text-sm md:text-md text-jutify">
              I am a third-year Integrated M.Tech student in Mathematics and
              Computing at IIT(ISM), Dhanbad. I have a strong foundation in both
              frontend and backend development, with hands-on experience
              building full-stack web applications. Alongside development, I
              actively practice Data Structures and Algorithms and have solved
              over 450 problems across various platforms. I enjoy writing clean,
              efficient, and scalable code with attention to detail. My academic
              background helps me approach problems analytically and logically.
              I am continuously learning new technologies and improving my
              problem-solving skills.
            </p>
            <br />
            <div className="flex justify-between flex-col md:flex-row space-y-6 items-center">
              <div className="space-y-2">
                <h1 className="font-bold ">Available On</h1>
                <ul className="flex space-x-5 ">
                  <li>
                    <a
                      href="https://www.instagram.com/_kamal2085/"
                      target="_blank"
                    >
                      <FaInstagram className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://api.whatsapp.com/send/?phone=%2B917004352857&text&type=phone_number&app_absent=0"
                      target="_blank"
                    >
                      <FaWhatsappSquare className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                  <li>
                    <a href="https://t.me/kamalkumar0" target="_blank">
                      <FaTelegramPlane className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://www.linkedin.com/in/kamal-kumar-seeklearner-66026931a/"
                      target="_blank"
                    >
                      <FaLinkedin className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                </ul>
              </div>
              <div className="space-y-2">
                <h1 className="font-bold ">Currently Working On</h1>
                <ul className="flex space-x-5 ">
                  <li>
                    <SiMongodb className="text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-2" />
                  </li>
                  <li>
                    <SiExpress className="text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-2" />
                  </li>
                  <li>
                    <RiReactjsLine className="text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-2" />
                  </li>
                  <li>
                    <RiNextjsLine className="text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-2" />
                  </li>
                  <li>
                    <SiCplusplus className="text-xl md:text-3xl hover:scale-110 duration-200 rounded-full border-2" />
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="md:w-1/2 md:ml-48 md:mt-20 order-1 mt-8">
            <a
              href="https://www.geeksforgeeks.org/profile/rokcy1i79l2"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img
                src={pic}
                alt="Profile"
                className="rounded-full md:w-112.5 md:h-112.5 "
              />
            </a>
          </div>
        </div>
      </div>
      <hr />
    </>
  );
};
export default home;
