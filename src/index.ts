import { config as loadEnv } from "dotenv";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { AprimoClient } from "./aprimo/client.js";
import { loadConfig } from "./config.js";
import { createServer } from "./create-server.js";

// Claude launches this process with an arbitrary working directory.
// Load .env from the project root, and do not override env already set by the client.
const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
loadEnv({ path: resolve(projectRoot, ".env"), quiet: true });

async function main(): Promise<void> {
  const aprimo = new AprimoClient(loadConfig());
  const server = createServer(aprimo);
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Aprimo DAM MCP server running on stdio");
}

main().catch((error: unknown) => {
  const message = error instanceof Error ? error.message : "Failed to start stdio MCP server";
  console.error(message);
  process.exit(1);
});
