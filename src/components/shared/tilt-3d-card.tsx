"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface Tilt3DCardProps extends React.HTMLAttributes<HTMLDivElement> {
  maxTilt?: number;
  glare?: boolean;
  children: React.ReactNode;
}

/**
 * Tactile 3D perspective card with live specular glass glare tracking pointer movement.
 * Automatically degrades to flat static elevation when prefers-reduced-motion is enabled.
 */
export function Tilt3DCard({
  maxTilt = 6.5,
  glare = true,
  className,
  children,
  ...props
}: Tilt3DCardProps) {
  const ref = React.useRef<HTMLDivElement | null>(null);
  const glareRef = React.useRef<HTMLDivElement | null>(null);
  const reducedRef = React.useRef(false);

  React.useEffect(() => {
    reducedRef.current =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
  }, []);

  function handleMove(e: React.MouseEvent<HTMLDivElement>) {
    if (reducedRef.current || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * maxTilt * 2;
    const rotX = (0.5 - py) * maxTilt * 2;

    ref.current.style.transform = `perspective(1100px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) translateZ(6px)`;

    if (glare && glareRef.current) {
      glareRef.current.style.opacity = "1";
      glareRef.current.style.background = `radial-gradient(circle 220px at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255,255,255,0.28), rgba(56,189,248,0.08) 45%, transparent 72%)`;
    }
  }

  function handleLeave() {
    if (!ref.current) return;
    ref.current.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg) translateZ(0px)";
    if (glareRef.current) {
      glareRef.current.style.opacity = "0";
    }
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transformStyle: "preserve-3d",
        transition: "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)",
        willChange: "transform",
      }}
      className={cn("relative rounded-2xl", className)}
      {...props}
    >
      {children}
      {glare && (
        <div
          ref={glareRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300"
        />
      )}
    </div>
  );
}
