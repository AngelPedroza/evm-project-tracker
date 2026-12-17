import { envSchema } from '../../../src/config/env.js';

const VALID_URI = 'mongodb://localhost:27017/evm_project_tracker';

describe('envSchema', () => {
  it('accepts a MongoDB URI and applies the default port', () => {
    const env = envSchema.parse({ MONGODB_URI: VALID_URI });

    expect(env).toEqual({ PORT: 3000, MONGODB_URI: VALID_URI });
  });

  it('rejects a missing MongoDB URI and names the variable', () => {
    const result = envSchema.safeParse({});

    expect(result.success).toBe(false);
    expect(result.error?.issues[0].message).toBe('MONGODB_URI is required');
  });
});
