const fadeUp = {
    hidden: { opacity: 0, y: 60 },
    show: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.8, ease: "easeOut" }
    }
};

const slideInLeft = {
    hidden:{ opacity:0, x:-80},
    show:{
        opacity:1,
        x:0,
        transition:{duration:0.8}
    }
};

const slideInRight = { 
    hidden:{opacity:0, x:80},
    show:{
        opacity:1,
        x:0,
        transition:{duration:0.8}
    }
};

export {
    fadeUp,
    slideInLeft,
    slideInRight
}
