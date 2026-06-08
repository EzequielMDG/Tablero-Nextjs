"use client";

type Stat = {
  value: number;
  prefix?: string;
  suffix?: string;
  label: string;
};

export default function StatsNumberDefault() {
  const stats: Stat[] = [
    {
      value: 650,
      prefix: "$",
      suffix: "K",
      label: "Revenue Generated",
    },
    {
      value: 1250,
      suffix: "+",
      label: "Happy Clients",
    },
    {
      value: 21,
      suffix: "+",
      label: "Years Experience",
    },
    {
      value: 98,
      suffix: "%",
      label: "Success Rate",
    },
  ];

  return (
    <section className="relative bg-cover bg-no-repeat" style={{backgroundImage: "url('/images/backgrounds/bg4.jpg')"}}>
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-16 lg:py-24">
        <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 text-center">
          {stats.map((stat, i) => (
            <div key={i}>
              <h3
                className="text-4xl lg:text-5xl font-semibold text-white"
                data-countup={stat.value}
                {...(stat.prefix && { "data-prefix": stat.prefix })}
                {...(stat.suffix && { "data-suffix": stat.suffix })}
              >
                
              </h3>
              <p className="mt-3 text-white/75">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}