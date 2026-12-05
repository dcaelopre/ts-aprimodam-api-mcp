import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import type { AprimoClient } from "../aprimo/client.js";

function jsonResult(data: unknown) {
  return {
    content: [{ type: "text" as const, text: JSON.stringify(data, null, 2) }],
  };
}

export function registerClassificationTools(server: McpServer, aprimo: AprimoClient): void {
  server.registerTool(
    "get_classification",
    {
      description:
        "Read an Aprimo DAM classification by ID. Returns the classification's name, identifier, labels, and name path in the classification tree.",
      inputSchema: {
        classification_id: z.string().describe("The Aprimo classification GUID"),
      },
      annotations: { readOnlyHint: true },
    },
    async ({ classification_id }, extra) => {
      const data = await aprimo.getClassification(classification_id, extra.signal);
      return jsonResult(data);
    },
  );
}
