import React from 'react';
import { educationTimeline } from '@/data/education';
import { Timeline } from '@/components/ui/timeline';
import { GraduationCap } from 'lucide-react';
import { motion } from 'framer-motion';

const Education = () => {
  // Transform education data to match Timeline component format
  const timelineData = educationTimeline.map(item => ({
    title: item.period,
    content: (
      <div className="p-4 md:p-6 bg-card/50 rounded-xl shadow-md border border-border/50 hover:border-primary/30 hover:shadow-lg transition-all duration-300">
        <h3 className="text-xl md:text-2xl lg:text-3xl font-bold text-foreground mb-3 bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/80">
          {item.degree}
        </h3>
        {item.specialization && (
          <h4 className="text-lg md:text-xl font-semibold text-primary mb-4">
            {item.specialization}
          </h4>
        )}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="text-base md:text-lg font-medium text-foreground">
            {item.institution}
          </span>
          <span className="text-muted-foreground">•</span>
          <span className="text-muted-foreground">
            {item.location}
          </span>
        </div>
        <p className="text-muted-foreground text-sm md:text-base mb-6 leading-relaxed">
          {item.description}
        </p>
        {item.achievements && (
          <div className="mt-4 bg-muted/30 p-3 md:p-4 rounded-lg">
            <h5 className="font-semibold text-foreground mb-3">Key Achievements</h5>
            <div className="grid gap-2">
              {item.achievements.map((achievement, i) => (
                <div key={i} className="flex gap-2 items-start">
                  <span className="text-primary mt-0.5 flex-shrink-0">✓</span>
                  <span className="text-muted-foreground text-sm md:text-base">{achievement}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    ),
  }));

  return (
    <section id="education" className="relative py-10">
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center mb-16"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3, delay: 0.2 }}
            className="rounded-full bg-primary/10 px-4 py-1.5 text-sm font-medium text-primary mb-4 flex items-center gap-2"
          >
            <GraduationCap className="h-4 w-4" />
            Academic Background
          </motion.div>
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-4xl md:text-5xl font-bold mb-4 text-center relative bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/70"
          >
            Education
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto text-center mt-6"
          >
            My academic journey and qualifications
          </motion.p>
          <motion.div
            initial={{ opacity: 0, width: 0 }}
            animate={{ opacity: 1, width: "auto" }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex items-center justify-center mt-6"
          >
            <div className="w-10 h-0.5 bg-primary/30"></div>
            <div className="w-20 h-0.5 bg-primary mx-2"></div>
            <div className="w-10 h-0.5 bg-primary/30"></div>
          </motion.div>
        </motion.div>
      </div>

      <Timeline
        data={timelineData}
      />
    </section>
  );
};

export default Education;
