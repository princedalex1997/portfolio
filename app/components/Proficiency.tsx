"use client";

import React from "react";
import { motion } from "framer-motion";
import Lottie from "lottie-react";
import ani from "../../public/lottie/build.json";
import { Col } from "reactstrap";

const Proficiency = () => {
  const SkillBars = [
    { Stack: "React / Next.js", progressPercentage: 90 },
    { Stack: "JavaScript (ES6+)", progressPercentage: 95 },
    { Stack: "TypeScript", progressPercentage: 80 },
    { Stack: "HTML / CSS / Tailwind CSS", progressPercentage: 92 },
    { Stack: "UI / UX Design", progressPercentage: 88 },
    { Stack: "Node.js / Express.js", progressPercentage: 85 },
    { Stack: "Git / GitHub / Version Control", progressPercentage: 90 },
    {
      Stack: "API Integration & Authentication (JWT, OAuth)",
      progressPercentage: 87,
    },
  ];

  const colors = [
    "bg-blue-500",
    "bg-green-500",
    "bg-purple-500",
    "bg-pink-500",
    "bg-orange-500",
    "bg-teal-500",
    "bg-yellow-500",
    "bg-red-500",
  ];

  return (
    <div className="text-black flex flex-col mt-40 h-fit text-start mb-10">
      <section className="flex flex-col md:flex-row items-center justify-center gap-10">
        {/* Skill Bars */}
        <div className="w-full md:w-1/3 px-5">
          <motion.h1
            initial={{ opacity: 0, x: -50 }}
            whileInView={{
              opacity: 1,
              x: 0, // Slide in to its original position
              transition: {
                duration: 0.5, // Animation duration
              },
            }}
            viewport={{ once: true }}
            className="text-3xl font-bold mb-6"
          >
            Proficiency
          </motion.h1>

          <Col lg="6" className="w-full">
            {SkillBars.map((skill, index) => {
              const colorClass = colors[index % colors.length];
              return (
                <motion.div
                  key={skill.Stack}
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{
                    duration: 1.5,
                    delay: index / 10,
                  }}
                  viewport={{ once: true }}
                  className="mb-5"
                >
                  <div className="flex justify-between mb-1">
                    <span className="font-medium">{skill.Stack}</span>
                    <span className="text-gray-600">
                      {skill.progressPercentage}%
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-3 dark:bg-gray-700 overflow-hidden">
                    <div
                      className={`h-3 ${colorClass} rounded-full transition-all duration-700 ease-in-out`}
                      style={{ width: `${skill.progressPercentage}%` }}
                    ></div>
                  </div>
                </motion.div>
              );
            })}
          </Col>
        </div>

        {/* Lottie Animation — plays only when visible */}
        <motion.div
          className="relative flex justify-center items-center z-10 w-full md:w-1/2"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          viewport={{ once: true, amount: 0.4 }}
        >
          <Lottie
            animationData={ani}
            loop
            autoplay
            className="w-[400px] md:w-[500px] h-[400px] md:h-[500px] object-contain drop-shadow-lg"
          />
        </motion.div>
      </section>
    </div>
  );
};

export default Proficiency;
