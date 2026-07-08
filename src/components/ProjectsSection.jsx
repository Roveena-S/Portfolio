import { motion } from 'framer-motion';
import { ExternalLink, Code } from 'lucide-react';
import { FaGithub as Github } from 'react-icons/fa';

const projects = [
  {
    title: "ChronoExchange",
    description: "A full-stack MERN platform that enables users to exchange services using a credit-based system instead of money. Includes authentication, service requests, credit escrow, chat, ratings, and dashboards.",
    image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    techStack: ["React", "Node.js", "Express", "MongoDB", "JWT", "Tailwind CSS"],
    github: "https://github.com",
    liveDemo: "https://example.com"
  },
  {
    title: "CivicWatch",
    description: "AI-powered civic issue reporting platform where users can report public issues with images, track issue status, and interact with authorities using a responsive dashboard.",
    image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    techStack: ["React", "Node.js", "MongoDB", "Express", "OpenStreetMap", "Cloudinary"],
    github: "https://github.com",
    liveDemo: "https://example.com"
  },
  {
    title: "Drug Interaction Prediction",
    description: "An AI-powered healthcare application that predicts possible drug interactions and provides intelligent recommendations using machine learning and natural language processing.",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    techStack: ["Python", "Flask", "Machine Learning", "LLM", "Pandas", "Scikit-learn"],
    github: "https://github.com",
    liveDemo: "https://example.com"
  },
  {
    title: "Fruit Ripeness Predictor",
    description: "Computer vision-based system that predicts fruit ripeness and estimated shelf life using image processing and machine learning.",
    image: "https://images.unsplash.com/photo-1610832958506-aa56368176cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    techStack: ["Python", "OpenCV", "Random Forest", "Flask"],
    github: "https://github.com",
    liveDemo: "https://example.com"
  },
  {
    title: "SkinGlow",
    description: "Modern skincare e-commerce website built using React with responsive product pages, shopping cart, authentication UI, and checkout interface.",
    image: "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    techStack: ["React", "Tailwind CSS", "Vite", "JavaScript"],
    github: "https://github.com",
    liveDemo: "https://example.com"
  }
];

const ProjectCard = ({ project, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-card overflow-hidden group flex flex-col h-full"
    >
      <div className="relative overflow-hidden h-48 sm:h-64">
        <img 
          src={project.image} 
          alt={project.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-color)] to-transparent opacity-60"></div>
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-2xl font-bold font-poppins mb-3 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-[var(--text-secondary)] mb-6 text-sm flex-grow">
          {project.description}
        </p>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {project.techStack.map((tech, idx) => (
            <span 
              key={idx} 
              className="text-xs font-medium px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20"
            >
              {tech}
            </span>
          ))}
        </div>
        
      </div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-poppins mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
          <p className="mt-6 text-[var(--text-secondary)] max-w-2xl mx-auto">
            A showcase of my recent work in Artificial Intelligence, Machine Learning, and Full Stack Web Development.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <ProjectCard key={idx} project={project} index={idx} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="btn-outline inline-flex items-center gap-2"
          >
            <Github size={20} />
            View More on GitHub
          </a>
        </motion.div>

      </div>
    </section>
  );
};

export default ProjectsSection;
