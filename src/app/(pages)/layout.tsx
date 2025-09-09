
"use client"

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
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
  ChevronLeft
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
  useSidebar,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";
import type { NavItem } from "@/lib/types";
import { ThemeToggle } from "@/components/theme-toggle";
import { PanicButton } from "@/components/panic-button";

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
        <path d="M3.5 11.5a8.5 8.5 0 0 1 17 0" />
        <path d="M3.5 11.5V18a2 2 0 0 0 2 2h13a2 2 0 0 0 2-2v-6.5" />
        <path d="M12 2v2" />
        <path d="M12 11.5v-2a2.5 2.5 0 0 1 5 0v2" />
        <path d="M12 11.5v-2a2.5 2.5 0 0 0-5 0v2" />
        <path d="M8 9.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0z" />
        <path d="M17 9.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0z" />
        <path d="M12 14v4" />
        <path d="M10 16h4" />
        <path d="M12 4a2.5 2.5 0 0 1-2.5 2.5" />
        <path d="M12 4a2.5 2.5 0 0 0 2.5 2.5" />
    </svg>
)

const SidebarCollapseButton = () => {
    const { state, toggleSidebar } = useSidebar();
    
    if (state === 'expanded') {
        return (
            <button 
                onClick={toggleSidebar}
                className="absolute -right-3 top-1/2 -translate-y-1/2 bg-background border rounded-full p-0.5"
            >
                <ChevronLeft className="w-4 h-4"/>
            </button>
        )
    }

    return null
}

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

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
        <SidebarFooter>
          <p className="text-xs text-muted-foreground px-2">Your companion for mental wellness.</p>
        </SidebarFooter>
        <SidebarCollapseButton />
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center justify-between border-b bg-background/95 px-4 backdrop-blur-sm sm:px-6">
          <div className="flex items-center gap-2">
            <SidebarTrigger className="md:hidden" />
            <h1 className="text-lg font-semibold font-headline">
              {navItems.find((item) => item.href === pathname)?.title || "MindMitra"}
            </h1>
          </div>
          <div className="flex items-center gap-4">
            <PanicButton />
            <ThemeToggle />
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-4 sm:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
