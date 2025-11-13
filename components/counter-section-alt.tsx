"use client";

import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";

interface Counter {
  end: number;
  label: string;
  description: string;
  suffix?: string;
  prefix?: string;
}

function AnimatedCounter({
  end,
  suffix = "",
  prefix = "",
}: {
  end: number;
  suffix?: string;
  prefix?: string;
}) {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    let startTime: number | null = null;
    const duration = 2000;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);

      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentCount = Math.floor(easeOutQuart * end);

      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, end]);

  return (
    <span ref={countRef} className="tabular-nums">
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export function CounterSectionAlt() {
  const counters: Counter[] = [
    {
      end: 500,
      suffix: "+",
      label: "Happy Clients",
      description: "Organizations trust us worldwide",
    },
    {
      end: 1200,
      suffix: "+",
      label: "Projects Delivered",
      description: "Successful implementations",
    },
    {
      end: 98,
      suffix: "%",
      label: "Client Satisfaction",
      description: "Exceptional service quality",
    },
    {
      end: 50000,
      suffix: "+",
      label: "Expert Hours",
      description: "Of dedicated professional service",
    },
  ];

  return (
    <section className="py-15 bg-gradient-to-br from-indigo-50 to-purple-50 text-[#E1542E]">
      <div className="container mx-auto px-2">
         <div className="text-center mb-12">
          <h2 className="text-4xl md:text-4xl font-bold mb-4 text-[#2e2a72]">
            Our Impact in Numbers
          </h2>
          <p className="text-xl text-gray-600  max-w-3xl mx-auto">
            Delivering excellence and creating meaningful impact across the
            globe
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {counters.map((counter, index) => (
            <div
              key={index}
              className="text-center p-8 rounded-2xl bg-white/10 backdrop-blur-md border border-white/20 hover:bg-white/20 transition-all hover:scale-105"
            >
              <div className="text-4xl font-bold mb-2">
                <AnimatedCounter
                  end={counter.end}
                  suffix={counter.suffix}
                  prefix={counter.prefix}
                />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-gray-900">
                {counter.label}
              </h3>
              <p className="text-gray-600 font-medium text-sm">
                {counter.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}