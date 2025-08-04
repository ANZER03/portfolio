import { useEffect, useState } from 'react';
import { Link, useRoute } from 'wouter';
import { ArrowLeft, Github, ExternalLink, ArrowRight, Calendar, Tag, Layers, Box } from 'lucide-react';
import { projects, Project } from '@/data/projects';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

const ProjectDetails = () => {
  const [, params] = useRoute('/projects/:id');
  const projectId = params?.id;
  const [project, setProject] = useState<Project | null>(null);
  const [relatedProjects, setRelatedProjects] = useState<Project[]>([]);

  useEffect(() => {
    if (projectId) {
      const foundProject = projects.find(p => p.id === projectId);
      if (foundProject) {
        setProject(foundProject);
        
        // Find related projects with the same category, excluding current project
        const related = projects
          .filter(p => p.category === foundProject.category && p.id !== foundProject.id)
          .slice(0, 3);
        setRelatedProjects(related);
      }
    }
    
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, [projectId]);

  if (!project) {
    return (
      <div className="container mx-auto px-4 py-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-2xl font-bold mb-4">Project Not Found</h2>
          <p className="mb-6">The project you're looking for doesn't exist or has been removed.</p>
          <Link href="/projects">
            <Button>Back to Projects</Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-20 transition-colors duration-200">
      <div className="container mx-auto px-4">
        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Link href="/projects">
            <Button variant="outline" className="mb-8 group">
              <ArrowLeft className="h-4 w-4 mr-2 transition-transform duration-300 group-hover:-translate-x-1" />
              Back to Projects
            </Button>
          </Link>
        </motion.div>
        
        {/* Project Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-card rounded-xl shadow-xl overflow-hidden mb-10"
        >
          <div className="relative h-64 md:h-[400px] bg-muted overflow-hidden">
            <img 
              src={project.imageUrl} 
              alt={project.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end">
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="p-6 md:p-10 w-full"
              >
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, index) => (
                    <span key={index} className="px-3 py-1 bg-primary text-primary-foreground text-xs font-medium rounded-full shadow-lg">
                      {tag}
                    </span>
                  ))}
                </div>
                <h1 className="text-3xl md:text-5xl font-bold text-white mb-2">{project.title}</h1>
                <p className="text-white/80 md:text-lg max-w-2xl">
                  {project.shortDescription}
                </p>
              </motion.div>
            </div>
          </div>
          
          {/* Project Content */}
          <div className="p-6 md:p-10">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-16">
              <div className="md:col-span-2">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                >
                  <h2 className="text-2xl font-bold mb-6 inline-flex items-center">
                    <Box className="h-5 w-5 mr-2 text-primary" />
                    Overview
                  </h2>
                  <div className="prose prose-slate dark:prose-invert max-w-none mb-10">
                    <p className="text-muted-foreground">{project.fullDescription}</p>
                  </div>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                >
                  <h2 className="text-2xl font-bold mb-6 inline-flex items-center">
                    <Layers className="h-5 w-5 mr-2 text-primary" />
                    Challenges & Solutions
                  </h2>
                  <div className="prose prose-slate dark:prose-invert max-w-none mb-10">
                    <p className="text-muted-foreground">{project.challenges}</p>
                  </div>
                </motion.div>
                
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.4 }}
                >
                  <h2 className="text-2xl font-bold mb-6">Key Takeaways</h2>
                  <div className="bg-muted p-6 rounded-xl border border-border">
                    <p className="text-muted-foreground italic">
                      "Working on {project.title} helped me develop a deeper understanding of {project.tags[0].toLowerCase()} technologies and 
                      improved my problem-solving skills. The challenges I faced pushed me to find creative solutions that I now apply to other projects."
                    </p>
                  </div>
                </motion.div>
              </div>
              
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
              >
                <div className="bg-muted/50 p-6 rounded-xl border border-border sticky top-20">
                  <h3 className="text-xl font-bold mb-6">Project Details</h3>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-sm uppercase text-muted-foreground font-medium mb-3 flex items-center">
                        <Tag className="h-4 w-4 mr-2 text-primary" />
                        Technologies
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech, index) => (
                          <span key={index} className="px-3 py-1 bg-background text-foreground text-xs rounded-full border border-border">
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="text-sm uppercase text-muted-foreground font-medium mb-3 flex items-center">
                        <Calendar className="h-4 w-4 mr-2 text-primary" />
                        Category
                      </h4>
                      <p className="text-foreground capitalize">{project.category}</p>
                    </div>
                    
                    <div className="pt-4 flex flex-col gap-3">
                      {project.githubLink && (
                        <a 
                          href={project.githubLink} 
                          target="_blank" 
                          rel="noopener noreferrer"
                        >
                          <Button className="w-full group" variant="outline">
                            <Github className="h-5 w-5 mr-2" />
                            View on GitHub
                            <ArrowRight className="h-4 w-4 ml-auto transition-transform duration-300 group-hover:translate-x-1" />
                          </Button>
                        </a>
                      )}
                      
                      {project.demoLink && (
                        <a 
                          href={project.demoLink} 
                          target="_blank" 
                          rel="noopener noreferrer"
                        >
                          <Button className="w-full group">
                            <ExternalLink className="h-5 w-5 mr-2" />
                            Live Demo
                            <ArrowRight className="h-4 w-4 ml-auto transition-transform duration-300 group-hover:translate-x-1" />
                          </Button>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
        
        {/* Related Projects */}
        {relatedProjects.length > 0 && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-20"
          >
            <h2 className="text-2xl font-bold mb-8">Related Projects</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((relatedProject, index) => (
                <motion.div 
                  key={relatedProject.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.7 + (index * 0.1) }}
                  className="group bg-card rounded-xl shadow-lg overflow-hidden border border-border hover:shadow-xl transition-all duration-300"
                >
                  <div className="h-40 relative overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent z-10"></div>
                    <img 
                      src={relatedProject.imageUrl} 
                      alt={relatedProject.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute top-3 right-3 z-20">
                      <span className="px-2 py-1 bg-primary text-primary-foreground text-xs rounded-full">
                        {relatedProject.tags[0]}
                      </span>
                    </div>
                  </div>
                  <div className="p-5">
                    <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors duration-300">{relatedProject.title}</h3>
                    <p className="text-muted-foreground text-sm mb-4 line-clamp-2">{relatedProject.shortDescription}</p>
                    <Link href={`/projects/${relatedProject.id}`}>
                      <Button size="sm" className="w-full justify-between group">
                        <span>View Project</span>
                        <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                      </Button>
                    </Link>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ProjectDetails;
