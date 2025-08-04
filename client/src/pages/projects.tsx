import { motion } from 'framer-motion';
import { Gallery4Demo } from '@/components/blocks/gallery4-demo';

const Projects = () => {
  return (
    <section id="projects" className="pt-0 pb-20 transition-colors duration-200 relative">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <div className="inline-block mb-3">
            <span className="px-3 py-1 bg-primary/10 text-primary text-sm font-medium rounded-full">
              Portfolio Showcase
            </span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/70">
            My Projects
          </h2>
          <div className="flex items-center justify-center mt-6">
            <div className="w-10 h-0.5 bg-primary/30"></div>
            <div className="w-20 h-0.5 bg-primary mx-2"></div>
            <div className="w-10 h-0.5 bg-primary/30"></div>
          </div>
        </motion.div>

        <Gallery4Demo />
      </div>
    </section>
  );
};

export default Projects;
