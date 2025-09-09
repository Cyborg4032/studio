
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Brain, ShieldCheck, BrainCircuit } from 'lucide-react';

export default function LoginPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { toast } = useToast();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Mock authentication
    setTimeout(() => {
      if (email === 'admin@mitra.com' && password === 'adminpass') {
        localStorage.setItem('userRole', 'admin');
        localStorage.setItem('userName', 'Admin');
        localStorage.setItem('userEmail', 'admin@mitra.com');
        router.push('/admin');
      } else if (name.length > 0 && email.length > 0 && password.length > 0) {
        localStorage.setItem('userRole', 'user');
        localStorage.setItem('userName', name);
        localStorage.setItem('userEmail', email);
        router.push('/dashboard');
      } else {
        toast({
          title: "Login Failed",
          description: "Please fill in all fields.",
          variant: "destructive",
        });
      }
      setIsLoading(false);
    }, 1000);
  };

  const AppLogo = () => (
     <div className="flex items-center justify-center h-12 w-12 bg-gradient-to-br from-gray-700 to-gray-900 rounded-lg">
        <BrainCircuit className="h-8 w-8 text-teal-400" />
    </div>
)

  return (
    <div className="flex min-h-screen items-center justify-center bg-grid-pattern p-4">
      <Card className="w-full max-w-md glass-card">
        <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
                <AppLogo/>
            </div>
          <CardTitle className="text-3xl font-headline">Welcome to MindMitra</CardTitle>
          <CardDescription>Your companion for mental wellness. Sign in to continue.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                    id="name"
                    type="text"
                    placeholder="Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={isLoading}
                    required
                />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="user@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isLoading}
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                placeholder="••••••••"
                onChange={(e) => setPassword(e.target.value)}
                disabled={isLoading}
                required
              />
            </div>
            <Button type="submit" className="w-full bg-gradient-primary text-white" disabled={isLoading}>
              {isLoading ? 'Signing In...' : 'Sign In'}
            </Button>
             <p className="text-xs text-center text-muted-foreground pt-2">
              Hint: use `admin@mitra.com` and `adminpass` for admin access.
            </p>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
