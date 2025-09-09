
"use client";

import { useState, useEffect } from "react";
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
import { Wand2, BrainCircuit, HeartPulse, Sparkles, BookOpen } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import type { JournalEntry } from "@/lib/types";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { format } from "date-fns";

const formSchema = z.object({
  journalEntry: z.string().min(10, {
    message: "Journal entry must be at least 10 characters.",
  }),
});

export default function JournalPage() {
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const savedEntries = localStorage.getItem("journalEntries");
    if (savedEntries) {
        const parsedEntries = JSON.parse(savedEntries);
        setEntries(parsedEntries);
        setSelectedEntry(parsedEntries[0] || null);
    }
  }, []);

  useEffect(() => {
    if (entries.length > 0) {
        localStorage.setItem("journalEntries", JSON.stringify(entries));
    }
  }, [entries]);


  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      journalEntry: "",
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    
    const newEntry: JournalEntry = {
        id: new Date().toISOString(),
        text: values.journalEntry,
        date: new Date().toISOString(),
        reflection: null,
    };

    try {
      const result = await generateJournalReflection({ journalEntry: values.journalEntry });
      newEntry.reflection = result;
      toast({
        title: "Reflection Generated",
        description: "Your AI reflection is ready."
      })
    } catch (error) {
      console.error("Error generating reflection:", error);
      toast({
        title: "Error",
        description: "Failed to generate reflection, but your entry is saved.",
        variant: "destructive",
      });
    } finally {
      const updatedEntries = [newEntry, ...entries];
      setEntries(updatedEntries);
      setSelectedEntry(newEntry);
      form.reset();
      setIsLoading(false);
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-1 flex flex-col gap-6">
        <Card>
            <CardHeader>
            <CardTitle>New Entry</CardTitle>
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
                            className="min-h-[150px] resize-none"
                            {...field}
                        />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                </CardContent>
                <CardFooter>
                <Button type="submit" disabled={isLoading} className="w-full">
                    {isLoading ? "Saving & Analyzing..." : "Save & Analyze"}
                    <Wand2 className="ml-2" />
                </Button>
                </CardFooter>
            </form>
            </Form>
        </Card>
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><BookOpen/> Past Entries</CardTitle>
            </CardHeader>
            <CardContent>
                <ScrollArea className="h-64">
                    {entries.length > 0 ? (
                        <div className="space-y-4">
                            {entries.map((entry) => (
                            <button
                                key={entry.id}
                                className={`w-full text-left p-3 rounded-lg border transition-colors ${selectedEntry?.id === entry.id ? 'bg-accent border-primary' : 'bg-transparent'}`}
                                onClick={() => setSelectedEntry(entry)}
                            >
                                <p className="font-semibold">{format(new Date(entry.date), "MMMM d, yyyy")}</p>
                                <p className="text-sm text-muted-foreground truncate">{entry.text}</p>
                            </button>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-muted-foreground text-center py-4">No entries yet. Write one above to get started!</p>
                    )}
                </ScrollArea>
            </CardContent>
        </Card>
      </div>
      
      <div className="md:col-span-2">
        {isLoading && !selectedEntry && <ReflectionSkeleton />}
        {selectedEntry ? (
            <Card className="bg-accent/50 sticky top-20">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="text-primary" />
                Journal Reflection
              </CardTitle>
              <CardDescription>
                An AI-powered reflection on your entry from {format(new Date(selectedEntry.date), 'PPpp')}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <h3 className="font-semibold mb-2">Your Entry</h3>
                    <ScrollArea className="h-32 rounded-md border bg-background/50 p-3">
                         <p className="text-sm text-foreground/80 leading-relaxed whitespace-pre-wrap">
                            {selectedEntry.text}
                        </p>
                    </ScrollArea>
                </div>
                <Separator/>
                {isLoading && selectedEntry.reflection === null ? <ReflectionSkeletonContent /> : selectedEntry.reflection ? (
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <h3 className="font-semibold flex items-center gap-2"><HeartPulse/> Sentiment</h3>
                            <Badge variant="secondary">{selectedEntry.reflection.sentiment}</Badge>
                        </div>
                        <div className="space-y-2">
                            <h3 className="font-semibold flex items-center gap-2"><BrainCircuit/> Reflection</h3>
                            <p className="text-sm text-foreground/80 leading-relaxed">
                            {selectedEntry.reflection.reflection}
                            </p>
                        </div>
                        <div className="space-y-2">
                            <h3 className="font-semibold">Suggested Coping Mechanisms</h3>
                            <ul className="list-disc list-inside space-y-1 text-sm text-foreground/80">
                            {selectedEntry.reflection.suggestedCopingMechanisms.map((mechanism, index) => (
                                <li key={index}>{mechanism}</li>
                            ))}
                            </ul>
                        </div>
                    </div>
                ) : (
                    <div className="text-center text-muted-foreground py-8">
                        <p>No reflection available for this entry.</p>
                        <p className="text-xs">This might be an older entry from before reflections were generated.</p>
                    </div>
                )}
            </CardContent>
          </Card>
        ) : (
            !isLoading && <div className="flex items-center justify-center h-full rounded-lg border-2 border-dashed">
                <p className="text-muted-foreground">Select an entry to view its reflection</p>
            </div>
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
      <CardContent>
        <ReflectionSkeletonContent/>
      </CardContent>
    </Card>
);

const ReflectionSkeletonContent = () => (
    <div className="space-y-6">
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
    </div>
)

    