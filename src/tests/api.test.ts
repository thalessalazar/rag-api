import request from 'supertest';
import app from '../app.js';
import { describe, it, expect } from 'vitest';

describe('API Routes', () => {
    it('GET / should return Hello Make it Real!', async () => {
        const response = await request(app).get('/');
        expect(response.status).toBe(200);
        expect(response.text).toBe('Hello Make it Real!');
    });
});
