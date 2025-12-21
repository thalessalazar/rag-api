import { QdrantClient } from "@qdrant/js-client-rest";
import config from "../config.js";

export const qdrantClient = new QdrantClient({
  url: config.qdrant.url,
});

export async function initQdrantCollection() {
  const collections = await qdrantClient.getCollections();
  const exists = collections.collections.find(
    (collection) => collection.name === config.qdrant.collection
  );

  if (!exists) {
    await qdrantClient.createCollection(config.qdrant.collection, {
      vectors: {
        size: 1536,
        distance: "Cosine",
      },
    });

    console.log(`Collection created ${config.qdrant.collection} at Qdrant`);
  } else {
    console.log(
      `Collection ${config.qdrant.collection} already exist at Qdrant`
    );
  }
}
