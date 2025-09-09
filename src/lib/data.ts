
import type { Resource, Activity, Badge, CommunityGroup, Professional, User } from "@/lib/types";
import { Award, Coffee, Zap } from "lucide-react";

export const resources: Resource[] = [
  {
    title: "Understanding Anxiety",
    description: "Learn about the symptoms, causes, and treatments for anxiety disorders.",
    imageUrl: "https://picsum.photos/600/400",
    dataAiHint: "student stress",
    category: "Article",
    href: "#",
  },
  {
    title: "Mindful Breathing Exercise",
    description: "A 5-minute guided video to help you calm your mind and reduce stress.",
    imageUrl: "https://picsum.photos/600/400",
    dataAiHint: "calm meditation",
    category: "Video",
    href: "#",
  },
  {
    title: "The Importance of Sleep",
    description: "Discover how sleep impacts your mental health and get tips for better sleep hygiene.",
    imageUrl: "https://picsum.photos/600/400",
    dataAiHint: "peaceful sleep",
    category: "Article",
    href: "#",
  },
  {
    title: "Progressive Muscle Relaxation",
    description: "Follow this audio guide to release tension from your body.",
    imageUrl: "https://picsum.photos/600/400",
    dataAiHint: "body relaxation",
    category: "Exercise",
    href: "#",
  },
  {
    title: "Building Healthy Habits",
    description: "Tips and strategies for creating and maintaining positive routines in your life.",
    imageUrl: "https://picsum.photos/600/400",
    dataAiHint: "healthy lifestyle",
    category: "Article",
    href: "#",
  },
  {
    title: "Yoga for Beginners",
    description: "An introductory video to basic yoga poses for relaxation and flexibility.",
    imageUrl: "https://picsum.photos/600/400",
    dataAiHint: "yoga balance",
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

export const communityGroups: CommunityGroup[] = [
  { id: '1', name: 'Mumbai Creatives', description: 'A group for artists, writers, and musicians in Mumbai to share and support each other.', memberCount: 128, tags: ['art', 'mumbai', 'creativity'] },
  { id: '2', name: 'Delhi Tech Burnout Support', description: 'Connect with fellow tech professionals in Delhi dealing with work-related stress.', memberCount: 74, tags: ['tech', 'delhi', 'burnout'] },
  { id: '3', name: 'Bangalore Student Circle', description: 'A safe space for students in Bangalore to discuss academic pressure and life balance.', memberCount: 203, tags: ['students', 'bangalore', 'university'] },
  { id: '4', name: 'Kolkata Book Lovers', description: 'Find solace in literature and connect with fellow bookworms in the City of Joy.', memberCount: 95, tags: ['books', 'kolkata', 'reading'] },
];

export const professionals: Professional[] = [
    {
        id: '1',
        name: 'Dr. Ananya Sharma',
        title: 'Clinical Psychologist',
        specialties: ['Anxiety', 'Depression', 'Trauma'],
        bio: 'Dr. Sharma has over 12 years of experience helping individuals navigate life\'s challenges. She uses a CBT and mindfulness-based approach.',
        imageUrl: 'https://picsum.photos/200/200',
    },
    {
        id: '2',
        name: 'Rohan Joshi',
        title: 'Licensed Counselor',
        specialties: ['Relationships', 'Stress Management', 'Self-Esteem'],
        bio: 'Rohan is a compassionate counselor who specializes in helping young adults build healthier relationships and coping skills.',
        imageUrl: 'https://picsum.photos/200/200',
    },
    {
        id: '3',
        name: 'Priya Singh',
        title: 'Therapist & Life Coach',
        specialties: ['Career Counseling', 'Life Transitions', 'Mindfulness'],
        bio: 'Priya helps clients find clarity and purpose during major life changes, combining therapy with actionable coaching strategies.',
        imageUrl: 'https://picsum.photos/200/200',
    }
];

export const users: User[] = [
    {
        id: '1',
        name: 'Aarav Sharma',
        email: 'aarav.sharma@example.com',
        avatarUrl: 'https://picsum.photos/100/100?random=1',
        joinDate: '2024-07-01',
        status: 'Active',
    },
    {
        id: '2',
        name: 'Diya Patel',
        email: 'diya.patel@example.com',
        avatarUrl: 'https://picsum.photos/100/100?random=2',
        joinDate: '2024-07-05',
        status: 'Active',
    },
    {
        id: '3',
        name: 'Rohan Kumar',
        email: 'rohan.kumar@example.com',
        avatarUrl: 'https://picsum.photos/100/100?random=3',
        joinDate: '2024-06-20',
        status: 'Suspended',
    },
    {
        id: '4',
        name: 'Priya Singh',
        email: 'priya.singh@example.com',
        avatarUrl: 'https://picsum.photos/100/100?random=4',
        joinDate: '2024-07-10',
        status: 'Active',
    },
    {
        id: '5',
        name: 'Aditi Gupta',
        email: 'aditi.gupta@example.com',
        avatarUrl: 'https://picsum.photos/100/100?random=5',
        joinDate: '2024-05-15',
        status: 'Active',
    }
];
