import { useEffect, useRef } from 'react';
import { useTheme } from '@/components/theme-provider';
import { debounce } from '@/lib/utils';

interface ParticlesProps {
  className?: string;
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  color: string;
}

const ParticlesBackground: React.FC<ParticlesProps> = ({ className }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();
  const particlesRef = useRef<Particle[]>([]);
  const animationRef = useRef<number | null>(null);

  // Create particles
  const createParticles = (numParticles: number) => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const width = canvas.width;
    const height = canvas.height;
    
    const newParticles: Particle[] = [];
    
    for (let i = 0; i < numParticles; i++) {
      const size = Math.random() * 3 + 1;
      
      // For primary colors - blues
      const hue = Math.floor(Math.random() * 60) + 200; // 200-260 range
      const saturation = Math.floor(Math.random() * 20) + 70; // 70-90%
      const lightness = theme === 'dark' 
        ? Math.floor(Math.random() * 20) + 30 // darker for dark mode
        : Math.floor(Math.random() * 20) + 70; // lighter for light mode
      
      newParticles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size,
        speedX: (Math.random() - 0.5) * 0.1,
        speedY: (Math.random() - 0.5) * 0.1,
        color: `hsl(${hue}, ${saturation}%, ${lightness}%)`
      });
    }
    
    particlesRef.current = newParticles;
  };

  // Animate particles
  const animateParticles = () => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    particlesRef.current.forEach(particle => {
      // Update position
      particle.x += particle.speedX;
      particle.y += particle.speedY;
      
      // Bounce off edges
      if (particle.x < 0 || particle.x > canvas.width) {
        particle.speedX *= -1;
      }
      
      if (particle.y < 0 || particle.y > canvas.height) {
        particle.speedY *= -1;
      }
      
      // Draw particle
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fillStyle = particle.color;
      ctx.fill();
    });
    
    animationRef.current = requestAnimationFrame(animateParticles);
  };

  // Resize canvas to match window size
  const handleResize = debounce(() => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const container = canvas.parentElement;
    if (!container) return;
    
    canvas.width = container.clientWidth;
    canvas.height = container.clientHeight;
    
    // Recalculate particles for new dimensions
    const numParticles = Math.min(
      Math.floor(canvas.width * canvas.height / 10000),
      50
    );
    createParticles(numParticles);
  }, 200);

  useEffect(() => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    
    // Set canvas dimensions
    handleResize();
    
    // Start animation
    animateParticles();
    
    // Add resize listener
    window.addEventListener('resize', handleResize);
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Update particles when theme changes
  useEffect(() => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const numParticles = Math.min(
      Math.floor(canvas.width * canvas.height / 10000),
      50
    );
    createParticles(numParticles);
  }, [theme]);

  return (
    <canvas 
      ref={canvasRef} 
      className={`absolute inset-0 w-full h-full -z-10 opacity-50 ${className || ''}`}
      aria-hidden="true"
    />
  );
};

export default ParticlesBackground;
