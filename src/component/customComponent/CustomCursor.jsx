import React from 'react';
import {motion} from 'framer-motion';

function CustomCursor({position}) {
    return (
        <motion.div
            className="hidden md:block fixed top-0 left-0 w-5 h-5 rounded-full bg-white mix-blend-difference pointer-events-none z-[9999]"
            animate = {{x : position.x - 10, y:position.y - 10}}
            transition={{type: "tween", ease: "linear", duration: 0.04}}
        />
    )
}

export default CustomCursor;