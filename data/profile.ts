import { publicPath } from "@/lib/site";

export const profile = {
  name: "Abhinav Dadwal",
  role: "AI & Software Developer",
  bio: "Computer Science undergraduate building intelligent systems, autonomous agents and full-stack applications.",
  email: "abhinavdadwal112@gmail.com",
  github: "https://github.com/Abh1nav7",
  linkedin: "https://linkedin.com/in/abhinav-dadwal",
  leetcode: "https://leetcode.com/u/AbhinavDadwal/",
  credly: "https://www.credly.com/users/abhinav-dadwal",
  resume: publicPath("/resume/AbhinavDadwal.pdf"),
  university: "Chitkara University",
  location: "Rajpura, Punjab, India",
  degree: "B.E. in Computer Science & Engineering",
  specialization: "Artificial Intelligence & Machine Learning",
  dates: "2024–2028",
  cgpa: "8.91/10",
} as const;

export const credentials = [
  ["AZ-900", "Azure Fundamentals"],
  ["DP-900", "Azure Data Fundamentals"],
  ["AI-900", "Azure AI Fundamentals"],
  ["PL-300", "Power BI Data Analyst Associate"],
] as const;

export const art = {
  hero: publicPath("/images/hero.webp"),
  heroStill: publicPath("/images/hero-still.jpg"),
  katana: publicPath("/images/wallhaven-qrow67_1920x1080.webp"),
};
