import { motion } from 'framer-motion';
import { Briefcase, GraduationCap, Award, Calendar } from 'lucide-react';

const experienceData = [
  {
    type: 'experience',
    title: 'AI/ML Intern',
    organization: 'Tech Startup (Placeholder)',
    date: 'Jun 2026 - Present',
    description: 'Working on developing computer vision models for object detection. Improved model accuracy by 15% using data augmentation techniques.',
  },
  {
    type: 'education',
    title: 'B.Tech in AI & Data Science',
    organization: 'College Name (Placeholder)',
    date: '2024 - 2028',
    description: 'Current CGPA: 9.0/10 (Placeholder). Relevant coursework: Data Structures, Algorithms, Machine Learning, Database Management Systems.',
  },
  {
    type: 'experience',
    title: 'Hackathon Winner',
    organization: 'National Level Hackathon',
    date: 'Mar 2025',
    description: 'Developed an AI-powered civic issue reporting platform within 48 hours. Secured 1st place among 50+ participating teams.',
  },
  {
    type: 'education',
    title: 'Higher Secondary School',
    organization: 'School Name (Placeholder)',
    date: '2022 - 2024',
    description: 'Completed with 95% in Computer Science stream. Participated in various science exhibitions and coding clubs.',
  }
];

const certifications = [
  { name: "Machine Learning Specialization", issuer: "Coursera / Stanford", date: "2025" },
  { name: "Azure AI Fundamentals", issuer: "Microsoft Learn", date: "2025" },
  { name: "Deep Learning Foundations", issuer: "IBM", date: "2025" },
  { name: "Introduction to Data Science", issuer: "Cisco", date: "2024" },
  { name: "Python for Data Science", issuer: "NPTEL", date: "2024" },
  { name: "Advanced React Patterns", issuer: "Udemy", date: "2026" },
];

const TimelineItem = ({ item, index }) => {
  const isLeft = index % 2 === 0;
  const Icon = item.type === 'education' ? GraduationCap : Briefcase;

  return (
    <div className={`mb-8 flex justify-between items-center w-full ${isLeft ? 'flex-row-reverse left-timeline' : 'right-timeline'}`}>
      <div className="order-1 w-5/12"></div>
      
      {/* Icon in the middle */}
      <motion.div 
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: index * 0.2 }}
        className="z-20 flex items-center order-1 bg-gradient-to-br from-primary to-secondary shadow-xl w-10 h-10 rounded-full"
      >
        <Icon className="mx-auto text-white" size={20} />
      </motion.div>
      
      {/* Card Content */}
      <motion.div 
        initial={{ opacity: 0, x: isLeft ? 50 : -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: index * 0.2 }}
        className="order-1 glass-card w-5/12 px-6 py-5"
      >
        <p className="mb-1 text-sm text-primary font-medium flex items-center gap-2">
          <Calendar size={14} /> {item.date}
        </p>
        <h4 className="mb-1 font-bold text-lg font-poppins">{item.title}</h4>
        <h5 className="mb-3 text-sm font-semibold text-[var(--text-secondary)]">{item.organization}</h5>
        <p className="text-sm leading-snug text-[var(--text-secondary)] opacity-90">
          {item.description}
        </p>
      </motion.div>
    </div>
  );
};

const ExperienceSection = () => {
  return (
    <section id="experience" className="py-20 relative bg-[var(--card-border)]/10">
      <div className="container mx-auto px-6 md:px-12">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold font-poppins mb-4">
            Journey & <span className="gradient-text">Experience</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full"></div>
        </motion.div>

        {/* Timeline */}
        <div className="relative wrap overflow-hidden p-4 md:p-10 h-full mb-20">
          <div className="border-2-2 absolute border-opacity-20 border-[var(--text-secondary)] h-full border left-1/2 -ml-[1px] hidden md:block"></div>
          
          {/* Mobile timeline line */}
          <div className="border-2-2 absolute border-opacity-20 border-[var(--text-secondary)] h-full border left-6 md:hidden"></div>

          {experienceData.map((item, idx) => (
            // Mobile layout wrapper
            <div key={idx} className="md:hidden flex mb-8 items-start relative">
              <div className="absolute left-0 mt-1 z-20 flex items-center bg-gradient-to-br from-primary to-secondary shadow-xl w-8 h-8 rounded-full">
                {item.type === 'education' ? 
                  <GraduationCap className="mx-auto text-white" size={16} /> : 
                  <Briefcase className="mx-auto text-white" size={16} />
                }
              </div>
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="glass-card ml-12 px-6 py-5 w-full"
              >
                <p className="mb-1 text-xs text-primary font-medium flex items-center gap-1">
                  <Calendar size={12} /> {item.date}
                </p>
                <h4 className="mb-1 font-bold text-lg font-poppins">{item.title}</h4>
                <h5 className="mb-2 text-sm font-semibold text-[var(--text-secondary)]">{item.organization}</h5>
                <p className="text-sm text-[var(--text-secondary)]">
                  {item.description}
                </p>
              </motion.div>
            </div>
          ))}
          
          {/* Desktop timeline items */}
          <div className="hidden md:block">
            {experienceData.map((item, idx) => (
              <TimelineItem key={idx} item={item} index={idx} />
            ))}
          </div>
        </div>

        {/* Certifications Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h3 className="text-2xl font-bold font-poppins mb-2">Licenses & <span className="text-secondary">Certifications</span></h3>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="glass-card p-5 flex items-start gap-4 hover:-translate-y-1 transition-transform"
            >
              <div className="w-10 h-10 rounded-full bg-accent/10 text-accent flex items-center justify-center shrink-0">
                <Award size={20} />
              </div>
              <div>
                <h4 className="font-semibold text-[var(--text-primary)] text-sm mb-1">{cert.name}</h4>
                <p className="text-xs text-[var(--text-secondary)]">{cert.issuer}</p>
                <p className="text-xs text-primary mt-2">{cert.date}</p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default ExperienceSection;
