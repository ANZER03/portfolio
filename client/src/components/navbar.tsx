import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { ThemeToggle } from './theme-toggle';
import logoAnzer from '@/assets/images/logo-anzer.png';
import logoAnzerWhite from '@/assets/images/logo-anzer-white.png';

const items = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'services', label: 'Services' },
  { id: 'education', label: 'Education' },
  { id: 'blog', label: 'Blog' },
  { id: 'contact', label: 'Contact' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleMenu = () => setIsOpen((v) => !v);

  return (
    <header className="sticky top-0 z-50 bg-transparent">
      <div className="flex justify-center w-full py-4 px-4">
        <div className="flex items-center justify-between px-4 md:px-6 py-2.5 md:py-3 bg-card/90 dark:bg-card/80 backdrop-blur rounded-full shadow-lg w-full max-w-6xl relative z-10 border border-border">
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3">
            <img src={logoAnzer} alt="Logo" className="w-10 h-10 object-contain block dark:hidden" />
            <img src={logoAnzerWhite} alt="Logo Dark" className="w-10 h-10 object-contain hidden dark:block" />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            {items.map((item) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                whileHover={{ scale: 1.05 }}
              >
                <a
                  href={`#${item.id}`}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors font-medium"
                >
                  {item.label}
                </a>
              </motion.div>
            ))}
          </nav>

          {/* Desktop Theme Toggle */}
          <motion.div
            className="hidden md:block"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.2, delay: 0.1 }}
          >
            <ThemeToggle />
          </motion.div>

          {/* Mobile Controls */}
          <div className="md:hidden flex items-center gap-2">
            <ThemeToggle />
            <motion.button onClick={toggleMenu} whileTap={{ scale: 0.95 }} aria-label="Toggle menu">
              <Menu className="h-6 w-6" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="fixed inset-0 bg-background/95 backdrop-blur z-50 pt-24 px-6 md:hidden"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            <motion.button
              className="absolute top-6 right-6 p-2"
              onClick={toggleMenu}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              aria-label="Close menu"
            >
              <X className="h-6 w-6" />
            </motion.button>
            <div className="flex flex-col space-y-6">
              {items.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 + 0.1 }}
                  exit={{ opacity: 0, x: 20 }}
                >
                  <a
                    href={`#${item.id}`}
                    className="text-base font-medium"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </a>
                </motion.div>
              ))}
              <div className="pt-2">
                <ThemeToggle />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
