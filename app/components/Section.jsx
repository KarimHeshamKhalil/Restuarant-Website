"use client"; // needed if using Next.js 13+ app directory

import { motion } from "framer-motion";

const Section = ({ children }) => {
  return (
    <motion.section
      initial={{ opacity: 0, scale: 0.8 }} // start invisible and smaller
      whileInView={{ opacity: 1, scale: 1 }} // pop in when visible
      viewport={{ once: true, amount: 0.3 }} // trigger once, 30% in viewport
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="my-20"
    >
      {children}
    </motion.section>
  );
};

export default Section;
