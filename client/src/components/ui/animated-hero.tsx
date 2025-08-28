import { useEffect, useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

function Hero() {
  const [titleNumber, setTitleNumber] = useState(0);
  const titles = useMemo(
    () => ["Big Data", "Cloud Computing", "Machine Learning", "Data Engineering", "Web Development"],
    []
  );

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (titleNumber === titles.length - 1) {
        setTitleNumber(0);
      } else {
        setTitleNumber(titleNumber + 1);
      }
    }, 2000);
    return () => clearTimeout(timeoutId);
  }, [titleNumber, titles]);

  return (
    <div className="w-full relative flex-1">
      <div className="container mx-auto px-4 md:px-6 relative z-10 h-full flex items-center">
        <div className="flex gap-5 md:gap-6 lg:gap-8 py-8 md:py-10 lg:py-12 items-center justify-center flex-col w-full">
          <div>
            <span className="inline-block text-primary font-semibold text-lg md:text-xl text-center">
              Hello, I'm
            </span>
          </div>
          <div className="flex gap-3 md:gap-4 flex-col">
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl max-w-2xl tracking-tighter text-center font-bold">
              <span className="text-foreground block mb-1">Anouar Zerrik</span>
              <p className="text-base sm:text-lg md:text-xl leading-relaxed tracking-tight text-muted-foreground max-w-2xl text-center mx-auto mt-2">
                I'm Specializing in
              </p>
              <span className="relative flex w-full justify-center overflow-hidden text-center h-17 sm:h-16 md:h-20 mb-6 mt-3">
                &nbsp;
                {titles.map((title, index) => (
                  <motion.span
                    key={index}
                    className="absolute font-normal text-foreground border-b-0 border-primary pb-2 px-5"
                    initial={{ opacity: 0, y: -100 }}
                    transition={{ type: "spring", stiffness: 40, damping: 15 }}
                    animate={
                      titleNumber === index
                        ? {
                          y: 0,
                          opacity: 1,
                        }
                        : {
                          y: titleNumber > index ? -150 : 150,
                          opacity: 0,
                        }
                    }
                  >
                    {title}
                  </motion.span>
                ))}
              </span>
            </h1>

            <p className="text-base sm:text-lg md:text-xl leading-relaxed tracking-tight text-muted-foreground max-w-2xl text-center mx-auto mt-2">
              As a technology enthusiast, I thrive at the intersection of data and innovation.
              My work focuses on creating scalable solutions that transform raw information into
              actionable insights and powerful applications.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 w-full max-w-xs sm:max-w-none justify-center">
            <a href="#projects" onClick={(e) => { e.preventDefault(); document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' }); }}>
              <Button size="lg" className="gap-2 w-full sm:w-auto" variant="outline">
                View My Projects <ArrowRight className="w-4 h-4" />
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function HeroDemo() {
  return (
    <div className="block">
      <Hero />
    </div>
  );
}

export { Hero, HeroDemo };
