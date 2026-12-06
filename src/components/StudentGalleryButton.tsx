import { ArrowUpRight, Images } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function StudentGalleryButton() {
  return (
    <a
      href="/student-gallery/index.html"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-full border-2 border-primary/50 bg-background/70 px-8 text-sm font-medium text-primary shadow-sm backdrop-blur-sm transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
    >
      <Images aria-hidden="true" className="h-4 w-4 shrink-0" />
      Tap to open students gallery
      <ArrowUpRight aria-hidden="true" className="h-4 w-4 shrink-0" />
    </a>
  );
}
