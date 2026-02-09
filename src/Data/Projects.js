import CProtocolImg from '../assets/images/CProtocol_Landing_Page.png';
import InfiniteBlogImg from '../assets/images/InfiniteBlog_Landing_Page.png';
import LetsMeetImg from '../assets/images/lets_meet_Landing_Page.jpg';
import FoodMagicImg from '../assets/images/Food_Magic_Landing_Page.png';

const Projects = [
    {
        title: "CProtocol (Ongoing)",
        year: "2026",
        desc: "A secure communication protocol project focused on authentication and encrypted messaging.",
        tech: ["Node.js"],
        github: "https://github.com/Ajay3553/CProtocol",
        image: CProtocolImg
    },

    {
        title: "InfiniteBlog",
        year: "2025",
        desc: "A MERN blogging platform with JWT authentication, image uploads, and CRUD operations.",
        tech: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT"],
        github: "https://github.com/Ajay3553/InfiniteBlog",
        image: InfiniteBlogImg
    },

    {
        title: "Flutter Video Conferencing App (Lets_Meet)",
        year: "2024",
        desc: "Real-time video meeting app using Flutter and Jitsi SDK with Firebase authentication.",
        tech: ["Flutter", "Dart", "Firebase", "Firestore"],
        github: "https://github.com/Ajay3553/Lets_meet-Flutter-apk",
        image: LetsMeetImg
    },
    {
        title: "Food Magic",
        year: "2025",
        desc: "A full-featured food ordering platform with authentication, cart system, and clean UI.",
        tech: ["React"],
        github: "https://github.com/Ajay3553/Food-Magic",
        image: FoodMagicImg
    },
];

export default Projects;