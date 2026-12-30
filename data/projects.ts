import { GiftSite, Project } from "@/types";

export const projects: Project[] = [
    //   {
    //     id: 1,
    //     title: "Amazon Clone",
    //     description: "built an Amazon clone to practice creating a large, multi-page interface, focusing on layout, product listings, and basic user flows.",
    //     image: "/Projects/amazonClone.svg",
    //     tags: ["React", "JavaScript", "CSS"],
    //     github: "https://github.com/AbeloByte/Amazon-Frontend",
    //     demo: "https://amazon-frontend-delta.vercel.app/"
    //   },
    {
        id: 2,
        title: "Expense Scout Landing Page",
        description:
            "Built a landing page for Expense Scout, focusing on clear structure, readable layout, and a simple user journey.",
        image: "/Projects/expense-scout-home.png",
        tags: ["Next.js", "TypeScript", "Tailwind"],
        github: "https://github.com/AbeloByte/Expense-Tracker-Landing-Page",
        demo: "https://expense-tracker-landing-page.vercel.app/",
    },
    // {
    //     id: 3,
    //     title: "GMS",
    //     description:
    //         "Built a full-stack Garage Management System to digitize garage operations, reduce paperwork, and enable real-time service tracking.",
    //     image: "/Projects/AbeGarage.png",
    //     tags: ["React", "Node.js / Express", "Bootstrap"],
    //     github: "https://github.com/AbeloByte/Garage-App",
    //     // demo: "https://task-demo.com"
    // },
    {
        id: 4,
        title: "Linkoch",
        description:
            "The easiest way to find and save the best websites on the internet. Keep all your favorite links in one place and access them from any device.",
        image: "/Projects/linkoch-home.png",
        tags: ["Next.js", "TypeScript", "Tailwind", "Convex"],
        github: "https://github.com/AbeloByte/Linkoch",
        demo: "https://linkoch.vercel.app/",
    },
    {
        id: 5,
        title: "FreeSpace",
        description:
            "A modern platform to manage gym members, attendance, subscriptions, and operations.",
        image: "/Projects/freespace-light.webp",
        tags: ["Next.js", "TypeScript", "Tailwind", "Node.js / Express"],
        github: "https://github.com/AbeloByte/Hustle-Gym-Management",
        demo: "https://hustle-front.vercel.app/",
    },
    {
        id: 6,
        title: "Leword",
        description:
            "Catch the words you meet in movies, shows, and books — and actually keep them.",
        image: "/Projects/leword-home.webp",
        tags: ["Next.js", "TypeScript", "Tailwind"],
        github: "https://github.com/AbeloByte/Leword",
        demo: "https://leword-nu.vercel.app/",
    },
    {
        id: 7,
        title: "VisualCon",
        description:
            "A free visual course that explains how the web works through small 3D machines you can step through and take apart.",
        image: "/Projects/visualcon-light.png",
        tags: ["Next.js", "Tailwind"],
        github: "https://github.com/AbeloByte/VisualCon",
        demo: "https://learn-visually-taupe.vercel.app/",
        inProgress: true,
    },
];

/** One travel-site design, made as a gift for two creators. */
export const giftSites: GiftSite[] = [
    {
        title: "Abel Birhanu",
        description: "Travel vlogs and daily news in Amharic, with a story for every country on the map.",
        image: "/Projects/abel-birhanu.webp",
        demo: "https://abel-birhanu.pro.et/",
    },
    {
        title: "Jahnny",
        description: "Travel and everyday vlogs in Amharic. Pick a country on the map to watch what was filmed there.",
        image: "/Projects/jahnny-map.webp",
        demo: "https://jahnny-vlog.vercel.app/",
    },
];
