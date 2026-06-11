
import type { NavItem, Skill, Project } from "../types";
import rabitImg from "../assets/rabbit.png";
import hotelImg from "../assets/hotel.png";
import threadImg from "../assets/thread.png";

export const NAV_ITEMS: NavItem[] = [
  { id: "home", label: "Home", icon: "⌂" },
  { id: "about", label: "About", icon: "◉" },
  { id: "skills", label: "Skills", icon: "◈" },
  { id: "projects", label: "Projects", icon: "◫" },
  { id: "contact", label: "Contact", icon: "◎" },
];

export const SKILLS: Skill[] = [
  { name: "ReactJS / NextJS", level: 92, color: "#61DAFB" },
  { name: "TypeScript", level: 88, color: "#3178C6" },
  { name: "Node.js / NestJS", level: 80, color: "#68A063" },
  { name: "HTML / CSS/ TailwindCSS", level: 95, color: "#E34F26" },
  { name: "SQLServer/ PostgreSQL / MongoDB", level: 75, color: "#F29111" },
];

export const PROJECTS: Project[] = [
  {
    title: "E-Commerce Rabbit Shirt Shop",
    description: "Hệ thống quản lý bán quần áo",
    tech: ["ReactJS", "NodeJS", "MongoDB"],
    link: "https://e-commerce-fe-gold.vercel.app",
    image:rabitImg ,
  },
  {
    title: "Hotel Booking App",
    description: "Ứng dụng đặt phòng khách sạn với giao diện thân thiện.",
    tech: ["ReactJS", "Socket.io", "Express", "PostgreSQL"],
    link: "https://hotel-booking-frontend-nu-six.vercel.app",
    image:hotelImg
  },
  {
    title: "Thread Clone",
    description: "Ứng dụng mạng xã hội Thread.",
    tech: ["Typescript", "NextJS", "PostgreSQL", "TailwindCSS"],
    link: "https://threads-clone-gules-theta.vercel.app",
    image:threadImg
  },
  {
    title: "Trustify Social Review",
    description:"Nền tảng đánh giá dịch vụ và sản phẩm.",
    tech: ["ReactJS", "ASP.NET Core", "SQL Server"],
    link: "https://github.com/thangpthe/SocialReview",

  },
];
