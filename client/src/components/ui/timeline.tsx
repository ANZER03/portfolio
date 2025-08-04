"use client";
import {
  useMotionValueEvent,
  useScroll,
  useTransform,
  motion,
} from "framer-motion";
import React, { useEffect, useRef, useState } from "react";

interface TimelineEntry {
  title: string;
  content: React.ReactNode;
}

interface TimelineProps {
  data: TimelineEntry[];
  title?: string;
  subtitle?: string;
}

export const Timeline = ({ data, title, subtitle }: TimelineProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [ref]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div
      className="w-full bg-background font-sans md:px-10"
      ref={containerRef}
    >
      {(title || subtitle) && (
        <div className="max-w-7xl mx-auto py-20 px-4 md:px-8 lg:px-10">
          {title && (
            <h2 className="text-lg md:text-4xl mb-4 text-foreground max-w-4xl font-bold">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="text-muted-foreground text-sm md:text-base max-w-xl">
              {subtitle}
            </p>
          )}
        </div>
      )}

      <div ref={ref} className="relative max-w-7xl mx-auto pb-20 px-2 md:px-0">
        {data.map((item, index) => (
          <div
            key={index}
            className="flex justify-start pt-12 md:pt-32 md:gap-10 mb-8 md:mb-0"
          >
            <div className="sticky flex flex-col md:flex-row z-40 items-center top-20 md:top-40 self-start max-w-xs lg:max-w-sm md:w-full">
              <div className="h-10 md:h-12 absolute left-3 md:left-3 w-10 md:w-12 rounded-full bg-background shadow-md flex items-center justify-center border border-border">
                <div className="h-5 md:h-6 w-5 md:w-6 rounded-full bg-primary/20 border-2 border-primary flex items-center justify-center">
                  <div className="h-1.5 md:h-2 w-1.5 md:w-2 rounded-full bg-primary" />
                </div>
              </div>
              <h3 className="hidden md:block text-xl md:pl-20 md:text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60">
                {item.title}
              </h3>
            </div>

            <div className="relative pl-16 md:pl-20 pr-2 md:pr-4 w-full max-w-3xl">
              <h3 className="md:hidden block text-xl mb-3 text-left font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-primary/60">
                {item.title}
              </h3>
              <div className="transform transition-all duration-300 hover:translate-y-[-5px]">
                {item.content}
              </div>
            </div>
          </div>
        ))}
        <div
          style={{
            height: height + "px",
          }}
          className="absolute left-[14px] md:left-8 top-0 overflow-hidden w-[3px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-border to-transparent to-[99%]  [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] "
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0 w-[3px] bg-gradient-to-t from-primary via-primary/70 to-transparent from-[0%] via-[10%] rounded-full"
          />
        </div>
      </div>
    </div>
  );
};
