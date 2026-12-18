import { redirect } from "next/navigation";
import { getI18n } from "@/lib/dictionaries";
import { localePath } from "@/lib/i18n";

// /login is the sign-in page at /account: admins land on /admin after signing in, visitors on /dashboard.
export default async function Login() {
  const { lang } = await getI18n();
  redirect(localePath(lang, "/account"));
}
