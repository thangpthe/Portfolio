import type { ReactNode } from "react";

export interface Skill {
  name: string;
  level: number;
  color: string;
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  link: string;
  image?: string;
}

export interface NavItem {
  id: string;
  label: string;
  icon: string;
}
