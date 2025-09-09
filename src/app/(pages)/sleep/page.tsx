"use client";

import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Line, LineChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip, Area, AreaChart } from 'recharts';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { format } from 'date-fns';
import Image from 'next/image';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Headphones } from 'lucide-react';

const initialSleepData = [
  { date: '2024-07-15', hours: 7.5 },
  { date: '2024-07-16', hours: 6 },
  { date: '2024-07-17', hours: 8 },
  { date: '2024-07-18', hours: 7 },
  { date: '2024-07-19', hours: 6.5 },
  { date: '2024-07-20', hours: 8.5 },
  { date: '2024-07-21', hours: 7 },
];

const meditations = [
    { title: 'Deep Sleep Relaxation', duration: '15 min', imageUrl: 'https://picsum.photos/300/200', dataAiHint: 'abstract waves' },
    { title: 'Mindful Body Scan', duration: '10 min', imageUrl: 'https://picsum.photos/300/200', dataAiHint: 'serene mind' },
    { title: 'Calming Breathwork', duration: '5 min', imageUrl: 'https://picsum.photos/300/200', dataAiHint: 'calm focus' },
]

export default function SleepPage() {
  const [sleepData, setSleepData] = useState(initialSleepData);
  const [sleepHours, setSleepHours] = useState("8");

  const handleLogSleep = () => {
    const today = format(new Date(), 'yyyy-MM-dd');
    const hours = parseFloat(sleepHours);
    if(isNaN(hours) || hours <= 0 || hours > 24) return;

    const newEntry = { date: today, hours };
    const existingEntryIndex = sleepData.findIndex(d => d.date === today);

    if (existingEntryIndex > -1) {
      const updatedData = [...sleepData];
      updatedData[existingEntryIndex] = newEntry;
      setSleepData(updatedData);
    } else {
      setSleepData([...sleepData, newEntry]);
    }
  };

  const chartData = useMemo(() => {
    return sleepData.slice(-7).map(d => ({
      date: format(new Date(d.date), 'EEE'),
      hours: d.hours,
    }));
  }, [sleepData]);

  const chartConfig = {
    hours: {
      label: 'Sleep Hours',
      color: 'hsl(var(--primary))',
    },
  };

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-2 space-y-8">
        <Card>
          <CardHeader>
            <CardTitle>Weekly Sleep Insights</CardTitle>
            <CardDescription>Your sleep patterns over the last 7 days.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[250px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false}/>
                  <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={10} />
                  <YAxis unit="h" tickLine={false} axisLine={false}/>
                  <Tooltip content={<ChartTooltipContent />} />
                  <defs>
                    <linearGradient id="fillHours" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.8}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0.1}/>
                    </linearGradient>
                  </defs>
                  <Area type="monotone" dataKey="hours" stroke={'hsl(var(--primary))'} strokeWidth={2} fill="url(#fillHours)" />
                </AreaChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
         <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Headphones className="text-primary"/>
                    Guided Meditations for Sleep
                </CardTitle>
                <CardDescription>Listen to these guided sessions to help you fall asleep.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {meditations.map(med => (
                    <div key={med.title} className="group relative overflow-hidden rounded-lg">
                        <Image src={med.imageUrl} alt={med.title} width={300} height={200} className="object-cover transition-transform group-hover:scale-105" data-ai-hint={med.dataAiHint} />
                        <div className="absolute inset-0 bg-black/50 flex flex-col justify-end p-4">
                            <h3 className="font-semibold text-white">{med.title}</h3>
                            <p className="text-sm text-white/80">{med.duration}</p>
                        </div>
                    </div>
                ))}
            </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>Log Your Sleep</CardTitle>
            <CardDescription>How long did you sleep last night?</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <Label htmlFor="sleep-hours">Hours Slept</Label>
              <Input 
                id="sleep-hours" 
                type="number" 
                value={sleepHours}
                onChange={(e) => setSleepHours(e.target.value)}
                placeholder="e.g., 8"
                min="0"
                max="24"
                step="0.5"
              />
            </div>
            <Button onClick={handleLogSleep} className="w-full">Log Sleep</Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
