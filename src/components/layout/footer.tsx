import Link from "next/link";
import { Instagram } from "lucide-react";
import { Button } from "../ui/button";

export function Footer() {
  return (
    <footer className="border-t py-6 md:px-8 md:py-8 animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
      <div className="container flex flex-col items-center justify-center gap-4">
        <div className="flex flex-col md:flex-row items-center gap-4">
            <p className="text-balance text-center text-sm leading-loose text-muted-foreground">
            Need help? Contact our support team on Instagram.
            </p>
            <a
            href="https://www.instagram.com/pf5.2"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-medium text-primary underline-offset-4 hover:underline"
            >
            <Instagram className="h-4 w-4" />
            @pf5.2
            </a>
        </div>
        <div className="mt-4">
            <Button variant="outline" asChild>
                <Link href="/about">About Us</Link>
            </Button>
        </div>
      </div>
    </footer>
  );
}
