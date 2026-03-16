"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

interface BounceCardsProps {
  className?: string;
  images?: string[];
  containerWidth?: number;
  containerHeight?: number;
  animationDelay?: number;
  animationStagger?: number;
  easeType?: string;
  transformStyles?: string[];
  enableHover?: boolean;
  scrollTriggerEl?: Element | null;
}

export default function BounceCards({
  className = "",
  images = [],
  containerWidth = 500,
  containerHeight = 500,
  animationDelay = 0.3,
  animationStagger = 0.08,
  easeType = "elastic.out(1, 0.8)",
  transformStyles = [
    "rotate(10deg) translate(-170px)",
    "rotate(5deg) translate(-85px)",
    "rotate(-3deg)",
    "rotate(-10deg) translate(85px)",
    "rotate(2deg) translate(170px)",
  ],
  enableHover = true,
  scrollTriggerEl,
}: BounceCardsProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const trigger = scrollTriggerEl ?? containerRef.current;
      gsap.fromTo(
        ".bc-card",
        { scale: 0 },
        {
          scale: 1,
          stagger: animationStagger,
          ease: easeType,
          delay: animationDelay,
          scrollTrigger: { trigger, start: "top 75%" },
        }
      );
    }, containerRef);
    return () => ctx.revert();
  }, [animationDelay, animationStagger, easeType, scrollTriggerEl]);

  const getNoRotationTransform = (t: string) =>
    /rotate\([\s\S]*?\)/.test(t)
      ? t.replace(/rotate\([\s\S]*?\)/, "rotate(0deg)")
      : t === "none" ? "rotate(0deg)" : `${t} rotate(0deg)`;

  const getPushedTransform = (base: string, offsetX: number) => {
    const m = base.match(/translate\(([-0-9.]+)px\)/);
    if (m) {
      const newX = parseFloat(m[1]) + offsetX;
      return base.replace(/translate\(([-0-9.]+)px\)/, `translate(${newX}px)`);
    }
    return base === "none" ? `translate(${offsetX}px)` : `${base} translate(${offsetX}px)`;
  };

  const pushSiblings = (hoveredIdx: number) => {
    if (!enableHover || !containerRef.current) return;
    const q = gsap.utils.selector(containerRef);
    images.forEach((_, i) => {
      const sel = q(`.bc-card-${i}`);
      gsap.killTweensOf(sel);
      const base = transformStyles[i] || "none";
      if (i === hoveredIdx) {
        gsap.to(sel, { transform: getNoRotationTransform(base), duration: 0.4, ease: "back.out(1.4)", overwrite: "auto" });
      } else {
        const offsetX = i < hoveredIdx ? -160 : 160;
        gsap.to(sel, {
          transform: getPushedTransform(base, offsetX),
          duration: 0.4, ease: "back.out(1.4)",
          delay: Math.abs(hoveredIdx - i) * 0.05,
          overwrite: "auto",
        });
      }
    });
  };

  const resetSiblings = () => {
    if (!enableHover || !containerRef.current) return;
    const q = gsap.utils.selector(containerRef);
    images.forEach((_, i) => {
      const sel = q(`.bc-card-${i}`);
      gsap.killTweensOf(sel);
      gsap.to(sel, { transform: transformStyles[i] || "none", duration: 0.4, ease: "back.out(1.4)", overwrite: "auto" });
    });
  };

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", width: containerWidth, height: containerHeight }}
    >
      {images.map((src, idx) => (
        <div
          key={idx}
          className={`bc-card bc-card-${idx}`}
          style={{
            position: "absolute",
            width: 220,
            aspectRatio: "1",
            border: "6px solid rgba(245,245,240,0.12)",
            borderRadius: 20,
            overflow: "hidden",
            boxShadow: "0 8px 40px rgba(0,0,0,0.55)",
            transform: transformStyles[idx] || "none",
            cursor: enableHover ? "pointer" : "default",
          }}
          onMouseEnter={() => pushSiblings(idx)}
          onMouseLeave={resetSiblings}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt={`area-${idx}`} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block", filter: "grayscale(20%) contrast(1.05)" }} />
        </div>
      ))}
    </div>
  );
}
