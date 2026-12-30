const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const site = new URL(process.env.SITE_URL || (domain ? `https://${domain}` : "http://localhost:3000"));
export const description = "Personal portfolio of Abhinav Dadwal, a Computer Science undergraduate exploring autonomous AI agents, machine learning and full-stack software engineering.";
