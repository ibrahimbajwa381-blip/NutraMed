// Runs the Postman API tests against a running site. Usage: npm run test:api  (BASE_URL defaults to http://localhost:3000)
// Credentials come from .env: the first ADMIN_EMAIL with ADMIN_PASSWORD, and USER_EMAIL / USER_PASSWORD (a visitor account).
import { spawnSync } from "node:child_process";

const env = process.env;
const missing = ["ADMIN_EMAIL", "ADMIN_PASSWORD", "USER_EMAIL", "USER_PASSWORD"].filter((k) => !env[k]);
if (missing.length) {
  console.error(`Missing in .env: ${missing.join(", ")}`);
  process.exit(1);
}
const vars = {
  baseUrl: env.BASE_URL ?? "http://localhost:3000",
  adminEmail: env.ADMIN_EMAIL.split(",")[0].trim(),
  adminPassword: env.ADMIN_PASSWORD,
  userEmail: env.USER_EMAIL,
  userPassword: env.USER_PASSWORD,
};
// Extra arguments (e.g. -i "<folder>", --output <dir>) go straight to `postman collection run`.
const args = ["collection", "run", "postman/admin-crud-negative.postman_collection.json", ...Object.entries(vars).flatMap(([k, v]) => ["--env-var", `${k}=${v}`]), ...process.argv.slice(2)];
const run = spawnSync("postman", args, { stdio: "inherit" });
process.exit(run.status ?? 1);
