"use client";

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { communityGroups } from "@/lib/data";
import { Users, PlusCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function CommunityPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold font-headline">Community Groups</h1>
        <p className="text-muted-foreground">
          Find anonymous peer support groups based on shared interests and regions.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {communityGroups.map((group) => (
          <Card key={group.id} className="flex flex-col">
            <CardHeader>
              <CardTitle>{group.name}</CardTitle>
              <CardDescription>{group.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="flex items-center text-sm text-muted-foreground">
                <Users className="w-4 h-4 mr-2" />
                <span>{group.memberCount} members</span>
              </div>
            </CardContent>
            <CardFooter className="flex-col items-start gap-2">
                <div className="flex flex-wrap gap-2">
                    {group.tags.map(tag => (
                        <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                </div>
               <Button className="w-full mt-4">
                <PlusCircle className="mr-2" />
                Join Group
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
