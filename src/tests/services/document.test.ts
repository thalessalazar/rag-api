import { describe, it, expect } from "vitest";
import { processDocument } from "../../services/document.js";

describe("Document Service", () => {
  describe("processDocument", () => {
    it("should process document and return success response", async () => {
      const params = {
        filePath: "/tmp/test.pdf",
        fileName: "test.pdf",
      };

      const result = await processDocument(params);

      expect(result).toEqual({
        success: true,
        documentId: "doc_123123123",
        chunksCount: 42,
        message: "Document processed successfully",
      });
    });
  });
});
