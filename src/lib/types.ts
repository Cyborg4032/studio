
import type { LucideIcon } from "lucide-react";
import type { GenerateJournalReflectionOutput } from "@/ai/flows/generate-journal-reflection";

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

export type CommunityGroup = {
  id: string;
  name: string;
  description: string;
  memberCount: number;
  tags: string[];
};

export type Professional = {
  id: string;
  name: string;
  title: string;
  specialties: string[];
  bio: string;
  imageUrl: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  joinDate: string;
  status: 'Active' | 'Suspended';
};

export type JournalEntry = {
    id: string;
    date: string;
    text: string;
    reflection: GenerateJournalReflectionOutput | null;
}

    