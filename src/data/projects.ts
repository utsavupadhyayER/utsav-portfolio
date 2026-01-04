import { ProjectItem } from "../types";

export const projectsData: ProjectItem[] = [
  {
    title: "Green Campus",
    description:
      "A MERN-based sustainability platform addressing food waste, donations, and volunteering on college campuses",
    image: "green-campus.png",
    tech: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
    ],
    github: "https://lnkd.in/ghDZAjg5",
    live: "https://lnkd.in/gEYNm8Kh",
    details: {
      problem:
        "College campuses struggle with food waste, untracked donations, and fragmented volunteering systems",
      solution:
        "Built a production-ready MERN platform with role-based access to manage surplus food, donations, e-waste, and volunteer activities",
      features: [
        "Role-based access (Student, NGO, Mess Staff)",
        "Surplus food posting and claiming workflow",
        "Donations and e-waste management",
        "Volunteer events with points & leaderboard",
        "Real-time impact dashboard",
      ],
      impact:
        "Designed for real campus use and demonstrates production-level RBAC and system workflows",
    },
  },
  {
    title: "Talkmate",
    description:
      "A full-stack real-time communication app with chat, video calling, and social features",
    image: "talkmate.png",
    tech: [
      "React",
      "Tailwind CSS",
      "TanStack Query",
      "Node.js",
      "Express",
      "MongoDB",
      "JWT",
      "Stream API",
    ],
    github: "https://lnkd.in/dKP6HUBv",
    live: "https://lnkd.in/dR93iX6y",
    details: {
      problem:
        "Most real-time communication apps lack seamless onboarding and customization",
      solution:
        "Built a scalable real-time platform using modern full-stack architecture",
      features: [
        "JWT-based authentication & onboarding",
        "Real-time chat & video calling (Stream API)",
        "Friends system with presence",
        "32 customizable UI themes",
      ],
      impact:
        "Showcases real-time systems, clean architecture, and scalable frontend patterns",
    },
  },
];
