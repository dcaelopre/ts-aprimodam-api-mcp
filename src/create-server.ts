import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import type { AprimoClient } from "./aprimo/client.js";
import { registerClassificationTools } from "./tools/classifications.js";
import { registerFieldDefinitionTools } from "./tools/field-definitions.js";
import { registerRecordTools } from "./tools/records.js";
import { registerSearchTools } from "./tools/search.js";
import { registerUploadTools } from "./tools/upload.js";

export function createServer(aprimo: AprimoClient): McpServer {
  const server = new McpServer(
    { name: "aprimo-dam-api-mcp", version: "0.1.0" },
    {
      instructions:
        "This server integrates with Aprimo DAM. Record IDs are GUIDs — do not guess them. Use search_records to find assets by keywords, get_field_definitions for schema discovery, and upload_file → create_record to add assets.",
    },
  );

  registerRecordTools(server, aprimo);
  registerUploadTools(server, aprimo);
  registerFieldDefinitionTools(server, aprimo);
  registerSearchTools(server, aprimo);
  registerClassificationTools(server, aprimo);
  return server;
}
