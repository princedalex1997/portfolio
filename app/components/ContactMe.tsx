"use client";

import React, { useState } from "react";
import { motion ,easeOut} from "framer-motion";

const ContactMe = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

const handleChange = (
  e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
) => {
  const { name, value } = e.target;
  setFormData({ ...formData, [name]: value });
};


  const handleSubmit = (e: any) => {
    e.preventDefault();
    console.log(formData);
    alert("Message sent successfully!");
    setFormData({ name: "", email: "", message: "" });
  };

const formVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: easeOut },
  },
};

  return (
  <section
  className="relative py-20 px-5 md:px-16 text-black overflow-hidden section-clip"
  style={{
    background: "linear-gradient(135deg, #93c5fd, #60a5fa, #3b82f6)",
  }}
>
      {/* Floating animated shapes */}
      <motion.div
        className="absolute top-10 left-10 w-20 h-20 bg-white/20 rounded-full blur-xl"
        animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-10 right-10 w-24 h-24 bg-blue-200/30 rounded-full blur-2xl"
        animate={{ x: [0, -40, 0], y: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.h1
        className="text-4xl font-bold text-center mb-12 text-white drop-shadow-lg"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        Contact Me
      </motion.h1>

      <motion.div
        className="max-w-xl mx-auto bg-white/90 backdrop-blur-md p-8 rounded-xl shadow-xl"
        variants={formVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
      >
        <form onSubmit={handleSubmit} className="flex flex-col gap-6">
          {/* Name Field */}
          <motion.div
            className="relative"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="peer w-full border-b-2 border-gray-300 focus:border-blue-500 outline-none py-2 placeholder-transparent bg-transparent"
              placeholder="Your Name"
            />
            <label
              htmlFor="name"
              className="absolute left-0 -top-3.5 text-gray-500 text-sm transition-all 
              peer-placeholder-shown:top-2 peer-placeholder-shown:text-gray-400 
              peer-placeholder-shown:text-base peer-focus:-top-3.5 peer-focus:text-gray-700 
              peer-focus:text-sm"
            >
              Name
            </label>
          </motion.div>

          {/* Email Field */}
          <motion.div
            className="relative"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="peer w-full border-b-2 border-gray-300 focus:border-blue-500 outline-none py-2 placeholder-transparent bg-transparent"
              placeholder="Your Email"
            />
            <label
              htmlFor="email"
              className="absolute left-0 -top-3.5 text-gray-500 text-sm transition-all 
              peer-placeholder-shown:top-2 peer-placeholder-shown:text-gray-400 
              peer-placeholder-shown:text-base peer-focus:-top-3.5 peer-focus:text-gray-700 
              peer-focus:text-sm"
            >
              Email
            </label>
          </motion.div>

          {/* Message Field */}
          <motion.div
            className="relative"
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
          >
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={5}
              placeholder="Your Message"
              className="peer w-full border-b-2 border-gray-300 focus:border-blue-500 outline-none py-2 placeholder-transparent resize-none bg-transparent"
              required
            />
            <label
              htmlFor="message"
              className="absolute left-0 -top-3.5 text-gray-500 text-sm transition-all 
              peer-placeholder-shown:top-2 peer-placeholder-shown:text-gray-400 
              peer-placeholder-shown:text-base peer-focus:-top-3.5 peer-focus:text-gray-700 
              peer-focus:text-sm"
            >
              Message
            </label>
          </motion.div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold shadow-lg transition-all"
            whileHover={{
              scale: 1.05,
              boxShadow: "0 10px 20px rgba(59,130,246,0.4)",
            }}
            whileTap={{ scale: 0.95 }}
          >
            Send Message
          </motion.button>
        </form>
      </motion.div>
    </section>
  );
};

export default ContactMe;
