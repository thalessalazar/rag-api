import dotenv from "dotenv";

dotenv.config();

const FILE_SIZE_LIMIT_20MB = 20 * 1024 * 1024;

interface Config {
  openai: {
    apiKey: string;
  };
  qdrant: {
    url: string;
    collection: string;
  };
  server: {
    port: number;
  };
  uploads: {
    directory: string;
    maxFileSize: number;
  };
}

const config: Config = {
  openai: {
    apiKey: process.env.OPENAI_API_KEY || "",
  },
  qdrant: {
    url: process.env.QDRANT_URL || "",
    collection: process.env.QDRANT_COLLECTION || "",
  },
  server: {
    port: Number(process.env.PORT) || 3000,
  },
  uploads: {
    directory: process.env.UPLOADS_DIRECTORY || "./uploads",
    maxFileSize: FILE_SIZE_LIMIT_20MB,
  },
};

export default config;
