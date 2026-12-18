"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

export function BackButton({ label, fallback }: { label: string; fallback: string }) {
  const router = useRouter();
  return (
    <Button variant="secondary" onClick={() => (history.length > 1 ? router.back() : router.push(fallback))}>
      <Icon name="back" className="h-4 w-4 rtl:rotate-180" />
      {label}
    </Button>
  );
}
