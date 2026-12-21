import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// Minimal config: no incremental cache backend yet (DB-backed pages are force-dynamic).
export default defineCloudflareConfig();
