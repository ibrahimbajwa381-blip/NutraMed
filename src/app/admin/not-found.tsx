import Link from "next/link";
import { buttonClass } from "@/components/ui/Button";

export default function AdminNotFound() {
  return (
    <div className="flex min-h-[60dvh] flex-col items-center justify-center gap-4 p-8 text-center">
      <p aria-hidden className="font-display text-8xl font-semibold text-deep-sage">404</p>
      <h1 className="font-display text-3xl font-semibold">This admin page does not exist</h1>
      <Link href="/admin" className={buttonClass("primary")}>Back to overview</Link>
    </div>
  );
}
