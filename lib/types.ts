import type { NextPage } from "next";

export interface IconProps {
  size?: number;
  className?: string;
}

export interface AnimationConfig {
  duration?: number;
  delay?: number;
  repeat?: boolean;
}

export interface Section {
  id: string;
  title: string;
  description: string;
}
