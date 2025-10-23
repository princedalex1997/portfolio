"use client";
import Link from "next/link";
import React from "react";
import { GiGraduateCap } from "react-icons/gi";
import { motion } from "framer-motion";

const Education = () => {
  return (
    <section
      className="relative overflow-hidden flex flex-col md:flex-row items-center justify-around gap-10 px-8 md:px-16 py-20 bg-gradient-to-br from-blue-400 to-blue-600 animate-section-float"
      style={{ clipPath: "polygon(0 0, 100% 0, 100% 80%, 0 100%)" }}
    >
      <div className="absolute bottom-0 left-10 w-16 h-16 bg-white rounded-full blur-2xl animate-float"></div>
      <div className="absolute bottom-0 left-1/3 w-24 h-24 bg-white rounded-full blur-3xl animate-float-slow"></div>
      <div className="absolute bottom-0 right-1/4 w-32 h-32 bg-white rounded-full blur-3xl animate-float-slower"></div>
      <div className="absolute bottom-0 left-1/2 w-12 h-12 bg-white rounded-full blur-xl animate-float"></div>
      <div className="absolute bottom-0 right-10 w-20 h-20 bg-white rounded-full blur-lg animate-float-slow"></div>

      {/* Education Section */}
       <motion.div 
       initial={{
          opacity: 0,
          // if odd index card,slide from right instead of left
          x: 50,
        }}
        whileInView={{
          opacity: 1,
          x: 0, // Slide in to its original position
          transition: {
            duration: 2, // Animation duration
          },
        }}
        viewport={{ once: true }}
      className=" group p-5 w-full md:w-1/2 rounded-lg text-black font-geo   ">
        <header className="flex flex-row items-center gap-6 p-5">
          <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-md">
            <GiGraduateCap className="text-[50px] text-blue-600" />
          </div>
          <h1 className="text-white text-4xl font-rock font-bold">
            Experience (3 yrs)
          </h1>
        </header>

        <section
          className="flex flex-col bg-white p-5 rounded-xl shadow-inner backdrop-blur-md gap-3
                    transition-all duration-500 ease-in-out
                    group-hover:shadow-[0px_10px_1px_rgba(221,221,221,1),_0_10px_20px_rgba(204,204,204,1)] 
                    group-hover:-translate-y-1"
        >
          <Link
            href="https://www.flexiapps.co.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 text-2xl font-lora font-bold hover:underline"
          >
            Flexiapps Solutions Pvt. Ltd.
          </Link>
          <h4 className="text-gray-700 text-lg">FrontEnd Developer</h4>
          <div>
            <p className="bg-blue-300 px-3 py-1 rounded-lg text-white font-semibold w-fit">
              October 2022 - Present
            </p>
          </div>
        </section>
      </motion.div>
      <motion.div
        
        initial={{
          opacity: 0,
          // if odd index card,slide from right instead of left
          x: -50,
        }}
        whileInView={{
          opacity: 1,
          x: 0, // Slide in to its original position
          transition: {
            duration: 1, // Animation duration
          },
        }}
        viewport={{ once: true }}
        className="group p-5 w-full md:w-1/2 rounded-lg text-black font-geo "
      >
        <header className="flex flex-row items-center gap-6 p-5">
          <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-md">
            <GiGraduateCap className="text-[50px] text-blue-600" />
          </div>
          <h1 className="text-white text-4xl font-rock font-bold">Education</h1>
        </header>

        <section
          className="flex flex-col bg-white p-5 rounded-xl shadow-inner backdrop-blur-md gap-3
                    transition-all duration-500 ease-in-out
                    group-hover:shadow-[0px_10px_1px_rgba(221,221,221,1),_0_10px_20px_rgba(204,204,204,1)] 
                    group-hover:-translate-y-1"
        >
          <h2 className="text-blue-600 text-2xl font-lora font-bold">
            Anna University, Chennai
          </h2>
          <h4 className="text-gray-700 text-lg">
            Diploma in Computer Engineering
          </h4>
          <div>
            <p className="bg-blue-300 px-3 py-1 rounded-lg text-white font-semibold w-fit">
              September 2019 - April 2021
            </p>
          </div>
        </section>
      </motion.div>

      {/* Experience Section */}
     
    </section>
  );
};

export default Education;
