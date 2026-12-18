import NextLink from "next/link";
import { localePath, type Locale } from "@/lib/i18n";
import { lang } from "next/root-params";
import type { ComponentProps } from "react";

/** Server-only link that prefixes the current locale: <Link href="/contact"> → /ur/contact. */
export async function Link({ href, ...rest }: Omit<ComponentProps<typeof NextLink>, "href"> & { href: string }) {
  return <NextLink href={localePath((await lang()) as Locale, href)} {...rest} />;
}
