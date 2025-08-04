import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { InteractiveHoverButton } from "./interactive-hover-button";
import profileImage from '@/assets/images/id_img.jpg';
import { useState } from "react";
import { ProgressiveBlur } from "./progressive-blur";
import { motion } from "motion/react";

function AboutSection() {
  const [isHover, setIsHover] = useState(false);

  return (
    // Add min-h-screen, flex, and items-center for full height and vertical centering
    <div className="w-full min-h-screen flex items-center py-16 md:py-20 lg:py-2 relative">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Add justify-items-center to center content horizontally within grid cells */}
        <div className="grid grid-cols-1 gap-10 md:gap-12 lg:gap-2 items-center lg:grid-cols-2 justify-items-center">
          {/* Text Content Column */}
          {/* The text-center/lg:text-left classes will still control text alignment within this column */}
          <div className="flex flex-col gap-4 order-2 lg:order-1 text-center lg:text-left">
            <div className="flex justify-center lg:justify-start">
              <Badge variant="outline" className="mb-2">Computer Engineering</Badge>
            </div>
            <div className="flex flex-col gap-5">
              <h1 className="text-3xl md:text-4xl lg:text-5xl tracking-tighter font-bold relative mx-auto lg:mx-0 max-w-md">
                <span className="relative z-10">About Me</span>
                {/* Underline effect */}
                {/* <span className="absolute bottom-1 left-0 right-0 mx-auto lg:left-0 lg:mx-0 w-20 h-2 bg-primary/30 z-0"></span>  */}
              </h1>
              {/* Apply max-w-prose for better readability on large screens */}
              <p className="text-base md:text-lg lg:text-xl leading-relaxed tracking-tight text-muted-foreground max-w-md lg:max-w-prose mx-auto lg:mx-0">
                I'm a <span className="font-medium text-primary">Computer Engineering Master's student </span> 
                specializing in Big Data and Cloud Computing at ENSET, Mohammedia.
              </p>
              <p className="text-base md:text-lg leading-relaxed tracking-tight text-muted-foreground max-w-md lg:max-w-prose mx-auto lg:mx-0">
                My journey combines technical rigor with creative problem-solving, allowing me to build 
                efficient data systems and intuitive applications. I focus on optimizing data pipelines 
                and developing scalable solutions.
              </p>
            </div>
            <div className="flex justify-center lg:justify-start gap-4 mt-4">
              <a href="#contact" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }); }}>
                <InteractiveHoverButton text="Contact Me" />
              </a>
            </div>
          </div>

          {/* Image Column with only ProgressiveBlur effect */}
          <div className="relative overflow-hidden rounded-lg shadow-lg order-1 lg:order-2 w-full max-w-[300px] sm:max-w-[350px] lg:max-w-sm">
            <div 
              className="relative w-full h-full group overflow-hidden rounded-lg"
              onMouseEnter={() => setIsHover(true)}
              onMouseLeave={() => setIsHover(false)}
            > 
              <img 
                src={profileImage}
                alt="Anouar Zerrik"
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                onError={(e) => {
                  e.currentTarget.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='100' viewBox='0 0 24 24' fill='none' stroke='%23666' stroke-width='1' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z'%3E%3C/path%3E%3C/svg%3E";
                }}
              />
              
              {/* Progressive Blur Effect */}
              <ProgressiveBlur
                className="pointer-events-none absolute bottom-0 left-0 h-[60%] w-full"
                blurIntensity={0.3}
                animate={isHover ? 'visible' : 'hidden'}
                variants={{
                  hidden: { opacity: 0 },
                  visible: { opacity: 1 },
                }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              />
              
              {/* Enhanced Caption */}
              <motion.div
                className="absolute bottom-0 left-0 w-full"
                animate={isHover ? 'visible' : 'hidden'}
                variants={{
                  hidden: { opacity: 0, y: 10 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
              >
                <div className="flex flex-col items-start gap-0 px-4 py-3">
                  <h3 className="font-bold text-base text-white">Anouar Zerrik</h3>
                  <p className="text-sm text-zinc-200">Computer Engineering Student</p>
                  <div className="flex items-center gap-1 mt-1">
                    <span className="inline-block w-1.5 h-1.5 bg-white rounded-full"></span>
                    <span className="text-xs text-zinc-300">ENSET Mohammedia</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AboutSectionDemo() {
  return (
    <div className="block">
      <AboutSection />
    </div>
  );
}

export { AboutSection, AboutSectionDemo };