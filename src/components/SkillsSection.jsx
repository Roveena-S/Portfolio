import { motion } from 'framer-motion';
import { Code, Server, Database, Brain, Wrench } from 'lucide-react';

const skillCategories = [
  {
    title: "Programming Languages",
    icon: <Code size={24} />,
    skills: [
      { name: "Python", level: 60 },
      { name: "Java", level: 58 },
      { name: "JavaScript", level: 55 },
      { name: "C++", level: 52 },
      { name: "SQL", level: 56 },
      { name: "HTML", level: 60 },
      { name: "CSS", level: 58 },
    ]
  },
  {
    title: "Web Development",
    icon: <Server size={24} />,
    skills: [
      { name: "React", level: 55 },
      { name: "Node.js", level: 52 },
      { name: "Express.js", level: 52 },
      { name: "Tailwind CSS", level: 60 },
      { name: "REST APIs", level: 56 },
      { name: "Vite", level: 54 },
    ]
  },
  {
    title: "AI / Machine Learning",
    icon: <Brain size={24} />,
    skills: [
      { name: "Machine Learning", level: 58 },
      { name: "Deep Learning", level: 54 },
      { name: "Computer Vision", level: 55 },
      { name: "NLP", level: 53 },
      { name: "TensorFlow", level: 50 },
      { name: "PyTorch (Learning)", level: 50 },
      { name: "OpenCV", level: 56 },
      { name: "Scikit-learn", level: 58 },
      { name: "Pandas/NumPy", level: 60 },
      { name: "LangChain/CrewAI", level: 52 },
      { name: "RAG / LLMs", level: 55 },
      { name: "Prompt Engineering", level: 58 },
    ]
  },
  {
    title: "Databases & Tools",
    icon: <Database size={24} />,
    skills: [
      { name: "MongoDB", level: 55 },
      { name: "PostgreSQL", level: 52 },
      { name: "MySQL / SQLite", level: 58 },
      { name: "Git / GitHub", level: 60 },
      { name: "Docker (Learning)", level: 50 },
      { name: "Figma / Canva", level: 56 },
      { name: "Postman", level: 54 },
    ]
  }
];

const SkillBar = ({ name, level }) => (
  <div className="mb-4">
    <div className="flex justify-between items-center mb-1">
      <span className="text-sm font-medium">{name}</span>
      <span className="text-xs text-[var(--text-secondary)]">{level}%</span>
    </div>
    <div className="h-2 w-full bg-[var(--card-border)] rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="h-full bg-gradient-to-r from-primary to-accent rounded-full"
      />
    </div>
  </div>
);

const SkillsSection = () => {
  return (
    <section id="skills" className="py-20 relative bg-[var(--card-border)]/20">
      <div className="container mx-auto px-6 md:px-12">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-poppins mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="glass-card p-6 md:p-8 hover:border-primary/50 transition-colors"
            >
              <div className="flex items-center gap-3 mb-6 border-b border-[var(--card-border)] pb-4">
                <div className="p-2 rounded-lg bg-primary/10 text-primary">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold font-poppins">{category.title}</h3>
              </div>
              
              <div className="space-y-2">
                {category.skills.map((skill, sIdx) => (
                  <SkillBar key={sIdx} name={skill.name} level={skill.level} />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default SkillsSection;
