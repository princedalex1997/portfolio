"use client";

import React from "react";
import Link from "next/link";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import mail from "../../public/Images/mail.png";
import git from "../../public/Images/git.png";
import inst from "../../public/Images/inst.png";
import lik from "../../public/Images/lik.png";
import Image from "next/image";

const Footer: React.FC = () => {
  let Links = [
    {
      id: 1,
      link: "mailto:princedalex.dev@gmail.com",
      img: mail,
      label: "Mail",
    },
    {
      id: 2,
      link: "https://www.linkedin.com/in/prince-d-alex",
      img: lik,
      label: "Linkedin",
    },
    {
      id: 3,
      link: "https://github.com/princedalex1997",
      label: "GitHub",
      img: git,
    },
    {
      id: 4,
      link: "https://www.instagram.com/prince_david_alexander?igsh=MW03Yjd2OXVsMXZvZA==",
      img: inst,
      label: "Instagram",
    },
  ];

  return (
    <footer className="bg-gray-900 text-white py-10 px-5 md:px-16">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        {/* Brand/Name */}
        <div className="text-center md:text-left">
          <h1 className="text-2xl font-bold">Prince D Alex</h1>
          <p className="text-gray-400">FrontEnd Developer</p>
        </div>

        {/* Quick Links */}
        <div className="flex flex-row  md:flex-row gap-4 text-center md:text-left">
          {Links.map((item, index) => (
            <div key={index} className="flex flex-col items-center group">
              <Link
                href={item.link}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3  "
              >
                <Image
                  src={item.img}
                  alt={item.label}
                  className="w-14 h-14 p-1 hover:rounded-full transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] 
                     hover:bg-white hover:-translate-y-2 hover:scale-105"
                />
              </Link>

              {/* Label appears only on hover */}
              <p className="-mt-2 text-sm text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                {item.label}
              </p>
            </div>
          ))}
        </div>

        {/* Social Icons */}
        <div className="hidden   gap-5">
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-gray-300 transition text-2xl"
          >
            <FaGithub />
          </a>
          <a
            href="https://www.linkedin.com/in/yourlinkedin/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-blue-500 transition text-2xl"
          >
            <FaLinkedin />
          </a>
          <a
            href="mailto:youremail@example.com"
            className="hover:text-red-500 transition text-2xl"
          >
            <FaEnvelope />
          </a>
        </div>
      </div>

      {/* Copyright */}
      <div className="mt-10 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} Prince D Alex. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
