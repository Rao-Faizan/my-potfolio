"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";

/** Fades a block up once when it enters the viewport. Reduced motion: no movement. */
export function Reveal({
  children,
  delay = 0,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: "div" | "li" | "article" | "section";
}) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </M>
  );
}

/** Current time in Karachi, refreshed every 20 seconds. */
export function LocalTime({ timeZone }: { timeZone: string }) {
  const [t, setT] = useState<string | null>(null);
  useEffect(() => {
    const tick = () =>
      setT(new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone }));
    tick();
    const iv = window.setInterval(tick, 20_000);
    return () => window.clearInterval(iv);
  }, [timeZone]);
  return <time suppressHydrationWarning>{t ?? "--:--"}</time>;
}
