import { describe, it, expect, vi, beforeEach } from "vitest";
import { initQdrantCollection } from "../../services/qdrant.js";

// Mock config
vi.mock("../../config.js", () => ({
  default: {
    qdrant: {
      url: "http://localhost:6333",
      collection: "test-collection",
    },
  },
}));

// Create mocks for QdrantClient methods using vi.hoisted to avoid hoisting issues
const { mGetCollections, mCreateCollection } = vi.hoisted(() => {
  return {
    mGetCollections: vi.fn(),
    mCreateCollection: vi.fn(),
  };
});

// Mock QdrantClient constructor to return an object with our mocked methods
vi.mock("@qdrant/js-client-rest", () => {
  return {
    QdrantClient: class {
      getCollections = mGetCollections;
      createCollection = mCreateCollection;
    },
  };
});

describe("Qdrant Service", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe("initQdrantCollection", () => {
    it("should create collection if it does not exist", async () => {
      // Setup mock to return empty collections list
      mGetCollections.mockResolvedValue({ collections: [] });
      mCreateCollection.mockResolvedValue({});

      await initQdrantCollection();

      expect(mGetCollections).toHaveBeenCalled();
      expect(mCreateCollection).toHaveBeenCalledWith("test-collection", {
        vectors: {
          size: 1536,
          distance: "Cosine",
        },
      });
    });

    it("should not create collection if it already exists", async () => {
      // Setup mock to return existing collection
      mGetCollections.mockResolvedValue({
        collections: [{ name: "test-collection" }],
      });

      await initQdrantCollection();

      expect(mGetCollections).toHaveBeenCalled();
      expect(mCreateCollection).not.toHaveBeenCalled();
    });
  });
});
