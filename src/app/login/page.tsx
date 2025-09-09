
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { Brain, ShieldCheck } from 'lucide-react';

export default function LoginPage() {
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
        router.push('/admin');
      } else if (email.length > 0 && password.length > 0) {
        localStorage.setItem('userRole', 'user');
        router.push('/dashboard');
      } else {
        toast({
          title: "Login Failed",
          description: "Please check your email and password.",
          variant: "destructive",
        });
      }
      setIsLoading(false);
    }, 1000);
  };

  const AppLogo = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-10 w-10 text-primary">
       <path d="M15.5 2.83a3.5 3.5 0 0 1 5.67 2.33 3.5 3.5 0 0 1-5.67-2.33Z" />
       <path d="M12 12a5 5 0 0 0-5 5v3h10v-3a5 5 0 0 0-5-5Z" />
       <path d="M12 12h.01" />
       <path d="M8 12h.01" />
       <path d="M16 12h.01" />
       <path d="M12 8h.01" />
       <path d="M12 16h.01" />
       <path d="M10 20a2 2 0 0 1-2 2H3V12a4 4 0 0 1 4-4h5" />
       <path d="M14 22a2 2 0 0 1-2-2" />
       <path d="M12 6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2" />
    </svg>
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
