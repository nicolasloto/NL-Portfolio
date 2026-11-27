import type { Project } from "../types/project";
import qualityLanding from "../assets/quality-landing.jpg";
import qualityDashboard from "../assets/quality-dashboard.jpg";
import totem from "../assets/oasis-kiosk-welcome.png";
import minibus from "../assets/minibus-map-mobile.png";
import events from "../assets/oasis-events-mobile.png";
import registration from "../assets/betponcho-registration-desktop.png";

export const projects: Project[] = [
  {
    id: 1,
    title: "Self-Service Campaign Kiosk",
    description:
      "Self-service campaign kiosk for customer registration, prize selection, and QR voucher printing. Worked on touch interactions, clear confirmation steps, and recovery flows for delayed registrations and printing issues.",
    image: totem,
    tags: ["Kiosk", "React", "Tailwind", "Node.js"],
    demoUrl: "",
    githubUrl: "",
    featured: true,
  },
  {
    id: 2,
    title: "Shuttle Fleet Tracking",
    description:
      "Minibus operations platform for live trip tracking and passenger event history. Refined the map experience with a desktop side panel, a mobile bottom sheet, and filtered event lists, alongside fixes for trips left active after interruptions.",
    image: minibus,
    tags: ["GPS", "React", "Tailwind", "Node.js"],
    demoUrl: "",
    githubUrl: "",
    featured: true,
  },
  {
    id: 5,
    title: "Event Discovery & Ticketing",
    description:
      "Event discovery and ticket reservation interface for Bingo Oasis Pilar. Worked on the responsive event listing, event details, and content presentation so visitors can find an event and continue to their reservation.",
    image: events,
    tags: ["Events", "React", "Tailwind"],
    featured: true,
  },
  {
    id: 6,
    title: "Online Account Registration",
    description:
      "Multi-step registration interface for BetPoncho. Worked on form validation, campaign-specific content, and session recovery so users can resume an interrupted registration without starting over.",
    image: registration,
    tags: ["Forms", "React", "Tailwind"],
    featured: false,
  },
  {
    id: 3,
    title: "Wine E-commerce Storefront",
    description:
      "Online storefront for Quality Wines, developed during a professional internship. As Product Manager, coordinated the team around the catalog, product pages, and shopping cart, connecting interface design with the store's requirements.",
    image: qualityLanding,
    tags: ["Store", "React", "Tailwind", "Node.js"],
    demoUrl: "https://qualitywines-store.vercel.app/",
    githubUrl:
      "https://github.com/Grupo-ITSE-2023-para-Quality/Store-quality-wines",
    featured: false,
  },
  {
    id: 4,
    title: "E-commerce Operations Dashboard",
    description:
      "Administrative dashboard supporting the Quality Wines store, with product, order, and user management. Part of the internship project I coordinated as Product Manager, bringing customer-facing shopping flows and internal operations into one product scope.",
    image: qualityDashboard,
    tags: ["CRUD", "React", "Tailwind", "Node.js"],
    demoUrl: "https://qualitywines-admin.vercel.app/",
    githubUrl:
      "https://github.com/Grupo-ITSE-2023-para-Quality/Dashboard-Quality-Wines",
    featured: false,
  },
];
