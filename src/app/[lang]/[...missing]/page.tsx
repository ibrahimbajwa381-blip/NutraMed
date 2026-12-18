import { notFound } from "next/navigation";

// Any unknown /en/* or /ur/* path renders the localized not-found page.
export default function Missing() {
  notFound();
}
