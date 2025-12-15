import { describe, it, expect, beforeEach, vi } from 'vitest';
import { isAuthRequired, isClerkConfigured } from './auth.js';

describe('auth', () => {
  describe('isAuthRequired', () => {
    it('should always return true', () => {
      expect(isAuthRequired()).toBe(true);
    });
  });

  describe('isClerkConfigured', () => {
    beforeEach(() => {
      // Reset environment variables before each test
      vi.stubEnv('CLERK_SECRET_KEY', '');
      vi.stubEnv('CLERK_PUBLISHABLE_KEY', '');
    });

    it('should return false when CLERK_SECRET_KEY is not set', () => {
      delete process.env.CLERK_SECRET_KEY;
      expect(isClerkConfigured()).toBe(false);
    });

    it('should return false when CLERK_SECRET_KEY is empty string', () => {
      process.env.CLERK_SECRET_KEY = '';
      expect(isClerkConfigured()).toBe(false);
    });

    it('should return true when CLERK_SECRET_KEY is set', () => {
      process.env.CLERK_SECRET_KEY = 'sk_test_123';
      expect(isClerkConfigured()).toBe(true);
    });
  });

  // Note: verifyAuth and checkUserPermissions require actual Clerk API calls
  // and should be tested with integration tests or mocked Clerk client
  describe('verifyAuth', () => {
    it('should be defined', async () => {
      const { verifyAuth } = await import('./auth.js');
      expect(verifyAuth).toBeDefined();
      expect(typeof verifyAuth).toBe('function');
    });
  });

  describe('checkUserPermissions', () => {
    it('should be defined', async () => {
      const { checkUserPermissions } = await import('./auth.js');
      expect(checkUserPermissions).toBeDefined();
      expect(typeof checkUserPermissions).toBe('function');
    });
  });

  describe('getClerkClient', () => {
    it('should return a Clerk client instance', async () => {
      const { getClerkClient } = await import('./auth.js');
      const client = getClerkClient();
      expect(client).toBeDefined();
    });
  });
});
