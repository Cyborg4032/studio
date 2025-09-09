"use client";

import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Badge as BadgeComponent } from "@/components/ui/badge";
import { initialActivities, badges } from "@/lib/data";
import type { Activity } from "@/lib/types";
import { Flame } from "lucide-react";

export default function ActivitiesPage() {
  const [activities, setActivities] = useState<Activity[]>(initialActivities);

  const handleActivityToggle = (activityId: string) => {
    setActivities(
      activities.map((activity) =>
        activity.id === activityId ? { ...activity, completed: !activity.completed } : activity
      )
    );
  };

  const completedCount = activities.filter((a) => a.completed).length;
  const progressPercentage = (completedCount / activities.length) * 100;
  
  const streak = 5; // Mock data

  return (
    <div className="grid gap-8 md:grid-cols-3">
      <div className="md:col-span-2 space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Daily Challenges</CardTitle>
            <CardDescription>Complete these small tasks to build healthy habits.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {activities.map((activity) => (
              <div
                key={activity.id}
                className="flex items-center space-x-4 rounded-md border p-4"
              >
                <Checkbox
                  id={activity.id}
                  checked={activity.completed}
                  onCheckedChange={() => handleActivityToggle(activity.id)}
                  aria-label={`Mark ${activity.title} as ${activity.completed ? 'incomplete' : 'complete'}`}
                />
                <div className="flex-1">
                  <label htmlFor={activity.id} className="font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    {activity.title}
                  </label>
                  <p className="text-sm text-muted-foreground">{activity.description}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Your Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex justify-between mb-1">
                <span className="text-sm font-medium">Daily Goal</span>
                 <span className="text-sm text-muted-foreground">{completedCount} / {activities.length}</span>
              </div>
              <Progress value={progressPercentage} />
            </div>
            <div className="flex items-center justify-center gap-4 rounded-lg bg-accent/50 p-4">
                <Flame className="w-8 h-8 text-orange-500"/>
                <div>
                    <div className="text-2xl font-bold">{streak} Day Streak</div>
                    <p className="text-sm text-muted-foreground">Keep it up!</p>
                </div>
            </div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader>
            <CardTitle>Badges Earned</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {badges.map((badge) => (
                <div key={badge.id} className="flex items-start gap-3">
                    <div className="p-2 bg-primary/10 rounded-md">
                        <badge.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                        <p className="font-semibold">{badge.name}</p>
                        <p className="text-sm text-muted-foreground">{badge.description}</p>
                    </div>
                </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
