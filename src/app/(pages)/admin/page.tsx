
"use client";

import { BarChart, LineChart, PieChart, ShieldAlert, TrendingUp, Users, Tag, AlertTriangle, ArrowUp } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { AdminChart } from "@/components/ui/admin-chart";
import { Badge } from "@/components/ui/badge";

const kpiData = [
  { title: "Active Users", value: "8,250", change: "+15.2%", changeType: "increase" },
  { title: "Engagement Rate", value: "68.4%", change: "+3.1%", changeType: "increase" },
  { title: "Panic Activations", value: "42", change: "-5.2%", changeType: "decrease" },
  { title: "Avg. Session", value: "12m 45s", change: "+8.9%", changeType: "increase" },
];

const moodData = [
  { name: 'Happy', value: 35, fill: 'hsl(var(--chart-2))' },
  { name: 'Stressed', value: 28, fill: 'hsl(var(--chart-1))' },
  { name: 'Anxious', value: 22, fill: 'hsl(var(--destructive))' },
  { name: 'Neutral', value: 15, fill: 'hsl(var(--muted-foreground))' },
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

const journalThemes = ['Exams', 'Peer Pressure', 'Anxiety', 'Family', 'Career', 'Sleep', 'Loneliness'];

const riskAlerts = [
    { text: "Stress levels increased by 15% in 2nd-year students this week.", level: "High" },
    { text: "Increase in 'Anxiety' keyword mentions in journals from Hostel Block-C.", level: "Medium" },
    { text: "Panic button activations are 10% higher than the district average.", level: "High" },
]

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6">
       <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="lg:col-span-1 glass-card bg-gradient-to-br from-teal-900/50 to-blue-900/50">
             <CardHeader>
                <CardTitle>Institution Wellness Index</CardTitle>
                <CardDescription>Overall student wellness score</CardDescription>
             </CardHeader>
            <CardContent className="flex items-center justify-center gap-4">
                <div className="text-6xl font-bold text-teal-300">78</div>
                <div className="flex items-center text-lg text-green-400">
                    <ArrowUp className="h-5 w-5"/>
                    <span>+3.5</span>
                </div>
            </CardContent>
        </Card>
        <Card className="lg:col-span-3 glass-card">
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><ShieldAlert/> Anonymized Risk Alerts</CardTitle>
                 <CardDescription>Real-time alerts based on aggregated data.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2">
                {riskAlerts.map(alert => (
                    <div key={alert.text} className="flex items-center justify-between p-2 rounded-md bg-accent/50">
                        <div className="flex items-center gap-2">
                             <AlertTriangle className={`w-5 h-5 ${alert.level === 'High' ? 'text-destructive' : 'text-yellow-400'}`}/>
                             <p className="text-sm">{alert.text}</p>
                        </div>
                        <Badge variant={alert.level === 'High' ? 'destructive' : 'secondary'}>{alert.level}</Badge>
                    </div>
                ))}
            </CardContent>
        </Card>
      </div>


      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {kpiData.map((kpi) => (
          <Card key={kpi.title} className="glass-card">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{kpi.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{kpi.value}</div>
              <p className={`text-xs ${kpi.changeType === 'increase' ? 'text-green-400' : 'text-red-400'}`}>
                {kpi.change} from last month
              </p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3 glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><TrendingUp/> Engagement Metrics</CardTitle>
            <CardDescription>Active usage of different app features over time.</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <AdminChart type="bar" data={engagementData} />
          </CardContent>
        </Card>
        <Card className="lg:col-span-2 glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><BarChart/> Overall Mood Distribution</CardTitle>
            <CardDescription>Snapshot of student mood logs (in %)</CardDescription>
          </CardHeader>
          <CardContent className="h-[300px]">
            <AdminChart type="horizontal-bar" data={moodData} />
          </CardContent>
        </Card>
      </div>

       <div className="grid grid-cols-1 gap-6">
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Tag/> AI-Powered Journal Themes</CardTitle>
            <CardDescription>Common themes from anonymized journal entries.</CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-2">
            {journalThemes.map(theme => (
                <Badge key={theme} variant="outline" className="text-lg py-1 px-3 bg-accent/50">{theme}</Badge>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
