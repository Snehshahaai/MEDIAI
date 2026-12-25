"use client";

import * as React from "react";
import dynamic from "next/dynamic";

const Hero3DScene = dynamic(() => import("@/components/landing/hero-3d-scene"), {
  ssr: false,
  loading: () => null,
});

class Hero3DErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export function Hero3DBackdrop() {
  return (
    <Hero3DErrorBoundary>
      <Hero3DScene />
    </Hero3DErrorBoundary>
  );
}
