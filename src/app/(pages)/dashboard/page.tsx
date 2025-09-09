import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, BookText, MessageSquare, Smile } from "lucide-react";
import Image from "next/image";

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
          alt="Calm scenery"
          data-ai-hint="calm abstract"
          width={250}
          height={250}
          className="rounded-full object-cover aspect-square mt-6 md:mt-0 md:absolute md:right-8 md:top-1/2 md:-translate-y-1/2 opacity-30 dark:opacity-20"
        />
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Smile className="text-primary" />
              <span>Log Your Mood</span>
            </CardTitle>
            <CardDescription>
              A quick check-in can make a world of difference. How are you feeling today?
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/mood">
                Track Mood <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookText className="text-primary" />
              <span>Write in Your Journal</span>
            </CardTitle>
            <CardDescription>
              Clear your mind, express yourself, and gain new perspectives with AI reflections.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/journal">
                New Entry <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageSquare className="text-primary" />
              <span>Chat with Mitra AI</span>
            </CardTitle>
            <CardDescription>
              Need to talk? Your AI companion is here to listen and support you 24/7.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button asChild>
              <Link href="/chat">
                Start Chatting <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
