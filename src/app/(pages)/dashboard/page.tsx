
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookText, MessageSquare, Smile, ShieldCheck, Heart, BrainCircuit, Users } from "lucide-react";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const featureCards = [
    {
        title: "Log Your Mood",
        description: "A quick check-in can make a world of difference. How are you feeling today?",
        href: "/mood",
        icon: Smile,
        cta: "Track Mood",
    },
    {
        title: "Write in Your Journal",
        description: "Clear your mind, express yourself, and gain new perspectives with AI reflections.",
        href: "/journal",
        icon: BookText,
        cta: "New Entry",
    },
    {
        title: "Chat with Mitra AI",
        description: "Need to talk? Your AI companion is here to listen and support you 24/7.",
        href: "/chat",
        icon: MessageSquare,
        cta: "Start Chatting",
    },
    {
        title: "Community Groups",
        description: "Connect with peers, share experiences, and find support in a safe, anonymous space.",
        href: "/community",
        icon: Users,
        cta: "Find a Group"
    },
    {
        title: "Professional Care",
        description: "Ready to take the next step? Connect with licensed therapists for professional guidance.",
        href: "/professional-care",
        icon: ShieldCheck,
        cta: "Find a Therapist"
    },
];

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-8">
      <div className="relative w-full rounded-lg bg-primary/20 dark:bg-primary/10 p-8 flex flex-col md:flex-row items-center justify-between overflow-hidden">
        <div className="space-y-4 z-10">
          <h1 className="text-3xl md:text-4xl font-bold font-headline text-primary-foreground/90">
            Welcome to MindMitra
          </h1>
          <p className="text-lg text-foreground/80 max-w-lg">
            Your personal space for mental wellness. Track, reflect, and grow at your own pace.
          </p>
        </div>
        <Image
          src="https://picsum.photos/600/400"
          alt="Abstract representation of a calm mind"
          data-ai-hint="mental wellness"
          width={250}
          height={250}
          className="rounded-full object-cover aspect-square mt-6 md:mt-0 md:absolute md:right-8 md:top-1/2 md:-translate-y-1/2 opacity-30 dark:opacity-20"
        />
      </div>

       <div>
        <h2 className="text-2xl font-bold font-headline mb-4">Get Started</h2>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent>
            {featureCards.map((card, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                 <div className="p-1 h-full">
                    <Card className="h-full flex flex-col">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-3">
                            <div className="p-2 bg-primary/10 rounded-md">
                                <card.icon className="text-primary w-6 h-6" />
                            </div>
                            <span>{card.title}</span>
                            </CardTitle>
                            <CardDescription>
                            {card.description}
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="flex-grow flex items-end">
                            <Button asChild className="w-full">
                            <Link href="/dashboard" className="flex items-center justify-center">
                                {card.cta} <ArrowRight className="ml-2 w-4 h-4" />
                            </Link>
                            </Button>
                        </CardContent>
                    </Card>
                 </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
      
       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>A quick look at your recent entries.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="flex items-center gap-4 p-3 rounded-md bg-muted/50 transition-colors hover:bg-muted">
                <div className="p-2 bg-red-500/10 rounded-full">
                    <Heart className="text-red-500 w-5 h-5"/>
                </div>
                <div>
                    <p className="font-medium">Mood Logged: Feeling Good</p>
                    <p className="text-sm text-muted-foreground">Yesterday</p>
                </div>
             </div>
             <div className="flex items-center gap-4 p-3 rounded-md bg-muted/50 transition-colors hover:bg-muted">
                <div className="p-2 bg-blue-500/10 rounded-full">
                    <BrainCircuit className="text-blue-500 w-5 h-5"/>
                </div>
                <div>
                    <p className="font-medium">AI Reflection Received</p>
                    <p className="text-sm text-muted-foreground">2 days ago</p>
                </div>
             </div>
          </CardContent>
        </Card>
         <Card>
          <CardHeader>
            <CardTitle>Quote of the Day</CardTitle>
            <CardDescription>A little inspiration to brighten your day.</CardDescription>
          </CardHeader>
          <CardContent>
            <blockquote className="border-l-4 border-primary pl-4 italic text-lg">
                <p>"The best way to predict the future is to create it."</p>
                 <footer className="mt-2 text-sm text-muted-foreground">- Peter Drucker</footer>
            </blockquote>
          </CardContent>
        </Card>
       </div>
    </div>
  );
}
