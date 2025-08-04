import React from "react";
import { Timeline } from "@/components/ui/timeline";
import { educationTimeline } from "@/data/education";

export function TimelineDemo() {
  // Transform education data to match Timeline component format
  const timelineData = educationTimeline.map(item => ({
    title: item.period,
    content: (
      <div>
        <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-8">
          {item.degree} at {item.institution}, {item.location}
        </p>
        <p className="text-neutral-800 dark:text-neutral-200 text-xs md:text-sm font-normal mb-8">
          {item.description}
        </p>
        {item.achievements && (
          <div className="mb-8">
            <div className="font-medium mb-2">Key Achievements:</div>
            {item.achievements.map((achievement, i) => (
              <div key={i} className="flex gap-2 items-center text-neutral-700 dark:text-neutral-300 text-xs md:text-sm">
                ✅ {achievement}
              </div>
            ))}
          </div>
        )}
        <div className="grid grid-cols-2 gap-4">
          <img
            src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=1000"
            alt="Education"
            className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
          />
          <img
            src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?q=80&w=1000"
            alt="Education"
            className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
          />
        </div>
      </div>
    ),
  }));

  return (
    <div className="min-h-screen w-full">
      <div className="absolute top-0 left-0 w-full">
        <Timeline
          data={timelineData}
          title="Education Timeline"
          subtitle="My academic journey and qualifications"
        />
      </div>
    </div>
  );
}
