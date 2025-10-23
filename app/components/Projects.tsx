"use client";

import Link from "next/link";
import Image from "next/image";
import React from "react";
import { motion } from "framer-motion";
import erp from "../../public/Images/erp.png";
import dash from "../../public/Images/dash.png";
import head from "../../public/Images/head.png";
import noImage from "../../public/Images/noiamge.jpg";

const Projects = () => {
 const ProjectsList = [
    {
      id: 1,
      title: "E-Commerce Web App",
      img: erp,
      description:
        "A modern e-commerce platform built using React, Material-UI, and Redux Toolkit with full cart and product filtering features.",
      techStack: [
        "React",
        "Material-UI",
        "Redux Toolkit",
        "Styled Components",
        "SweetAlert2",
      ],
      liveLink: "https://israshoplingcart.vercel.app/",
      githubLink: "https://github.com/princedalex1997/Isra_ShoplingCart",
      liveBtn: true,
    },
    {
      id: 2,
      title: "Inventory Management Dashboard",
      img: dash,
      description:
        "An advanced dashboard for tracking stock, customers, and reports. Includes Excel and PDF exports with responsive UI.",
      techStack: [
        "React",
        "Redux Toolkit",
        "PrimeReact",
        "Recharts",
        "jsPDF",
        "SweetAlert2",
      ],
      liveLink: "https://inventory-dashboard-two.vercel.app/",
      githubLink: "https://github.com/princedalex1997/Inventory_Dashboard",
      liveBtn: true,
    },
    {
      id: 3,
      title: "Headphones Website",
      img: head,
      description:
        "A visually engaging headphone showcase site built with React, Tailwind, and Framer Motion featuring smooth animations.",
      techStack: [
        "React",
        "Tailwind CSS",
        "Framer Motion",
        "Motion",
        "Mouse Follower",
      ],
      liveLink: "https://headphones-peach.vercel.app/",
      githubLink: "https://github.com/princedalex1997/headphones",
      liveBtn: true,
    },
    {
      id: 4,
      title: "School ERP System",
      img: null,
      description:
        "A comprehensive ERP for managing classes, exams, and reports using React, MUI, and Ant Design.",
      techStack: [
        "React",
        "Material-UI",
        "Ant Design",
        "MUI DataTables",
        "React Router DOM",
      ],
      githubLink: "https://github.com/princedalex1997/School_ERP",
      liveLink: "",
      liveBtn: false,
    },
    {
      id: 5,
      title: "Chat App (MERN Stack)",
      img: null,
      description:
        "A real-time chat app with JWT authentication and media support built using React Native and Node.js.",
      techStack: [
        "React Native",
        "Expo",
        "Node.js",
        "Express.js",
        "MongoDB",
        "JWT Auth",
      ],
      githubLink: "https://github.com/princedalex1997/Chat-App-MERN-",
      liveLink: "",
      liveBtn: false,
    },
  ];

  const cardVariants = [
    { initial: { opacity: 0, y: 50 }, whileInView: { opacity: 1, y: 0 } },
    {
      initial: { opacity: 0, scale: 0.8 },
      whileInView: { opacity: 1, scale: 1 },
    },
    { initial: { opacity: 0, x: -50 }, whileInView: { opacity: 1, x: 0 } },
    {
      initial: { opacity: 0, rotateY: 90 },
      whileInView: { opacity: 1, rotateY: 0 },
    },
  ];

  return (
    <section className="py-20 px-5 md:px-16 bg-white">
      <motion.h1
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0, transition: { duration: 0.5 } }}
        viewport={{ once: true }}
        className="text-4xl font-bold text-center mb-12 text-black"
      >
        My Projects
      </motion.h1>

       <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {ProjectsList.map((project, index) => {
          const animation = cardVariants[index % cardVariants.length];
          return (
            <motion.div
              key={project.id}
              initial={animation.initial}
              whileInView={animation.whileInView}
              transition={{
                duration: 0.7,
                delay: index * 0.1,
                ease: "easeOut",
              }}
              viewport={{ once: true, amount: 0.3 }}
              whileHover={{ scale: 1.03, rotate: 1 }}
              className="bg-gray-100 rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-transform duration-300 max-w-sm mx-auto"
            >
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <Image
                  src={project.img ? project.img : noImage}
                  alt="Project"
                  className="w-full h-40 object-cover"
                  width={400}
                  height={240}
                />
              </motion.div>

              <div className="p-4 flex flex-col gap-3">
                <h1 className="text-xl font-semibold bg-gradient-to-br from-blue-500 to-blue-700 bg-clip-text text-transparent">
                  {project.title}
                </h1>

                <p className="text-sm text-gray-700 leading-relaxed line-clamp-3">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-1">
                  {project.techStack.map((tech, idx) => (
                    <span
                      key={idx}
                      className="bg-blue-100 text-blue-800 text-xs px-2 py-0.5 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 mt-3">
                  <Link
                    href={project.liveLink}
                    target="_blank"
                    aria-disabled
                    className={`px-3 py-1.5 text-sm bg-green-500 text-white rounded hover:bg-green-600 transition ${
                      !project.liveBtn && "opacity-50 cursor-not-allowed"
                    }`}
                  >
                    Live
                  </Link>
                  <Link
                    href={project.githubLink}
                    target="_blank"
                    className="px-3 py-1.5 text-sm bg-gray-800 text-white rounded hover:bg-gray-900 transition"
                  >
                    GitHub
                  </Link>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};

export default Projects;
