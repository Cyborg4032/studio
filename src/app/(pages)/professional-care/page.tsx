"use client";

import Image from "next/image";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { professionals } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Phone, Video, Calendar } from "lucide-react";

export default function ProfessionalCarePage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Professional Care</h1>
        <p className="text-muted-foreground">
          Book a private session with a licensed mental health professional.
        </p>
      </div>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {professionals.map((pro) => (
          <Card key={pro.id} className="flex flex-col">
            <CardHeader className="items-center text-center">
              <Avatar className="w-24 h-24 mb-4">
                <AvatarImage src={pro.imageUrl} alt={pro.name} data-ai-hint="professional headshot"/>
                <AvatarFallback>{pro.name.charAt(0)}</AvatarFallback>
              </Avatar>
              <CardTitle>{pro.name}</CardTitle>
              <CardDescription>{pro.title}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
                <div className="flex flex-wrap justify-center gap-2">
                    {pro.specialties.map(specialty => (
                        <Badge key={specialty} variant="outline">{specialty}</Badge>
                    ))}
                </div>
                <p className="text-sm text-muted-foreground text-center">{pro.bio}</p>
            </CardContent>
            <CardFooter className="flex flex-col gap-2">
              <Button className="w-full">
                <Calendar className="mr-2" />
                Book Appointment
              </Button>
               <div className="flex w-full gap-2">
                 <Button variant="secondary" className="w-1/2">
                    <Phone className="mr-2"/> Call
                 </Button>
                 <Button variant="secondary" className="w-1/2">
                    <Video className="mr-2"/> Video
                 </Button>
               </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
