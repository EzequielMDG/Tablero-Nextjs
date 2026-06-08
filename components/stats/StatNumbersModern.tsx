"use client";

import {
  RocketLaunchIcon,
  UsersIcon,
  ClockCountdownIcon,
  CheckCircleIcon,
} from "@phosphor-icons/react";

type Stat = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
  icon: React.ElementType;
};

export default function StatNumbersModern() {
  const stats: Stat[] = [
    {
      value: 240,
      label: "Projects completed",
      icon: RocketLaunchIcon,
    },
    {
      value: 75,
      label: "Team members",
      icon: UsersIcon,
    },
    {
      value: 21,
      suffix: "+",
      label: "Years of experience",
      icon: ClockCountdownIcon,
    },
    {
      value: 98,
      suffix: "%",
      label: "Success rate",
      icon: CheckCircleIcon,
    },
  ];

  return (
    <section className="relative">
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
        
        <div
          data-animation="fadeInUp"
          data-delay="0.15"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12"
        >
          {stats.map((stat, i) => {
            const Icon = stat.icon;

            return (
              <div
                key={i}
                className="flex flex-col gap-4"
              >

                {/* Content */}
                <div>
                  <h3
                    className="text-4xl lg:text-5xl font-semibold pb-4 mb-4 border-b border-zinc-200 dark:border-zinc-800 tracking-tight"
                    data-countup={stat.value}
                    {...(stat.prefix && { "data-prefix": stat.prefix })}
                    {...(stat.suffix && { "data-suffix": stat.suffix })}
                  ></h3>

                  <p className="flex items-center gap-2">
                   <Icon size={16} weight="light" /> {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}