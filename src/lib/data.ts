import type { Resource, Activity, Badge } from "@/lib/types";
import { Award, Coffee, Zap } from "lucide-react";

export const resources: Resource[] = [
  {
    title: "Understanding Anxiety",
    description: "Learn about the symptoms, causes, and treatments for anxiety disorders.",
    imageUrl: "https://picsum.photos/600/400",
    dataAiHint: "calm lake",
    category: "Article",
    href: "#",
  },
  {
    title: "Mindful Breathing Exercise",
    description: "A 5-minute guided video to help you calm your mind and reduce stress.",
    imageUrl: "https://picsum.photos/600/400",
    dataAiHint: "person meditating",
    category: "Video",
    href: "#",
  },
  {
    title: "The Importance of Sleep",
    description: "Discover how sleep impacts your mental health and get tips for better sleep hygiene.",
    imageUrl: "https://picsum.photos/600/400",
    dataAiHint: "starry night",
    category: "Article",
    href: "#",
  },
  {
    title: "Progressive Muscle Relaxation",
    description: "Follow this audio guide to release tension from your body.",
    imageUrl: "https://picsum.photos/600/400",
    dataAiHint: "peaceful landscape",
    category: "Exercise",
    href: "#",
  },
  {
    title: "Building Healthy Habits",
    description: "Tips and strategies for creating and maintaining positive routines in your life.",
    imageUrl: "https://picsum.photos/600/400",
    dataAiHint: "path forward",
    category: "Article",
    href: "#",
  },
  {
    title: "Yoga for Beginners",
    description: "An introductory video to basic yoga poses for relaxation and flexibility.",
    imageUrl: "https://picsum.photos/600/400",
    dataAiHint: "yoga pose",
    category: "Video",
    href: "#",
  },
];

export const initialActivities: Activity[] = [
    { id: 'mood', title: 'Daily Mood Check-in', description: 'Log how you are feeling today.', completed: false },
    { id: 'gratitude', title: 'Gratitude Journal', description: 'Write down one thing you are grateful for.', completed: true },
    { id: 'meditation', title: '5-Minute Meditation', description: 'Complete a short meditation session.', completed: false },
];

export const badges: Badge[] = [
    { id: 'streak7', name: '7-Day Streak', description: 'You completed your goals for 7 days in a row!', icon: Zap },
    { id: 'journal10', name: 'Journalist', description: 'You have written 10 journal entries.', icon: Award },
    { id: 'mindful', name: 'Mindful Morning', description: 'You started your day with a meditation session.', icon: Coffee },
];
