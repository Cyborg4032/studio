"use client";

import React, { useState, useMemo } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Button } from '@/components/ui/button';
import { Frown, Meh, Smile, Laugh, SmilePlus } from 'lucide-react';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer, Tooltip, Cell } from 'recharts';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { format } from 'date-fns';

const moodOptions = [
  { level: 1, label: 'Awful', icon: Frown, color: 'hsl(var(--destructive))' },
  { level: 2, label: 'Meh', icon: Meh, color: 'hsl(var(--muted-foreground))' },
  { level: 3, label: 'Okay', icon: Smile, color: 'hsl(var(--secondary-foreground))' },
  { level: 4, label: 'Good', icon: SmilePlus, color: 'hsl(var(--primary))' },
  { level: 5, label: 'Great!', icon: Laugh, color: 'hsl(var(--chart-5))' },
];

const initialMoodData = [
  { date: '2024-07-15', mood: 4 },
  { date: '2024-07-16', mood: 2 },
  { date: '2024-07-17', mood: 3 },
  { date: '2024-07-18', mood: 5 },
  { date: '2024-07-19', mood: 3 },
  { date: '2024-07-20', mood: 4 },
  { date: '2024-07-21', mood: 5 },
];

export default function MoodPage() {
  const [moodLevel, setMoodLevel] = useState(3);
  const [moodData, setMoodData] = useState(initialMoodData);

  const handleMoodSelect = (level: number) => {
    setMoodLevel(level);
  };

  const handleLogMood = () => {
    const today = format(new Date(), 'yyyy-MM-dd');
    const existingEntryIndex = moodData.findIndex(d => d.date === today);
    const newEntry = { date: today, mood: moodLevel };

    if (existingEntryIndex > -1) {
      const updatedData = [...moodData];
      updatedData[existingEntryIndex] = newEntry;
      setMoodData(updatedData);
    } else {
      setMoodData([...moodData, newEntry]);
    }
  };

  const chartData = useMemo(() => {
    return moodData.slice(-7).map(d => ({
      date: format(new Date(d.date), 'EEE'),
      mood: d.mood,
      fill: moodOptions.find(opt => opt.level === d.mood)?.color || 'hsl(var(--primary))'
    }));
  }, [moodData]);

  const chartConfig = {
    mood: {
      label: 'Mood',
    },
  };

  return (
    <div className="grid gap-8 lg:grid-cols-3">
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle>How are you feeling?</CardTitle>
            <CardDescription>Log your current mood to track your emotional wellness over time.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-8">
            <div className="flex justify-around">
              {moodOptions.map(option => (
                <Button
                  key={option.level}
                  variant={moodLevel === option.level ? 'default' : 'ghost'}
                  size="icon"
                  className={`h-14 w-14 rounded-full transition-all duration-200 ${moodLevel === option.level ? 'scale-110' : ''}`}
                  onClick={() => handleMoodSelect(option.level)}
                  aria-label={option.label}
                >
                  <option.icon className="h-8 w-8" />
                </Button>
              ))}
            </div>
            <div className="space-y-4">
              <Slider
                value={[moodLevel]}
                onValueChange={(value) => handleMoodSelect(value[0])}
                min={1}
                max={5}
                step={1}
              />
              <div className="text-center font-semibold text-lg" style={{ color: moodOptions.find(opt => opt.level === moodLevel)?.color }}>
                {moodOptions.find(opt => opt.level === moodLevel)?.label}
              </div>
            </div>
            <Button onClick={handleLogMood} className="w-full">Log Mood</Button>
          </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-2">
        <Card>
          <CardHeader>
            <CardTitle>Your Mood Trends</CardTitle>
            <CardDescription>A look at your mood over the last 7 days.</CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 20, right: 20, bottom: 20, left: -20 }}>
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="date"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={10}
                  />
                  <YAxis
                    domain={[0, 5]}
                    ticks={[1, 2, 3, 4, 5]}
                    tickFormatter={(value) => moodOptions.find(o => o.level === value)?.icon ? '' : ''}
                    tickLine={false}
                    axisLine={false}
                  />
                  <Tooltip
                    cursor={false}
                    content={<ChartTooltipContent
                      formatter={(value, name, item) => (
                        <div className='flex items-center gap-2'>
                           <div className="w-2.5 h-2.5 rounded-full" style={{backgroundColor: item.payload.fill}}></div>
                           {moodOptions.find(o => o.level === value)?.label}
                        </div>
                      )}
                      labelFormatter={(label) => `On ${label}`}
                     />}
                  />
                  <Bar dataKey="mood" radius={8}>
                     {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
