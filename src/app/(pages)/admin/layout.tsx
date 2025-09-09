
"use client"

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Settings,
  ShieldCheck,
  BrainCircuit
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
import type { NavItem } from "@/lib/types";
import { ThemeToggle } from "@/components/theme-toggle";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";
import { PanicButton } from "@/components/panic-button";

const navItems: NavItem[] = [
  { title: "Analytics", href: "/admin", icon: LayoutDashboard },
  { title: "User Management", href: "/admin/users", icon: Users },
];

const AppLogo = () => (
    <div className="flex items-center justify-center h-10 w-10 bg-gradient-to-br from-gray-700 to-gray-900 rounded-lg">
        <BrainCircuit className="h-6 w-6 text-teal-400" />
    </div>
)

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();

  React.useEffect(() => {
    const role = localStorage.getItem('userRole');
    if (role !== 'admin') {
      router.push('/login');
    }
  }, [router]);

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    router.push('/login');
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Link href="/admin" className="flex items-center gap-2">
            <AppLogo />
            <div className="flex flex-col">
              <span className="text-lg font-semibold font-headline">MindMitra</span>
              <span className="text-xs text-teal-400 font-semibold">Admin Panel</span>
            </div>
          </Link>
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {navItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} legacyBehavior passHref>
                  <SidebarMenuButton
                    isActive={pathname.startsWith(item.href)}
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
                       <AvatarFallback><ShieldCheck /></AvatarFallback>
                    </Avatar>
                    <div className="flex flex-col">
                        <span className="text-sm font-semibold text-sidebar-foreground">Admin</span>
                        <span className="text-xs text-muted-foreground">admin@mitra.com</span>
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
            <SidebarTrigger className="md:hidden" />
            <h1 className="text-xl font-semibold font-headline">
              {navItems.find((item) => pathname.startsWith(item.href))?.title || "Admin"}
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
