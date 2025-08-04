import { Link } from 'wouter';
import { Github, Linkedin, Twitter, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-card text-foreground py-12 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <span className="bg-primary text-primary-foreground p-1 rounded mr-2">AZ</span>
              Anouar Zerrik
            </h3>
            <p className="text-muted-foreground mb-6 max-w-md">
              Computer Engineering Master's student specializing in Big Data and Cloud Computing, passionate about data engineering, 
              machine learning, and developing innovative solutions.
            </p>
            <div className="flex space-x-4">
              <a href="https://linkedin.com" 
                 className="text-muted-foreground hover:text-primary transition-colors" 
                 aria-label="LinkedIn" 
                 target="_blank" 
                 rel="noopener noreferrer">
                <Linkedin className="h-6 w-6" />
              </a>
              <a href="https://github.com" 
                 className="text-muted-foreground hover:text-primary transition-colors" 
                 aria-label="GitHub" 
                 target="_blank" 
                 rel="noopener noreferrer">
                <Github className="h-6 w-6" />
              </a>
              <a href="https://twitter.com" 
                 className="text-muted-foreground hover:text-primary transition-colors" 
                 aria-label="Twitter" 
                 target="_blank" 
                 rel="noopener noreferrer">
                <Twitter className="h-6 w-6" />
              </a>
            </div>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="text-muted-foreground hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="/about" className="text-muted-foreground hover:text-primary transition-colors">About</Link></li>
              <li><Link href="/skills" className="text-muted-foreground hover:text-primary transition-colors">Skills</Link></li>
              <li><Link href="/projects" className="text-muted-foreground hover:text-primary transition-colors">Projects</Link></li>
              <li><Link href="/blog" className="text-muted-foreground hover:text-primary transition-colors">Blog</Link></li>
              <li><Link href="/contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <ul className="space-y-2">
              <li className="flex items-start">
                <Mail className="h-5 w-5 mr-2 text-muted-foreground" />
                <a href="mailto:example@email.com" className="text-muted-foreground hover:text-primary transition-colors">
                  example@email.com
                </a>
              </li>
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mr-2 text-muted-foreground" />
                <span className="text-muted-foreground">Morocco</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-border text-center">
          <p className="text-muted-foreground"> {new Date().getFullYear()} Anouar Zerrik. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
