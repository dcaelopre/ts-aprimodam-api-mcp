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
        "Read an Aprimo DAM classification by ID. Returns the classification's name, identifier, labels, and name path in the classification tree. Does not include child values — use get_classification_children for those.",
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

  server.registerTool(
    "get_classification_children",
    {
      description:
        "List the direct child classifications of an Aprimo DAM classification. Use this to read the selectable values of a classification list field (e.g. the options under a root node). Call again on a child ID to go deeper.",
      inputSchema: {
        classification_id: z.string().describe("The parent classification GUID"),
        page: z.number().int().min(1).default(1).describe("Page number"),
        page_size: z
          .number()
          .int()
          .min(1)
          .max(500)
          .default(100)
          .describe("Results per page"),
      },
      annotations: { readOnlyHint: true },
    },
    async ({ classification_id, page, page_size }, extra) => {
      const data = await aprimo.getClassificationChildren(classification_id, {
        page,
        pageSize: page_size,
        signal: extra.signal,
      });
      return jsonResult(data);
    },
  );
}
