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
  Bot,
  Users,
  Briefcase,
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

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Link href="/dashboard" className="flex items-center gap-2">
            <Bot className="h-8 w-8 text-primary" />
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
