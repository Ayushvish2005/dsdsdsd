import type { UserData } from "@/types";

const userData: UserData = {
  personalInfo: {
    name: "Ayush Vishwakarma",
    profession: "Software Engineer",
    email: "ayushvish6555@gmail.com",
    github: "https://github.com/Ayush-Vish",
    linkedin: "https://linkedin.com/in/ayush-vishwakarma1/",
    leetcode: "https://leetcode.com/u/AyushV1/",
  },
  about:
    "I am a detail-oriented Software Engineer with a passion for building scalable, high-performance systems. My expertise spans distributed systems, backend development, and full-stack web applications, and I enjoy solving complex technical problems with practical, robust solutions.",
  experience: [
    {
      id: 1,
      role: "Google Summer of Code '26 Contributor",
      company: "P2P Labs",
      startDate: "May 2026",
      endDate: "Present",
      link: "https://peersky.p2plabs.xyz/",
      description:
        "- Building a Backup & Restore system for Peersky to preserve IPFS blocks, Hypercore feeds, chat history, and tab sessions across reinstalls, offline periods, and device failures.\n- Designing portable .zip-based backup flows with CID-backed distribution over IPFS and Hypercore, alongside a companion extension for cross-browser tab imports.\n- Improving PeerChat offline resilience with Hyperswarm local UDP multicast discovery so messaging continues over LAN when internet connectivity drops.\n- Delivering a worker-threaded backup and restore daemon, Helia-based P2P storage integration, a first-launch tab import wizard, granular cache controls, and dynamic LAN-only fallback networking for PeerChat.",
    },
    {
      id: 2,
      role: "Software Development Intern",
      company: "Maker Studios",
      startDate: "June 2024",
      endDate: "August 2024",
      link: "https://makerstudio.io/",
      description:
        "Developed a secure and scalable backend for an Employee Training Tracker using Hono and PostgreSQL, normalizing schemas to 3NF with Drizzle ORM for data integrity.\nEnhanced application security by implementing TOTP-based authentication and a sliding window rate limiter, mitigating unauthorized access and ensuring high service availability.\nLeveraged functional programming with Effect.ts to build a type-safe codebase, reducing potential runtime bugs by over 90% and improving long-term maintainability.",
    },
    {
      id: 3,
      role: "Full Stack Web Developer Intern",
      company: "DevTown",
      startDate: "Dec 2023",
      endDate: "April 2024",
      link: "https://devtown.in/",
      description:
        "Engineered a high-performance student learning platform using React and Zustand; improved user experience by implementing lazy loading, reducing the initial bundle size by 30%.\nAccelerated development cycles by integrating 30+ RESTful APIs and architecting a library of 20+ reusable UI components, enhancing frontend scalability.\nIdentified and resolved over 10 critical bugs in the production Learning Management System by utilizing Redux DevTools and advanced browser debugging techniques.",
    },
  ],
  projects: [
    // {
    //   title: "DbSync",
    //   description: "High-Performance Sharded Key-Value Store via TCP/IP",
    //   tags: ["C++20", "Linux io_uring", "Shared Mutex", "TCP/IP", "RESP Protocol"],
    //   Livelink: "",
    //   gitHubLink: "",
    //   imageSrc: "/projects/project-dbsync.png",
    //   date: "Jan 2026",
    //   working: true,
    // },
    {
      title: "CloudSync",
      description: "Distributed Storage Cloud inspired by GFS",
      tags: ["Go", "gRPC", "PostgreSQL", "Docker", "WAL"],
      Livelink: "",
      gitHubLink: "https://github.com/Ayush-Vish/CloudSync",
      imageSrc: "https://github.com/Ayush-Vish/CloudSync/raw/main/image.png",
      date: "2025",
      working: false,
    },
    {
      title: "ShellSync",
      description: "Real-Time Collaborative Terminal",
      tags: ["Go", "gRPC", "Next.js", "WebSocket", "xterm.js", "Docker"],
      Livelink: "https://shellsync.vercel.app/",
      gitHubLink: "https://github.com/Ayush-Vish/ShellSync",
      imageSrc: "https://github.com/Ayush-Vish/ShellSync/blob/main/shell.jpg?raw=true",
      date: "2025",
      working: true,
    },
    {
      title: "RuralSync (Monolith)",
      description: "Hyperlocal Service Marketplace (Modular Monolith)",
      tags: ["Node.js", "MongoDB", "Next.js", "React", "Zustand", "Leaflet", "AWS S3"],
      Livelink: "https://ruralsync.vercel.app/",
      gitHubLink: "https://github.com/Ayush-Vish/RuralSync-Backend",
      imageSrc: "/projects/ruralsync.png",
      date: "2025",
      working: true,
    },
    {
      title: "RuralSync (Microservices)",
      description: "Microservices-based Marketplace",
      tags: ["Node.js", "Microservices", "Docker", "MERN", "Redis"],
      Livelink: "",
      gitHubLink: "https://github.com/Ayush-Vish/RuralSync-Microservice",
      imageSrc: "/projects/ruralsync.png",
      date: "2025",
      working: false,
    },
  ],
  lastUpdated: {
    date: "May 3, 2026",
    time: "09:53 AM IST",
  },
};

export default userData;
