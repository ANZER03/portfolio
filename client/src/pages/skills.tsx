import { useEffect, useRef, useState } from 'react';
import {
  Code,
  Database,
  BarChart,
  Server,
  Brain,
  Plus,
  ChevronRight,
  Settings,
  Layers,
  GitBranch,
  Globe,
  TableProperties,
  LineChart,
  Workflow,
  Cpu,
  FileCode,
  CloudCog,
  Terminal,
  Bot,
  ArrowUpRight
} from 'lucide-react';
import { skillCategories } from '@/data/skills';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import { ProgressiveBlur } from '@/components/ui/progressive-blur';

// Icons mapping for skill categories
const CATEGORY_ICONS = {
  Code: Code,
  Database: Database,
  BarChart: BarChart,
  Server: Server,
  Brain: Brain,
  Plus: Plus
};

// Icons mapping for specific skill items
const SKILL_ICONS: Record<string, any> = {
  // Programming
  "Java": Cpu,
  "Python": FileCode,

  // Database
  "SQL": Database,
  "NoSQL": Database,
  "Query": TableProperties,

  // BI
  "Data Warehouse": Layers,
  "ETL": Workflow,
  "Data Analysis": LineChart,
  "Data Mining": Settings,

  // Big Data
  "Framework": Layers,
  "Processing": Cpu,
  "Streaming": LineChart,
  "Storage": Database,

  // ML & AI
  "ML Libraries": Brain,
  "LLM Frameworks": Bot,
  "Agent Frameworks": Settings,

  // Web
  "Frontend": Globe,
  "Backend": Server,
  "Version Control": GitBranch,

  // Additional
  "Workflow Automation": Workflow,
  "Web Scraping": Globe,
  "Cloud & DevOps": CloudCog
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState(skillCategories[0].id);
  const [hoverCategory, setHoverCategory] = useState<string | null>(null);
  const [showAllSkills, setShowAllSkills] = useState(false);

  // Map skill category icons to Lucide components
  const getIconComponent = (iconName: string) => {
    const IconComponent = CATEGORY_ICONS[iconName as keyof typeof CATEGORY_ICONS] || Code;
    return <IconComponent className="h-6 w-6" />;
  };

  // Get icon for specific skill
  const getSkillIcon = (skillName: string) => {
    // Extract the part before the colon
    const mainPart = skillName.split(':')[0].trim();

    // Try to match the icon based on the main part or known prefixes
    for (const [key, Icon] of Object.entries(SKILL_ICONS)) {
      if (mainPart.startsWith(key) || mainPart.includes(key)) {
        return <Icon className="h-5 w-5 flex-shrink-0" />;
      }
    }

    // Default icon if no match
    return <ChevronRight className="h-5 w-5 flex-shrink-0" />;
  };

  // Get active category data
  const activeCategoryData = skillCategories.find(cat => cat.id === activeCategory) || skillCategories[0];

  // Additional Expertise data
  const additionalExpertise = skillCategories.find(cat => cat.id === 'additional') || skillCategories[6];
  const isAdditionalActive = activeCategory === 'additional';

  return (
    <section id="skills" className="py-20 relative">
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
            <Settings className="h-4 w-4" />
            My Expertise
          </motion.div>
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-4xl md:text-5xl font-bold mb-4 text-center relative bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/70"
          >
            Technical Skills & Proficiency
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-lg text-muted-foreground max-w-2xl mx-auto text-center mt-6"
          >
            A showcase of my technical capabilities, expertise, and specialized knowledge areas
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

        {/* Skills tabs and content */}
        <div className="max-w-6xl mx-auto">
          {/* Category tabs */}
          <div className="flex gap-2 overflow-x-auto pb-4 md:pb-6 mb-8 snap-x scrollbar-thin scrollbar-thumb-muted-foreground/20 scrollbar-track-transparent">
            {skillCategories.map((category) => (
              <motion.button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                onMouseEnter={() => setHoverCategory(category.id)}
                onMouseLeave={() => setHoverCategory(null)}
                className={cn(
                  "flex items-center gap-2 px-4 py-3 rounded-xl border border-border whitespace-nowrap flex-shrink-0 snap-start transition-all duration-200",
                  (activeCategory === category.id)
                    ? "bg-primary text-primary-foreground shadow-lg shadow-primary/20"
                    : (hoverCategory === category.id)
                      ? "bg-primary/10 text-foreground"
                      : "bg-card text-muted-foreground hover:bg-muted"
                )}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: 0.1 * skillCategories.indexOf(category) }}
              >
                <span className={cn(
                  "transition-all duration-200",
                  (activeCategory === category.id) ? "text-primary-foreground" : "text-primary"
                )}>
                  {getIconComponent(category.icon)}
                </span>
                <span className="font-medium">{category.title}</span>
              </motion.button>
            ))}
          </div>

          {/* Active category content */}
          <div className="relative rounded-2xl border border-border bg-card p-1 overflow-hidden shadow-lg shadow-muted/5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="p-6 md:p-8"
              >
                <div className="flex items-center mb-8">
                  <div className="w-14 h-14 rounded-2xl border border-border bg-primary/10 flex items-center justify-center mr-5">
                    <span className="text-primary">
                      {getIconComponent(activeCategoryData.icon)}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{activeCategoryData.title}</h3>
                    <p className="text-muted-foreground mt-1 text-sm">
                      {activeCategoryData.id === 'programming' && "Core languages and frameworks I use"}
                      {activeCategoryData.id === 'databases' && "Database systems and query languages"}
                      {activeCategoryData.id === 'bi' && "Business intelligence and data analysis tools"}
                      {activeCategoryData.id === 'bigdata' && "Technologies for large-scale data processing"}
                      {activeCategoryData.id === 'ml' && "Machine learning and AI development tools"}
                      {activeCategoryData.id === 'web' && "Web development technologies and frameworks"}
                      {activeCategoryData.id === 'additional' && "Specialized tools and technologies I'm proficient with"}
                    </p>
                  </div>
                </div>

                <div className="mt-8">
                  {Array.isArray(activeCategoryData.skills) && activeCategoryData.skills.length > 0 &&
                   typeof activeCategoryData.skills[0] === 'object' ? (
                    // Grid for rated skills with modern progress indicators
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {(activeCategoryData.skills as { name: string; level: number }[]).map((skill, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: index * 0.1 }}
                          className="group relative bg-muted/50 p-4 rounded-xl border border-border"
                        >
                          <div className="flex justify-between items-center mb-3">
                            <div className="flex items-center gap-2">
                              <span className="p-1.5 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
                                {getSkillIcon(skill.name)}
                              </span>
                              <span className="text-foreground font-medium">{skill.name}</span>
                            </div>
                            <span className="text-sm text-primary font-mono">{skill.level}%</span>
                          </div>
                          <div className="h-3 w-full bg-background rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-gradient-to-r from-primary to-primary/70 rounded-full"
                              initial={{ width: 0 }}
                              animate={{ width: `${skill.level}%` }}
                              transition={{ duration: 1, ease: "easeOut", delay: 0.2 + index * 0.1 }}
                            />
                          </div>
                          <div
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/5 to-transparent
                                     opacity-0 group-hover:opacity-100 rounded-xl pointer-events-none"
                            style={{
                              transform: 'translateX(-100%)',
                              animation: 'shimmer 2s infinite',
                            }}
                          />
                        </motion.div>
                      ))}
                    </div>
                  ) : (
                    // Grid for non-rated skills as modern cards
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {(activeCategoryData.skills as string[]).map((skill, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.3, delay: index * 0.05 }}
                          className="relative bg-muted/50 hover:bg-muted rounded-xl p-5 overflow-hidden group transition-all duration-200 border border-border"
                          whileHover={{ y: -5 }}
                        >
                          <div className="relative z-10">
                            <div className="flex items-start gap-3">
                              <span className="p-1.5 rounded-lg bg-primary/10 text-primary mt-0.5 flex-shrink-0">
                                {getSkillIcon(skill)}
                              </span>
                              <div>
                                <p className="text-foreground font-medium">{skill}</p>
                                {/* Display subskills if the text has a colon */}
                                {skill.includes(':') && (
                                  <p className="text-xs text-muted-foreground mt-1">
                                    {skill.split(':')[1].trim()}
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                          <div className="absolute right-0 bottom-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                            <ProgressiveBlur
                              className="h-full w-full"
                              direction="right"
                              blurIntensity={0.2}
                              blurLayers={5}
                            />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Additional Expertise Section (Displayed when not active in tabs) */}
        {!isAdditionalActive && (
          <motion.div
            className="max-w-6xl mx-auto mt-16"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl border border-border bg-primary/10 flex items-center justify-center">
                  <Plus className="h-5 w-5 text-primary" />
                </div>
                <h3 className="text-xl font-bold">Additional Expertise</h3>
              </div>
              <button
                onClick={() => setActiveCategory('additional')}
                className="text-sm text-primary flex items-center gap-1 hover:underline"
              >
                View Details <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {(additionalExpertise.skills as string[]).map((skill, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: 0.1 + index * 0.1 }}
                  className="bg-muted/50 p-3 rounded-xl flex items-center gap-3 border border-border"
                  whileHover={{ x: 5 }}
                >
                  <span className="p-1.5 rounded-lg bg-primary/10 text-primary flex-shrink-0">
                    {getSkillIcon(skill)}
                  </span>
                  <span className="text-sm font-medium">{skill}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Add keyframe for shimmer effect */}
        <style>{`
          @keyframes shimmer {
            100% {
              transform: translateX(100%);
            }
          }
        `}</style>
      </div>
    </section>
  );
};

export default Skills;
