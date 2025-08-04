import { Github, Linkedin } from 'lucide-react';
import { Hero } from '@/components/ui/animated-hero';
import { Icons } from '@/components/ui/icons';

const Home = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center">
      
      <div className="container mx-auto px-4">
        {/* Animated Hero Section */}
        <Hero />
        
        {/* Social Links */}
        <div className="flex justify-center space-x-4 pb-0">
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="p-2 rounded-full bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors"
          >
            <Linkedin className="h-5 w-5" />
          </a>
          
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-full bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors"
          >
            <Github className="h-5 w-5" />
          </a>
          
          <a 
            href="https://x.com" 
            target="_blank" 
            rel="noopener noreferrer"
            aria-label="X (Twitter)"
            className="p-2 rounded-full bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary transition-colors"
          >
            <Icons.twitter className="h-5 w-5" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Home;
