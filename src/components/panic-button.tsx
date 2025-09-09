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
        <Button variant="destructive" className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4" />
          <span>Panic</span>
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
          <div className="font-semibold">KIRAN Mental Health Helpline:</div>
          <p>
            A 24/7 helpline for mental health support.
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
