
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookText, MessageSquare, Smile, ShieldCheck, Heart, BrainCircuit, Users, Award, Flame, Trophy } from "lucide-react";
import Image from "next/image";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const featureCards = [
    {
        title: "Log Your Mood",
        description: "Quickly check-in with your feelings.",
        href: "/mood",
        icon: Smile,
        cta: "Log Mood",
        color: "blue"
    },
    {
        title: "Write in Journal",
        description: "Reflect on your day, gain insights.",
        href: "/journal",
        icon: BookText,
        cta: "New Entry",
        color: "purple"
    },
    {
        title: "Chat with Mitra",
        description: "Your AI friend is here to listen.",
        href: "/chat",
        icon: MessageSquare,
        cta: "Start Chatting",
        color: "green"
    },
     {
        title: "Daily Activities",
        description: "Complete small tasks for a better you.",
        href: "/activities",
        icon: Trophy,
        cta: "View Challenges",
        color: "yellow"
    },
];

const ProgressRing = ({ percentage, label, color }: { percentage: number; label: string; color: string }) => {
    const r = 52;
    const circ = 2 * Math.PI * r;
    const strokePct = ((100 - percentage) * circ) / 100;
    return (
        <div className="flex flex-col items-center gap-2">
            <div className="relative h-32 w-32">
                <svg className="w-full h-full" viewBox="0 0 120 120">
                    <circle className="progress-ring-bg" strokeWidth="12" cx="60" cy="60" r={r} fill="transparent" />
                    <circle
                        className="progress-ring-fg"
                        strokeWidth="12"
                        strokeLinecap="round"
                        cx="60"
                        cy="60"
                        r={r}
                        fill="transparent"
                        strokeDasharray={circ}
                        strokeDashoffset={percentage ? strokePct : 0}
                        style={{stroke: color}}
                    ></circle>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-2xl font-bold text-foreground">{percentage}%</span>
                </div>
            </div>
            <span className="text-sm font-medium text-muted-foreground">{label}</span>
        </div>
    );
};

export default function DashboardPage() {
    const [userName, setUserName] = useState("User");
    
    useEffect(() => {
        const storedName = localStorage.getItem("userName");
        if (storedName) {
            setUserName(storedName);
        }
    }, []);

  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-4">
        <Avatar className="w-12 h-12">
            <AvatarImage src="https://picsum.photos/100/100" data-ai-hint="user avatar"/>
            <AvatarFallback>{userName.charAt(0)}</AvatarFallback>
        </Avatar>
        <div>
            <h1 className="text-2xl font-bold font-headline text-foreground/90">
                Welcome back, {userName} 👋
            </h1>
            <p className="text-md text-muted-foreground">Let's make today a good day.</p>
        </div>
      </div>
      
      {/* Gamification Section */}
       <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card className="glass-card">
                <CardHeader className="flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Weekly Goal</CardTitle>
                    <Trophy className="w-4 h-4 text-yellow-400" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">4 / 7 Activities</div>
                    <p className="text-xs text-muted-foreground">+12% from last week</p>
                </CardContent>
            </Card>
            <Card className="glass-card">
                <CardHeader className="flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Journaling Streak</CardTitle>
                    <Flame className="w-4 h-4 text-orange-400" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">12 Days</div>
                    <p className="text-xs text-muted-foreground">Keep the fire going!</p>
                </CardContent>
            </Card>
            <Card className="glass-card">
                <CardHeader className="flex-row items-center justify-between pb-2">
                    <CardTitle className="text-sm font-medium">Badges Earned</CardTitle>
                    <Award className="w-4 h-4 text-blue-400" />
                </CardHeader>
                <CardContent>
                    <div className="text-2xl font-bold">5 Badges</div>
                    <p className="text-xs text-muted-foreground">New: Mindful Master</p>
                </CardContent>
            </Card>
       </div>

       <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 gap-6">
                {featureCards.map((card, index) => (
                    <Card key={index} className="glass-card group overflow-hidden">
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <div className={`p-2 bg-gradient-to-br from-${card.color}-500/20 to-transparent rounded-lg`}>
                                    <card.icon className={`w-6 h-6 text-${card.color}-400`} />
                                </div>
                                <CardTitle className="text-lg">{card.title}</CardTitle>
                            </div>
                        </CardHeader>
                        <CardContent>
                            <p className="text-sm text-muted-foreground mb-4">{card.description}</p>
                            <Button asChild className="w-full bg-gradient-primary text-white">
                                <Link href={card.href} className="flex items-center justify-center">
                                    {card.cta} <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                                </Link>
                            </Button>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="lg:col-span-2 flex flex-col gap-6">
                <Card className="glass-card flex-grow">
                    <CardHeader>
                        <CardTitle>Progress Overview</CardTitle>
                    </CardHeader>
                    <CardContent className="flex justify-around items-center">
                        <ProgressRing percentage={75} label="Mood" color="hsl(var(--chart-5))"/>
                        <ProgressRing percentage={40} label="Journal" color="hsl(var(--primary))" />
                        <ProgressRing percentage={85} label="Sleep" color="hsl(var(--chart-4))" />
                    </CardContent>
                </Card>

                <Card className="glass-card relative overflow-hidden">
                    <Image src="https://picsum.photos/600/400" data-ai-hint="abstract calm" alt="Quote background" fill className="object-cover opacity-10 z-0"/>
                    <CardHeader className="z-10 relative">
                        <CardTitle>Quote of the Day</CardTitle>
                    </CardHeader>
                    <CardContent className="z-10 relative">
                        <blockquote className="border-l-4 border-primary pl-4 italic text-md">
                            <p>"The greatest weapon against stress is our ability to choose one thought over another."</p>
                            <footer className="mt-2 text-sm text-muted-foreground">- William James</footer>
                        </blockquote>
                    </CardContent>
                </Card>
            </div>
       </div>
    </div>
  );
}
