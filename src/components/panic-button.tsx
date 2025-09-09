"use client"

import { AlertTriangle } from "lucide-react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button"

export function PanicButton() {
  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive" size="icon" className="rounded-full w-12 h-12 flex items-center justify-center animate-heartbeat">
          <AlertTriangle className="h-5 w-5" />
          <span className="sr-only">Panic Button</span>
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Immediate Support Available</AlertDialogTitle>
          <AlertDialogDescription>
            If you are in a crisis or any other person may be in danger, please don't use this app. These resources can provide you with immediate help.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="space-y-4 text-sm">
          <div className="font-semibold">KIRAN Mental Health Helpline (Govt. of India):</div>
          <p>
            A 24/7 helpline providing support for anxiety, stress, depression, suicidal thoughts and other mental health concerns.
          </p>
          <p>
            Phone: <a href="tel:1800-599-0019" className="text-primary underline">1800-599-0019</a>
          </p>
        </div>
        <AlertDialogFooter>
          <AlertDialogAction>Close</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
