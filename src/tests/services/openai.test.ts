import { describe, it, expect, vi } from 'vitest';
import * as openaiService from '../../services/openai.js';

// Mock the dependencies
vi.mock('@langchain/openai', () => {
  return {
    ChatOpenAI: vi.fn(),
    OpenAIEmbeddings: vi.fn(),
  };
});

// Mock config
vi.mock('../../config.js', () => ({
  default: {
    openai: {
      apiKey: 'test-api-key',
    },
  },
}));

describe('OpenAI Service', () => {
  it('should export embedding instance', () => {
    expect(openaiService.embedding).toBeDefined();
  });

  it('should export llm instance', () => {
    expect(openaiService.llm).toBeDefined();
  });
});
