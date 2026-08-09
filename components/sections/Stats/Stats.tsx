"use client";

import { useEffect, useRef, useState } from "react";
import { stats } from "@/data/content";
import { Icon } from "@/components/ui";
import { useScrollReveal } from "@/hooks";
import { cn, parseNum, formatNum } from "@/lib/utils";
import type { IconName } from "@/types";

function CountUp({ target, active }: { target: string; active: boolean }) {
  const raw = parseNum(target);
  const [display, setDisplay] = useState(0);
  const started = useRef(false);

  useEffect(() => {
    if (!active || started.current) return;
    started.current = true;
    const duration = 1800;
    const steps = 60;
    const increment = raw / steps;
    let current = 0;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      current = Math.min(current + increment, raw);
      setDisplay(Math.round(current));
      if (step >= steps) clearInterval(timer);
    }, duration / steps);
    return () => clearInterval(timer);
  }, [active, raw]);

  return <>{formatNum(display)}</>;
}

export function Stats() {
  const left = useScrollReveal<HTMLDivElement>({ threshold: 0.2 });
  const right = useScrollReveal<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section className="bg-soft py-12">
      <div className="container-page grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
        <div ref={left.ref} className={cn("reveal-left", left.visible && "visible")}>
          <h2 className="section-title">
            {stats.title[0]}
            <br />
            <span className="text-brand">{stats.title[1]}</span>
          </h2>
          <p className="mt-3 text-[16px] text-[#181818]">{stats.description}</p>
        </div>

        <div ref={right.ref} className="stagger grid grid-cols-2 gap-x-12 gap-y-9">
          {stats.items.map((item) => (
            <div
              key={item.label}
              className={cn("reveal flex items-center gap-4", right.visible && "visible")}
            >
              <div className="stat-icon shrink-0 rounded-full p-2 text-brand">
                <Icon name={item.icon as IconName} size={36} strokeWidth={1.7} />
              </div>
              <div>
                <div className="text-[28px] font-bold leading-none text-[#4d4d4d]">
                  <CountUp target={item.value} active={right.visible} />
                </div>
                <div className="mt-1 text-[15px] text-[#717171]">{item.label}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
