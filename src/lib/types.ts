import type { LucideIcon } from "lucide-react";

export type NavItem = {
  title: string;
  href: string;
  icon: LucideIcon;
  label?: string;
};

export type Resource = {
  title: string;
  description: string;
  imageUrl: string;
  dataAiHint: string;
  category: string;
  href: string;
};

export type Activity = {
  id: string;
  title: string;
  description: string;
  completed: boolean;
};

export type Badge = {
  id: string;
  name: string;
  description: string;
  icon: LucideIcon;
};
