import { Github, Linkedin } from 'lucide-react';
import { Hero } from '@/components/ui/animated-hero';
import { Icons } from '@/components/ui/icons';

const Home = () => {
  return (
    <section id="home" className="relative  min-h-[calc(100vh-6rem)] flex flex-col justify-between">

      <div className="container mx-auto px-4 flex-1 flex items-center">
        {/* Animated Hero Section */}
        <Hero />
      </div>

      {/* Social Links */}
      <div className="flex justify-center space-x-4 pb-6">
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
    </section>
  );
};

export default Home;
