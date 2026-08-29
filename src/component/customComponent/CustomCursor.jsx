import React from "react";
import { motion } from "framer-motion";

function CustomCursor({ position }) {
  return (
    <>
      {/* Central glowing dot */}
      <motion.div
        className="hidden lg:block fixed top-0 left-0 w-3 h-3 rounded-full bg-cyan-400 pointer-events-none z-[9999] shadow-[0_0_12px_#22d3ee]"
        animate={{
          x: position.x - 6,
          y: position.y - 6,
        }}
        transition={{ type: "tween", ease: "linear", duration: 0.02 }}
      />

      {/* Trailing glass ring */}
      <motion.div
        className="hidden lg:block fixed top-0 left-0 w-8 h-8 rounded-full border border-cyan-400/50 pointer-events-none z-[9998]"
        animate={{
          x: position.x - 16,
          y: position.y - 16,
        }}
        transition={{ type: "tween", ease: "easeOut", duration: 0.12 }}
      />
    </>
  );
}

export default CustomCursor;
