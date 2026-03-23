import { motion } from "framer-motion";

const skills = [
  "C++",
  "OOPs",
  "Python",
  "Machine Learning",
  "Deep Learning",
  "NLP",
  "Generative AI",
  "Agentic AI",
  "FastAPI",
  "Flask",
  "Django",
  "PostgreSQL",
  "MongoDB",
  "Docker",
  "Pandas",
  "NumPy",
  "LangChain",
  "SQL"
];

export default function SkillGraph() {
  return (
    <div className="flex flex-wrap justify-center gap-4">
      {skills.map((skill, i) => (
        <motion.div
          key={i}
          whileHover={{ scale: 1.15 }}
          className="px-5 py-2 rounded-full border border-primary/40 bg-card shadow"
        >
          {skill}
        </motion.div>
      ))}
    </div>
  );
}