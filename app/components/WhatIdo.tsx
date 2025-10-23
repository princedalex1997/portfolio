"use client";
import Lottie from "lottie-react";
import React from "react";
import { motion } from "framer-motion";
import ani from "../../public/lottie/fullstack.json";
import { BsLightningCharge } from "react-icons/bs";

const WhatIdo = () => {
  const skills = [
    " Building responsive Single-Page Apps (SPA) & Progressive Web Apps (PWA) using React.js",
    " Developing optimized static and dynamic websites using Next.js for better SEO and performance",
    " Implementing modern, pixel-perfect UI/UX with Tailwind CSS and Framer Motion animations",
    " Building RESTful APIs and backend services using Node.js, Express.js, and MongoDB",
    " Integrating APIs and handling authentication using JWT, OAuth, and custom middleware",
    " Writing clean, modular, and reusable code following best coding practices",
    " Deploying full-stack applications on cloud platforms like Vercel, Netlify, and AWS",
    " Proficient in Git, GitHub, and version control workflows for team collaboration",
    " Continuously learning new technologies to stay up-to-date with modern trends",
    " Strong focus on performance optimization, accessibility, and maintainability",
  ];

  return (
    <div className="h-fit lg:h-screen bg-white flex flex-col items-center justify-center px-4 font-nimbus">
      {/* ---- Section Title ---- */}
      <section className="text-center gap-3 mb-10">
        <motion.h4
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="font-nimbus text-7xl my-4 text-black "
        >
          About My Coding Skills
        </motion.h4>

        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="italic text-green-800 text-xl max-w-2xl mx-auto font-nimbus"
        >
          “I'm a passionate and detail-oriented developer who loves crafting
          clean, efficient, and scalable code. I specialize in building
          full-stack applications using modern technologies like{" "}
          <span className="font-semibold text-pink-500">React.js</span>,{" "}
          <span className="font-semibold text-pink-500">Next.js</span>,{" "}
          <span className="font-semibold text-pink-500">Node.js</span>, and{" "}
          <span className="font-semibold text-pink-500">MongoDB</span>.”
        </motion.h3>
      </section>

      {/* ---- Lottie + Skill Description ---- */}
      <section className="flex flex-col md:flex-row justify-center items-center gap-10">
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="flex justify-center w-full md:w-1/2"
        >
          <Lottie
            animationData={ani}
            loop={true}
            autoplay={true}
            className="w-[350px] md:w-[500px] drop-shadow-lg"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.3 }}
          className="text-center text-black space-y-3"
        >
          <h2 className="text-2xl font-bold text-pink-500 mb-4">
            My Technical Expertise
          </h2>

          <div className="text-gray-700 text-start leading-relaxed space-y-2">
            {skills.map((point, index) => (
              <div key={index} className="flex items-center gap-2">
                <BsLightningCharge className="text-yellow-400 shrink-0" />
                <p className="m-0">{point}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default WhatIdo;
