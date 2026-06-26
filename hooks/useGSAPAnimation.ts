"use client";

import { useEffect } from "react";
import gsap from "gsap";

export function useGSAPAnimation(selector: string, config: gsap.TweenVars) {
  useEffect(() => {
    const elements = document.querySelectorAll(selector);
    if (elements.length === 0) return;

    gsap.to(elements, config);

    return () => {
      gsap.killTweensOf(elements);
    };
  }, [selector, config]);
}
