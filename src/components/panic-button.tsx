
"use client"

import { useState, useEffect } from "react";
import { AlertTriangle, Phone, Bot, MessageSquare } from "lucide-react"
import { useRouter } from "next/navigation"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"

export function PanicButton() {
  const router = useRouter();
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    // Check network status on mount and listen for changes
    const updateOnlineStatus = () => {
      setIsOnline(navigator.onLine);
    };
    window.addEventListener('online', updateOnlineStatus);
    window.addEventListener('offline', updateOnlineStatus);
    updateOnlineStatus(); // Set initial status

    return () => {
      window.removeEventListener('online', updateOnlineStatus);
      window.removeEventListener('offline', updateOnlineStatus);
    };
  }, []);


  const handleChat = () => {
    router.push('/chat');
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive" className="fixed bottom-6 right-6 h-16 w-auto px-6 rounded-full shadow-2xl z-50 animate-heartbeat">
            <AlertTriangle className="h-6 w-6 mr-3" />
            <span className="font-bold text-lg">Need Help?</span>
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you in a crisis?</AlertDialogTitle>
          <AlertDialogDescription>
            Help is available. Please choose an option below to get support immediately. Your safety is most important.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="grid grid-cols-1 gap-4">
            {!isOnline && (
                 <div className="rounded-lg border bg-destructive/10 text-destructive-foreground p-4 flex flex-col items-center justify-center text-center">
                    <MessageSquare className="w-8 h-8 mb-2 text-destructive"/>
                    <h3 className="font-semibold">You are Offline - Send SMS</h3>
                    <p className="text-sm text-destructive/80">Tap to send an SMS to a crisis line.</p>
                </div>
            )}
            <a href="tel:1800-599-0019" className="block">
                 <div className="h-full rounded-lg border bg-card text-card-foreground p-4 flex flex-col items-center justify-center text-center hover:bg-accent transition-colors">
                    <Phone className="w-8 h-8 mb-2 text-primary"/>
                    <h3 className="font-semibold">Call Helpline (24x7)</h3>
                    <p className="text-sm text-muted-foreground">KIRAN (Govt. of India)</p>
                </div>
            </a>
            <AlertDialogAction onClick={handleChat} asChild disabled={!isOnline}>
                 <div className="h-full rounded-lg border bg-card text-card-foreground p-4 flex flex-col items-center justify-center text-center hover:bg-accent transition-colors cursor-pointer data-[disabled]:opacity-50 data-[disabled]:cursor-not-allowed">
                    <Bot className="w-8 h-8 mb-2 text-primary"/>
                    <h3 className="font-semibold">Chat with Mitra AI</h3>
                    <p className="text-sm text-muted-foreground">Get instant calming support</p>
                </div>
            </AlertDialogAction>
        </div>
        <AlertDialogFooter>
          <AlertDialogCancel>Close</AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
