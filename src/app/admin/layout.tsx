import type { Metadata } from "next";
import "../globals.css";
import { script, manrope, heading } from "@/lib/fonts";

export const metadata: Metadata = {
  title: { default: "Admin · Dr. Aymen", template: "%s · Admin · Dr. Aymen" },
  robots: { index: false, follow: false },
};

// Admin Panel and Traffic Dashboard: English only (FR-23). Data and sign-in go through /api.
export default function AdminRootLayout({ children }: LayoutProps<"/admin">) {
  return (
    <html lang="en" dir="ltr" className={`${script.variable} ${manrope.variable} ${heading.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
