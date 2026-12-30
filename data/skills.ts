type SkillGroup = {
  part: string;
  name: string;
  items: string[];
  point: [number, number];
};

export const skills: SkillGroup[] = [
  { part: "Handle", name: "Programming Foundations", point: [263, 200],
    items: ["C", "C++", "Python", "Java", "SQL", "JavaScript"] },
  { part: "Guard", name: "Frameworks & Libraries", point: [754, 400],
    items: ["React", "Next.js", "Node.js", "Express.js", "Django", "Flask", "FastAPI", "Tailwind CSS"] },
  { part: "Blade", name: "Artificial Intelligence", point: [1216, 608],
    items: ["Machine Learning", "Deep Learning", "Natural Language Processing", "Generative AI", "Large Language Models", "Computer Vision", "Scikit-learn", "Pandas", "NumPy", "Matplotlib"] },
  { part: "Edge", name: "Infrastructure & Databases", point: [1670, 573],
    items: ["Microsoft Azure", "Git", "GitHub", "Linux", "PostgreSQL", "MongoDB", "Qdrant"] },
];

export const craft = {
  name: "Computer Science Foundations",
  items: ["Data Structures & Algorithms", "Object-Oriented Programming", "Database Management Systems", "Operating Systems", "Computer Networks"],
};
