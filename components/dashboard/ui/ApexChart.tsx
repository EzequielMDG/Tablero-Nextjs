"use client";
import { useEffect, useRef } from "react";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
type ApexOptions = Record<string, any>;

type Props = {
  options: ApexOptions;
  className?: string;
};

export default function ApexChart({ options, className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const chartRef = useRef<any>(null);

  useEffect(() => {
    if (!ref.current) return;

    import("apexcharts").then(({ default: ApexCharts }) => {
      if (chartRef.current) {
        chartRef.current.destroy();
      }
      const chart = new ApexCharts(ref.current!, options);
      chart.render();
      chartRef.current = chart;
    });

    return () => {
      chartRef.current?.destroy();
      chartRef.current = null;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return <div ref={ref} className={className} />;
}
