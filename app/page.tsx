"use client";
import React, { useEffect, useState } from "react";
import Home from "./components/Home";
import Header from "./components/Header";
import WhatIdo from "./components/WhatIdo";
import Proficiency from "./components/Proficiency";
import Education from "./components/Education";
import Projects from "./components/Projects";
import Footer from "./components/Footer";
import ContactMe from "./components/ContactMe";
import Lottie from "lottie-react";
import call from "../public/lottie/call.json";
import whatsapp from "../public/lottie/whatsapp.json";
import Image from "next/image";
import Link from "next/link";

const page = () => {
  const [isShaking, setIsShaking] = useState(false);
  const phone = "7034628878";
  const message = "Hello! I'm interested in your service.";

  useEffect(() => {
    const interval = setInterval(() => {
      setIsShaking(true);
      setTimeout(() => setIsShaking(false), 800);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white pb-3 overflow-x-hidden">
      {/* <Header /> */}
      <section className="fixed bottom-6 right-6 z-[1000]">
        <div className="flex gap-1 flex-col items-center justify-center">
          <Link href={`tel:${phone}`}>
            <Lottie
              animationData={call}
              loop
              className=" w-24 h-20 mr-5 transition-transform duration-50 "
            />
          </Link>
          <Link
            href={`https://wa.me/${phone}?text=${encodeURIComponent(message)}`}
            className="rounded-full"
          >
            <Lottie
              animationData={whatsapp}
              loop
              className=" w-14 h-10 mr-5 transition-transform duration-500 rounded-full"
            />
          </Link>
        </div>
      </section>
      <Home />
      <WhatIdo />
      <Proficiency />
      <Education />
      <Projects />
      <ContactMe />
      <Footer />
    </div>
  );
};

export default page;
