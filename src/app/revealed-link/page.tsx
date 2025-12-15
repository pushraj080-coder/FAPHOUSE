'use client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from 'next/link';
import { Download } from "lucide-react";

const DOWNLOAD_LINK = "https://drive.google.com/file/d/1Vcs-YjuoHUpZjXOHuELN6uszFd42n5US/view?usp=sharing";

export default function RevealedLinkPage() {
  return (
    <main className="container mx-auto px-4 py-8 flex items-center justify-center min-h-screen">
      <Card className="w-full max-w-lg text-center">
        <CardHeader>
          <CardTitle className="text-3xl font-bold font-science-gothic text-primary">Your Download Link</CardTitle>
          <CardDescription>Click the button below to access your exclusive content.</CardDescription>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-6">
            This link provides access to the document associated with your revealed card. Please keep it safe.
          </p>
          <Button asChild size="lg">
            <Link href={DOWNLOAD_LINK} target="_blank" rel="noopener noreferrer">
              <Download className="mr-2 h-5 w-5" />
              Download Document
            </Link>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
