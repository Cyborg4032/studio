
"use client"

import { AlertTriangle, Phone, Bot, Search } from "lucide-react"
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

  const handleChat = () => {
    router.push('/chat');
  }

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive" className="relative h-12 w-12 rounded-full p-0">
            <div className="absolute inset-0 rounded-full bg-destructive/50 animate-pulse"></div>
            <div className="relative flex items-center justify-center h-full w-full bg-destructive rounded-full">
                <AlertTriangle className="h-6 w-6 text-destructive-foreground" />
            </div>
            <span className="sr-only">Panic Button</span>
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you sure you need urgent help?</AlertDialogTitle>
          <AlertDialogDescription>
            If you are in a crisis or any other person may be in danger, please use these resources to get immediate help.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <a href="tel:1800-599-0019" className="block">
                 <div className="h-full rounded-lg border bg-card text-card-foreground p-4 flex flex-col items-center justify-center text-center hover:bg-accent transition-colors">
                    <Phone className="w-8 h-8 mb-2 text-primary"/>
                    <h3 className="font-semibold">Call Helpline</h3>
                    <p className="text-sm text-muted-foreground">KIRAN (Govt. of India)</p>
                </div>
            </a>
            <AlertDialogAction onClick={handleChat} asChild>
                 <div className="h-full rounded-lg border bg-card text-card-foreground p-4 flex flex-col items-center justify-center text-center hover:bg-accent transition-colors cursor-pointer">
                    <Bot className="w-8 h-8 mb-2 text-primary"/>
                    <h3 className="font-semibold">Chat with AI</h3>
                    <p className="text-sm text-muted-foreground">Get instant support</p>
                </div>
            </AlertDialogAction>
             <div className="h-full rounded-lg border bg-card text-card-foreground p-4 flex flex-col items-center justify-center text-center hover:bg-accent transition-colors opacity-50 cursor-not-allowed col-span-full">
                <Search className="w-8 h-8 mb-2 text-primary"/>
                <h3 className="font-semibold">Find Local Resources</h3>
                <p className="text-sm text-muted-foreground">(Coming Soon)</p>
            </div>
        </div>
        <AlertDialogFooter>
          <AlertDialogCancel>Close</AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
