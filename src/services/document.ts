interface ProcessDocumentParams {
  filePath: string;
  fileName: string;
}

interface UploadResponse {
  success: boolean;
  documentId: string;
  chunksCount: number;
  message?: string;
}

export async function processDocument(
  params: ProcessDocumentParams
): Promise<UploadResponse> {
  // Passo 1. load do arquivo PDF
  // Passo 2. Divisão do texto em chunks
  // Passo 3. Adiciona metadados nos chunks
  // Passo 4. Gera os embedding
  // Passo 5. Armazena embeddings vetorizados de busca no banco de dados

  return {
    success: true,
    documentId: "doc_123123123",
    chunksCount: 42,
    message: "Document processed successfully",
  };
}
