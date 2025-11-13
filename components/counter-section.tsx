"use client";

import { useEffect, useRef, useState } from "react";
import { Card } from "@/components/ui/card";
import {
  Users,
  Globe,
  Award,
  TrendingUp,
  Building2,
  Clock,
} from "lucide-react";

interface Counter {
  icon: React.ReactNode;
  end: number;
  label: string;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

function AnimatedCounter({
  end,
  suffix = "",
  prefix = "",
  duration = 2000,
}: {
  end: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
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
    const startValue = 0;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);

      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentCount = Math.floor(easeOutQuart * (end - startValue));

      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible, end, duration]);

  return (
    <span ref={countRef} className="tabular-nums">
      {prefix}
      {count.toLocaleString()}
      {suffix}
    </span>
  );
}

export function CounterSection() {
  const counters: Counter[] = [
    {
      icon: <Users className="w-8 h-8" />,
      end: 500,
      suffix: "+",
      label: "Happy Clients",
    },
    {
      icon: <Building2 className="w-8 h-8" />,
      end: 1200,
      suffix: "+",
      label: "Projects Completed",
    },
    {
      icon: <Globe className="w-8 h-8" />,
      end: 15,
      suffix: "+",
      label: "Countries Served",
    },
    {
      icon: <Clock className="w-8 h-8" />,
      end: 50000,
      suffix: "+",
      label: "Hours of Expertise",
    },
    {
      icon: <Award className="w-8 h-8" />,
      end: 98,
      suffix: "%",
      label: "Client Satisfaction",
    },
    {
      icon: <TrendingUp className="w-8 h-8" />,
      end: 10,
      suffix: "+",
      label: "Years Experience",
    },
  ];

  return (
    <section className="py-20 gradient-indigo text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-72 h-72 bg-white rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our Impact in Numbers
          </h2>
          <p className="text-xl text-indigo-100 max-w-2xl mx-auto">
            Delivering excellence and creating meaningful impact across the
            globe
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-7xl mx-auto">
          {counters.map((counter, index) => (
            <Card
              key={index}
              className="bg-white/10 backdrop-blur-md border-white/20 p-6 text-center hover:bg-white/20 transition-all hover:scale-105 hover:shadow-2xl"
            >
              <div className="flex justify-center mb-4 text-indigo-300">
                {counter.icon}
              </div>
              <div className="text-4xl font-bold mb-2">
                <AnimatedCounter
                  end={counter.end}
                  suffix={counter.suffix}
                  prefix={counter.prefix}
                />
              </div>
              <div className="text-sm text-indigo-100 font-medium">
                {counter.label}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}