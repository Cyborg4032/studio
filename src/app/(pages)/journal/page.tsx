"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
  generateJournalReflection,
  type GenerateJournalReflectionOutput,
} from "@/ai/flows/generate-journal-reflection";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Textarea } from "@/components/ui/textarea";
import { Wand2, BrainCircuit, HeartPulse, Sparkles } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  journalEntry: z.string().min(10, {
    message: "Journal entry must be at least 10 characters.",
  }),
});

export default function JournalPage() {
  const [reflection, setReflection] = useState<GenerateJournalReflectionOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      journalEntry: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setReflection(null);
    try {
      const result = await generateJournalReflection(values);
      setReflection(result);
    } catch (error) {
      console.error("Error generating reflection:", error);
      toast({
        title: "Error",
        description: "Failed to generate reflection. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card className="h-fit">
        <CardHeader>
          <CardTitle>My Journal</CardTitle>
          <CardDescription>
            Write down your thoughts and feelings. When you're ready, let AI help you reflect.
          </CardDescription>
        </CardHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <CardContent>
              <FormField
                control={form.control}
                name="journalEntry"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="sr-only">Journal Entry</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="What's on your mind today?"
                        className="min-h-[300px] resize-none"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </CardContent>
            <CardFooter>
              <Button type="submit" disabled={isLoading}>
                {isLoading ? "Analyzing..." : "Analyze with AI"}
                <Wand2 className="ml-2" />
              </Button>
            </CardFooter>
          </form>
        </Form>
      </Card>
      
      <div className="space-y-6">
        {isLoading && <ReflectionSkeleton />}
        {reflection && (
          <Card className="bg-accent/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="text-primary" />
                AI-Powered Reflection
              </CardTitle>
              <CardDescription>
                Here are some insights based on your entry.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <h3 className="font-semibold flex items-center gap-2"><HeartPulse/> Sentiment</h3>
                <Badge variant="secondary">{reflection.sentiment}</Badge>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold flex items-center gap-2"><BrainCircuit/> Reflection</h3>
                <p className="text-sm text-foreground/80 leading-relaxed">
                  {reflection.reflection}
                </p>
              </div>
              <div className="space-y-2">
                <h3 className="font-semibold">Suggested Coping Mechanisms</h3>
                <ul className="list-disc list-inside space-y-1 text-sm text-foreground/80">
                  {reflection.suggestedCopingMechanisms.map((mechanism, index) => (
                    <li key={index}>{mechanism}</li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}

const ReflectionSkeleton = () => (
    <Card>
      <CardHeader>
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-4 w-64" />
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-2">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-6 w-24" />
        </div>
         <div className="space-y-2">
            <Skeleton className="h-5 w-32" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-3/4" />
        </div>
         <div className="space-y-2">
            <Skeleton className="h-5 w-48" />
            <Skeleton className="h-4 w-5/6" />
            <Skeleton className="h-4 w-5/6" />
        </div>
      </CardContent>
    </Card>
  );
