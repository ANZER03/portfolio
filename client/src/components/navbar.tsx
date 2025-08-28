import { useState, useEffect } from 'react';
import { Link, useLocation } from 'wouter';
import { ThemeToggle } from './theme-toggle';
import { Button } from './ui/button';
import { Menu, X } from 'lucide-react';
import { scrollToSection } from '@/lib/utils';
import logoAnzer from '@/assets/images/logo-anzer.png';
import logoAnzerWhite from '@/assets/images/logo-anzer-white.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [location] = useLocation();
  const [activeSection, setActiveSection] = useState('home');

  // Check if the route matches the current path
  const isActive = (path: string) => {
    if (location === '/' && path === 'home') return true;
    if (location.includes('blog/') && path === 'blog') return true;
    return activeSection === path;
  };

  // Toggle mobile menu
  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Close mobile menu when clicking a link
  const closeMenu = () => {
    if (isOpen) setIsOpen(false);
  };

  // Handle smooth scrolling for anchor links
  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    closeMenu();
    
    if (location !== '/') {
      // If we're not on the home page, navigate there first then scroll
      window.location.href = `/#${sectionId}`;
    } else {
      // We're already on the home page, just scroll
      scrollToSection(sectionId);
    }
    
    setActiveSection(sectionId);
  };

  // Handle scroll event to add/remove shadow and update active section
  useEffect(() => {
    const handleScroll = () => {
      // Add/remove shadow
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
      
      // Update active section based on scroll position
      if (location === '/') {
        const sections = [
          'home', 
          'about', 
          'skills', 
          'projects', 
          'education', 
          'blog', 
          'contact'
        ];
        
        for (const section of sections) {
          const element = document.getElementById(section);
          if (element) {
            const rect = element.getBoundingClientRect();
            const offset = 100; // Adjust this value as needed
            
            if (rect.top <= offset && rect.bottom >= offset) {
              setActiveSection(section);
              break;
            }
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location]);

  return (
    <header className={`sticky top-0 z-50 bg-background/80 backdrop-blur-sm border-b border-border transition-colors duration-200 ${
      isScrolled ? 'shadow-md' : ''
    }`}>
      <nav className="container mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-xl font-bold text-foreground flex items-center gap-2">
          {/* Light mode logo */}
          <img
            src={logoAnzer}
            alt="Anzer Logo"
            className="w-12 h-12 object-contain block dark:hidden"
          />
          {/* Dark mode logo */}
          <img
            src={logoAnzerWhite}
            alt="Anzer Logo White"
            className="w-12 h-12 object-contain hidden dark:block"
          />
          {/* <span>Anouar Zerrik</span> */}
        </Link>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-6">
          <a 
            href="#home" 
            className={`text-muted-foreground hover:text-primary font-medium transition-colors ${
              isActive('home') ? 'text-primary' : ''
            }`}
            onClick={(e) => handleNavClick(e, 'home')}
          >
            Home
          </a>
          <a 
            href="#about" 
            className={`text-muted-foreground hover:text-primary font-medium transition-colors ${
              isActive('about') ? 'text-primary' : ''
            }`}
            onClick={(e) => handleNavClick(e, 'about')}
          >
            About
          </a>
          <a 
            href="#skills" 
            className={`text-muted-foreground hover:text-primary font-medium transition-colors ${
              isActive('skills') ? 'text-primary' : ''
            }`}
            onClick={(e) => handleNavClick(e, 'skills')}
          >
            Skills
          </a>
          <a 
            href="#projects" 
            className={`text-muted-foreground hover:text-primary font-medium transition-colors ${
              isActive('projects') ? 'text-primary' : ''
            }`}
            onClick={(e) => handleNavClick(e, 'projects')}
          >
            Projects
          </a>
          <a 
            href="#education" 
            className={`text-muted-foreground hover:text-primary font-medium transition-colors ${
              isActive('education') ? 'text-primary' : ''
            }`}
            onClick={(e) => handleNavClick(e, 'education')}
          >
            Education
          </a>
          <a 
            href="#blog" 
            className={`text-muted-foreground hover:text-primary font-medium transition-colors ${
              isActive('blog') ? 'text-primary' : ''
            }`}
            onClick={(e) => handleNavClick(e, 'blog')}
          >
            Blog
          </a>
          <a 
            href="#contact" 
            className={`text-muted-foreground hover:text-primary font-medium transition-colors ${
              isActive('contact') ? 'text-primary' : ''
            }`}
            onClick={(e) => handleNavClick(e, 'contact')}
          >
            Contact
          </a>
          
          {/* Theme Toggle Button */}
          <ThemeToggle />
        </div>
        
        {/* Mobile Menu Button */}
        <div className="flex items-center md:hidden">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            className="ml-2"
            aria-label="Toggle menu"
            onClick={toggleMenu}
          >
            {isOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </Button>
        </div>
      </nav>
      
      {/* Mobile Menu */}
      <div className={`md:hidden px-4 py-3 bg-background border-b border-border transition-all duration-200 ${
        isOpen ? 'block' : 'hidden'
      }`}>
        <div className="flex flex-col space-y-3">
          <a 
            href="#home" 
            className={`text-muted-foreground hover:text-primary font-medium py-2 transition-colors ${
              isActive('home') ? 'text-primary' : ''
            }`}
            onClick={(e) => handleNavClick(e, 'home')}
          >
            Home
          </a>
          <a 
            href="#about" 
            className={`text-muted-foreground hover:text-primary font-medium py-2 transition-colors ${
              isActive('about') ? 'text-primary' : ''
            }`}
            onClick={(e) => handleNavClick(e, 'about')}
          >
            About
          </a>
          <a 
            href="#skills" 
            className={`text-muted-foreground hover:text-primary font-medium py-2 transition-colors ${
              isActive('skills') ? 'text-primary' : ''
            }`}
            onClick={(e) => handleNavClick(e, 'skills')}
          >
            Skills
          </a>
          <a 
            href="#projects" 
            className={`text-muted-foreground hover:text-primary font-medium py-2 transition-colors ${
              isActive('projects') ? 'text-primary' : ''
            }`}
            onClick={(e) => handleNavClick(e, 'projects')}
          >
            Projects
          </a>
          <a 
            href="#education" 
            className={`text-muted-foreground hover:text-primary font-medium py-2 transition-colors ${
              isActive('education') ? 'text-primary' : ''
            }`}
            onClick={(e) => handleNavClick(e, 'education')}
          >
            Education
          </a>
          <a 
            href="#blog" 
            className={`text-muted-foreground hover:text-primary font-medium py-2 transition-colors ${
              isActive('blog') ? 'text-primary' : ''
            }`}
            onClick={(e) => handleNavClick(e, 'blog')}
          >
            Blog
          </a>
          <a 
            href="#contact" 
            className={`text-muted-foreground hover:text-primary font-medium py-2 transition-colors ${
              isActive('contact') ? 'text-primary' : ''
            }`}
            onClick={(e) => handleNavClick(e, 'contact')}
          >
            Contact
          </a>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
