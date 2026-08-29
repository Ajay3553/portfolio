import CProtocolImg from '../assets/images/CProtocol_Landing_Page.png';
import InfiniteBlogImg from '../assets/images/InfiniteBlog_Landing_Page.png';
import LetsMeetImg from '../assets/images/lets_meet_Landing_Page.jpg';
import FoodMagicImg from '../assets/images/Food_Magic_Landing_Page.png';

const Projects = [
    {
        id: "cprotocol",
        title: "CProtocol – E2E Encrypted Messaging",
        status: "Completed",
        category: "systems",
        year: "2026",
        subtitle: "MERN • WebSocket • AES-256-GCM • Diffie-Hellman",
        desc: "Built a secure real-time messaging platform using the MERN stack with end-to-end encryption, role-based access control, and JWT authentication.",
        highlights: [
            "Implemented AES-256-GCM encryption with Diffie-Hellman key exchange for secure payloads",
            "Low-latency real-time socket architecture supporting concurrent message delivery",
            "Optimized database indexing and query patterns to reduce read latency with a modular service layer"
        ],
        tech: ["Node.js", "Express.js", "MongoDB", "WebSocket", "Crypto / AES-256", "JWT"],
        github: "https://github.com/Ajay3553/CProtocol",
        live: "",
        image: CProtocolImg,
        featured: true
    },
    {
        id: "infiniteblog",
        title: "InfiniteBlog – MERN Blogging Platform",
        status: "Completed",
        category: "fullstack",
        year: "2025",
        subtitle: "React.js • Node.js • Express.js • MongoDB • JWT",
        desc: "Developed a full-stack blogging platform using the MERN stack with 10+ RESTful API endpoints for user authentication, authorization, and CRUD operations.",
        highlights: [
            "JWT authentication & HttpOnly cookie-based authorization workflow",
            "React Context API managing auth state across 15+ components, eliminating prop drilling",
            "MongoDB schemas & aggregation pipelines for efficient blog retrieval, filtering, and pagination",
            "Reusable responsive components with mobile, tablet, and desktop layouts"
        ],
        tech: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT", "Tailwind CSS"],
        github: "https://github.com/Ajay3553/InfiniteBlog",
        live: "",
        image: InfiniteBlogImg,
        featured: true
    },
    {
        id: "letsmeet",
        title: "Lets_Meet – Video Conferencing App",
        status: "Completed",
        category: "mobile",
        year: "2024",
        subtitle: "Flutter • Dart • Firebase • Jitsi Meet SDK",
        desc: "A real-time cross-platform mobile video conferencing application built with Flutter and Jitsi SDK, backed by Firebase Authentication and Cloud Firestore for meeting rooms.",
        highlights: [
            "High-definition multi-party video & audio conferencing with screen share",
            "Firebase Auth and instant Firestore meeting code generation",
            "Responsive fluid mobile UI for Android and iOS"
        ],
        tech: ["Flutter", "Dart", "Firebase", "Firestore", "Jitsi Meet SDK"],
        github: "https://github.com/Ajay3553/Lets_meet-Flutter-apk",
        live: "",
        image: LetsMeetImg,
        featured: true
    },
    {
        id: "foodmagic",
        title: "Food Magic – Food Delivery Platform",
        status: "Completed",
        category: "fullstack",
        year: "2025",
        subtitle: "React.js • Tailwind CSS • Context API",
        desc: "A feature-rich interactive food ordering platform with real-time dish filtering, persistent cart state synchronization, and checkout simulation.",
        highlights: [
            "Instant dish categorization and price calculations",
            "Persistent cart state with local storage integration",
            "Fluid micro-animations and mobile-first responsive design"
        ],
        tech: ["React.js", "Tailwind CSS", "JavaScript", "Context API"],
        github: "https://github.com/Ajay3553/Food-Magic",
        live: "",
        image: FoodMagicImg,
        featured: false
    }
];

export default Projects;
