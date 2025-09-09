
"use client";

import { BarChart, LineChart, PieChart } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminChart } from "@/components/ui/admin-chart";


const kpiData = [
  { title: "Total Users", value: "12,450", change: "+12.5%", changeType: "increase" },
  { title: "Daily Active Users", value: "1,820", change: "-2.1%", changeType: "decrease" },
  { title: "Avg. Session Duration", value: "8m 24s", change: "+5.8%", changeType: "increase" },
  { title: "Total Journal Entries", value: "34,890", change: "+20.1%", changeType: "increase" },
];

const moodData = [
  { name: 'Great', value: 400, fill: 'hsl(var(--chart-5))' },
  { name: 'Good', value: 300, fill: 'hsl(var(--primary))' },
  { name: 'Okay', value: 300, fill: 'hsl(var(--secondary-foreground))' },
  { name: 'Meh', value: 200, fill: 'hsl(var(--muted-foreground))' },
  { name: 'Awful', value: 100, fill: 'hsl(var(--destructive))' },
];

const engagementData = [
  { name: 'Jan', journal: 4000, chat: 2400, mood: 2400 },
  { name: 'Feb', journal: 3000, chat: 1398, mood: 2210 },
  { name: 'Mar', journal: 2000, chat: 9800, mood: 2290 },
  { name: 'Apr', journal: 2780, chat: 3908, mood: 2000 },
  { name: 'May', journal: 1890, chat: 4800, mood: 2181 },
  { name: 'Jun', journal: 2390, chat: 3800, mood: 2500 },
  { name: 'Jul', journal: 3490, chat: 4300, mood: 2100 },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {kpiData.map((kpi) => (
          <Card key={kpi.title} className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <p className={`text-xs ${kpi.changeType === 'increase' ? 'text-green-500' : 'text-red-500'}`}>
                {kpi.change} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3 glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><BarChart/> User Engagement Over Time</CardTitle>
            <CardDescription>Journal entries, AI chats, and mood logs per month.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <AdminChart type="bar" data={engagementData} />
          </CardContent>
        </Card>
        <Card className="lg:col-span-2 glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><PieChart/> Overall Mood Distribution</CardTitle>
            <CardDescription>A snapshot of user mood logs.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <AdminChart type="pie" data={moodData} />
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
