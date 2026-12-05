import { mkdirSync } from "node:fs";
import path from "node:path";

mkdirSync(path.join(process.cwd(), "reports"), { recursive: true });

if (process.env.PREVIEW_SAFETY_REQUIRED === "1" || process.env.VERCEL_ENV === "preview") {
  console.info(`Preview build runtime: Node ${process.versions.node}; ${process.platform}/${process.arch}`);
}
