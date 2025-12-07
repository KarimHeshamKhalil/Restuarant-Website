"use client";

import { useState, useEffect } from "react";

const ScrollButton = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) { // show button after 300px scroll
        setVisible(true);
      } else {
        setVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <button
      onClick={scrollToTop}
      className={`fixed bottom-5 left-[50%] -translate-x-[50%] min-w-[100px] p-3 bg-neutral-900 text-white rounded-full transition-opacity duration-300 hover:cursor-pointer ${
        visible ? "opacity-100" : "opacity-0 pointer-events-none"
      }`}
    >
      ↑ Top
    </button>
  );
};

export default ScrollButton;
