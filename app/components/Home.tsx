"use client";
import { FaGithub, FaLinkedin, FaInstagram, FaAngleDown } from "react-icons/fa";
import { AnimatePresence, motion, useInView } from "framer-motion";
import * as React from "react";
import { MdEmail } from "react-icons/md";
import Lottie from "lottie-react";
import developerAnimation from "../../public/lottie/coding.json"; // your JSON file
import Link from "next/link";
import Image from "next/image";
import mail from "../../public/Images/mail.png";
import git from "../../public/Images/git.png";
import inst from "../../public/Images/inst.png";
import lik from "../../public/Images/lik.png";
import { Fade } from "react-awesome-reveal";

export default function Home() {
  const fileUrl = "/pdf/Prince_D_Alex_CV.pdf";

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

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = fileUrl;
    link.download = "Prince_DAlex_CV.pdf"; // custom filename
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      className="relative overflow-hidden overflow-x-hidden h-screen flex flex-col md:flex-row items-center justify-between bg-gradient-to-br from-blue-400 to-blue-600 px-8 md:px-16 py-20 animate-section-float"
      style={{ clipPath: "polygon(0 0, 100% 0, 100% 90%, 0 100%)" }}
    >
      {/* Floating Bubbles */}
      {/* Floating Bubbles */}
      <div className="absolute bottom-0 left-10 w-16 h-16 bg-white rounded-full blur-2xl animate-float"></div>
      <div className="absolute bottom-0 left-1/3 w-24 h-24 bg-white rounded-full blur-3xl animate-float-slow"></div>
      <div className="absolute bottom-0 right-1/4 w-32 h-32 bg-white rounded-full blur-3xl animate-float-slower"></div>
      <div className="absolute bottom-0 left-1/2 w-12 h-12 bg-white rounded-full blur-xl animate-float"></div>
      <div className="absolute bottom-0 right-10 w-20 h-20 bg-white rounded-full blur-lg animate-float-slow"></div>

      {/* Left Content */}
      <motion.div className="relative text-white max-w-xl z-10 space-y-6 font-normal font-nimbus">
        <motion.h1 className="text-3xl md:text-5xl font-bold">
          <GradualSpacing text=" Hi all, I'm  Prince" />
          <span className="text-white"></span>
        </motion.h1>
        <AnimatePresence mode="wait">
          <motion.h1
            initial={{ opacity: 0, y: -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 2 }}
            className="text-2xl ml-4"
          >
            FrontEnd Developer{" "}
          </motion.h1>
        </AnimatePresence>
        {/* <Fade delay={1e3} cascade damping={1e-1}> */}
        <motion.p
          key="paragraph"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          whileHover={{ y: -5, scale: 1.02 }}
          className="text-lg p-4 rounded-lg font-nimbus tracking-wide  shadow-sm hover:shadow-lg transition-all duration-500 ease-in-out"
        >
          I'm a passionate MERN Stack web developer with experience building
          full-stack applications using{" "}
          <span className="font-semibold">
            MongoDB, Express, React.js/Next.js
          </span>
          , and <span className="font-semibold">Node.js</span>. I am a dedicated
          and proactive developer, eager to embrace new challenges, continuously
          learn cutting-edge technologies, and contribute effectively within
          collaborative team environments.
        </motion.p>

        {/* </Fade> */}

        {/* Social Icons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 3, ease: "easeOut" }}
          whileHover={{ y: -5, scale: 1.02 }}
          className="flex lg:space-x-2   mt-4"
        >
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
        </motion.div>
        {/* Resume Button */}
        <motion.div
         initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          whileHover={{ y: -5, scale: 1.02 }}
         className="mt-1 flex justify-center md:justify-start ">
          <button
            onClick={handleDownload}
            className="group relative flex items-center justify-center gap-4 hover:-translate-y-2 hover:font-bold cursor-pointer h-[50px] w-50 overflow-hidden border border-pink-400 rounded-lg bg-white text-black shadow-2xl transition-all before:absolute before:left-0 before:top-0 before:h-full before:w-0 before:duration-500 after:absolute after:right-0 after:top-0 after:h-full after:w-0 after:duration-500 hover:text-white hover:shadow-pink-400 hover:before:w-2/4 hover:before:bg-pink-400 hover:after:w-2/4 hover:after:bg-pink-400"
          >
            <p className="uppercase relative z-10">Download CV</p>
            <span className="opacity-0 group-hover:opacity-100 relative z-10 ">
              <FaAngleDown />
            </span>
          </button>
        </motion.div>
      </motion.div>

      {/* Right Lottie Animation */}
      <motion.div
        initial={{
          opacity: 0,
          x: 100,
        }}
        animate={{ opacity: 1, x: 0 }}
        transition={{
          duration: 1.2,
          ease: [0.4, 0, 0.2, 1], // smooth “material” curve
        }}
        className="hidden md:flex relative mt-10 md:mt-0 lg:flex justify-center z-10 w-full md:w-1/2"
      >
        <Lottie
          animationData={developerAnimation}
          loop={true}
          autoplay={true}
          className="w-[400px] md:w-[500px] drop-shadow-lg"
        />
      </motion.div>
    </section>
  );
}

export function GradualSpacing({ text = "Gradual Spacing" }: { text: string }) {
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true });
  return (
    <div className=" flex lg:space-x-1 justify-center">
      <AnimatePresence>
        {text.split("").map((char, i) => (
          <motion.p
            ref={ref}
            key={i}
            initial={{ opacity: 0, x: -18 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            exit="hidden"
            transition={{ duration: 0.2, delay: i * 0.1 }}
            className=" "
          >
            {char === " " ? <span>&nbsp;</span> : char}
          </motion.p>
        ))}
      </AnimatePresence>
    </div>
  );
}

// const AnimatedHighlight = () => {
//   const staticText = "I am a";
//   const roles = ["Developer", "UI/UX Designer", "MERN STACK"];
//   const [currentRole, setCurrentRole] = React.useState(0);
//   const [animate, setAnimate] = React.useState(false);

//   React.useEffect(() => {
//     const interval = setInterval(() => {
//       setAnimate(true); // start animation
//       setTimeout(() => {
//         setCurrentRole((prev) => (prev + 1) % roles.length);
//         setAnimate(false); // reset
//       }, 500); // duration matches animation
//     }, 3000);

//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <h1 className="relative text-4xl md:text-6xl font-bold text-gray-900 flex items-center">
//       {staticText}{" "}
//       <span className="relative inline-block overflow-hidden ml-2 h-12">
//         <span
//           className={`block transition-transform duration-500 ${
//             animate ? "-translate-y-full" : "translate-y-0"
//           }`}
//         >
//           {roles[currentRole]}
//         </span>
//       </span>
//     </h1>
//   );
// };
