
"use client"

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BookText,
  LayoutDashboard,
  MessageSquare,
  BedDouble,
  Smile,
  Trophy,
  Library,
  Users,
  Briefcase,
  Settings,
} from "lucide-react";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/lib/types";
import { ThemeToggle } from "@/components/theme-toggle";
import { PanicButton } from "@/components/panic-button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";

const navItems: NavItem[] = [
  { title: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { title: "Journal", href: "/journal", icon: BookText },
  { title: "Mood Tracker", href: "/mood", icon: Smile },
  { title: "Mitra AI Chat", href: "/chat", icon: MessageSquare },
  { title: "Activities", href: "/activities", icon: Trophy },
  { title: "Sleep Tracker", href: "/sleep", icon: BedDouble },
  { title: "Community", href: "/community", icon: Users },
  { title: "Professional Care", href: "/professional-care", icon: Briefcase },
  { title: "Resources", href: "/resources", icon: Library },
];

const AppLogo = () => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8 text-primary">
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

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [userName, setUserName] = React.useState("User");
  const [userEmail, setUserEmail] = React.useState("user@email.com");

  React.useEffect(() => {
    const storedName = localStorage.getItem("userName");
    const storedEmail = localStorage.getItem("userEmail");
    if (storedName) setUserName(storedName);
    if (storedEmail) setUserEmail(storedEmail);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    localStorage.removeItem('userName');
    localStorage.removeItem('userEmail');
    router.push('/login');
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Link href="/dashboard" className="flex items-center gap-2">
            <AppLogo />
            <span className="text-lg font-semibold font-headline">MindMitra</span>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} legacyBehavior passHref>
                  <SidebarMenuButton
                    isActive={pathname === item.href}
                    tooltip={item.title}
                  >
                    <item.icon />
                    <span>{item.title}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
        <SidebarFooter className="!p-0">
          <SidebarMenu>
             <SidebarMenuItem>
                <Link href="/settings" legacyBehavior passHref>
                    <SidebarMenuButton
                        isActive={pathname === "/settings"}
                        tooltip={"Settings"}
                    >
                       <Settings />
                        <span>Settings</span>
                    </SidebarMenuButton>
                </Link>
             </SidebarMenuItem>
             <SidebarMenuItem>
                 <div className="flex items-center gap-3 px-2 py-2">
                    <Avatar className="w-8 h-8">
                        <AvatarImage src="https://picsum.photos/100/100" data-ai-hint="user avatar"/>
                        <AvatarFallback>{userName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                        <span className="text-sm font-semibold text-sidebar-foreground">{userName}</span>
                        <span className="text-xs text-muted-foreground">{userEmail}</span>
                    </div>
                 </div>
             </SidebarMenuItem>
              <SidebarMenuItem>
                <Button variant="outline" size="sm" className="w-full" onClick={handleLogout}>
                    Logout
                </Button>
             </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-16 items-center justify-between border-b bg-background/50 backdrop-blur-sm px-4 sm:px-6 sticky top-0 z-30">
          <div className="flex items-center gap-2">
            <SidebarTrigger />
            <h1 className="text-xl font-semibold font-headline">
              {navItems.find((item) => item.href === pathname)?.title || "MindMitra"}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <ThemeToggle />
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">{children}</main>
        <PanicButton />
      </SidebarInset>
    </SidebarProvider>
  );
}
