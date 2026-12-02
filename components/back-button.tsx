"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type BackButtonProps = {
  /** Fallback destination when there is no in-app history to go back to. */
  href?: string;
  className?: string;
};

export default function BackButton({ href, className }: BackButtonProps) {
  const router = useRouter();

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back();
      return;
    }

    if (href) router.push(href);
  };

  return (
    <Button
      type="button"
      variant="outline"
      size="icon"
      onClick={handleBack}
      aria-label="Go back"
      title="Go back"
      className={cn("text-[#94A3B8]", className)}
    >
      <ArrowLeft aria-hidden="true" />
    </Button>
  );
}
