import { motion } from 'framer-motion';
import { BookOpen, Code, Award, Target, Briefcase } from 'lucide-react';
import { FaGithub as GithubIcon } from 'react-icons/fa';
import { useState, useEffect } from 'react';

// Animated Counter Hook
const useCounter = (end, duration = 2000) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [end, duration]);
  
  return count;
};

const StatCard = ({ icon: Icon, title, value, suffix = "+" }) => {
  const count = useCounter(value);
  
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="glass-card p-6 flex flex-col items-center justify-center text-center"
    >
      <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-4">
        <Icon size={24} />
      </div>
      <h3 className="text-3xl font-bold font-poppins text-[var(--text-primary)] mb-2">
        {count}{suffix}
      </h3>
      <p className="text-[var(--text-secondary)] text-sm font-medium uppercase tracking-wider">{title}</p>
    </motion.div>
  );
};

const AboutSection = () => {
  return (
    <section id="about" className="py-20 relative">
      <div className="container mx-auto px-6 md:px-12">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-poppins mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          
          {/* Info Card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card p-8 md:p-10"
          >
            <h3 className="text-2xl font-bold mb-6 font-poppins">Roveena S</h3>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-4">
                <BookOpen className="text-primary mt-1" size={20} />
                <div>
                  <h4 className="font-semibold">Education</h4>
                  <p className="text-[var(--text-secondary)]">B.Tech Artificial Intelligence and Data Science</p>
                </div>
              </div>
              
              <div className="flex items-start gap-4">
                <Target className="text-secondary mt-1" size={20} />
                <div>
                  <h4 className="font-semibold">Current Year</h4>
                  <p className="text-[var(--text-secondary)]">Second Year (Expected Graduation: 2028)</p>
                </div>
              </div>
            </div>

            <div className="border-t border-[var(--card-border)] pt-6">
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Briefcase size={18} className="text-accent" />
                Career Goal
              </h4>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                Aspiring AI Engineer and Full Stack Developer passionate about creating innovative AI-powered applications. 
                Interested in Machine Learning, Deep Learning, Computer Vision, NLP, Agentic AI, and modern web technologies.
              </p>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="grid grid-cols-2 gap-4 md:gap-6"
          >
            <StatCard icon={Code} title="Projects Completed" value={5} />
            <StatCard icon={GithubIcon} title="GitHub Repos" value={30} />
            <StatCard icon={Award} title="Certifications" value={5} />
            <StatCard icon={Target} title="Tech Learned" value={20} />
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;
