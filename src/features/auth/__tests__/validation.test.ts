import { loginSchema, registerSchema } from '../validation';

const validRegistration = {
  firstName: 'Osal',
  lastName: 'Geesara',
  username: 'osal_g',
  email: 'osal@example.com',
  password: 'cooking123',
  confirmPassword: 'cooking123',
};

function firstError(result: { success: boolean; error?: { issues: { path: PropertyKey[]; message: string }[] } }, field: string) {
  return result.error?.issues.find((issue) => issue.path[0] === field)?.message;
}

describe('loginSchema', () => {
  it('accepts a DummyJSON demo login', () => {
    expect(loginSchema.safeParse({ username: 'emilys', password: 'emilyspass' }).success).toBe(true);
  });

  it('asks for a username and password when both are empty', () => {
    const result = loginSchema.safeParse({ username: '', password: '' });
    expect(firstError(result, 'username')).toBe('Enter your username');
    expect(firstError(result, 'password')).toBe('Enter your password');
  });

  it('treats a username of only spaces as empty', () => {
    const result = loginSchema.safeParse({ username: '   ', password: 'emilyspass' });
    expect(firstError(result, 'username')).toBe('Enter your username');
  });
});

describe('registerSchema', () => {
  it('accepts a complete, valid form', () => {
    expect(registerSchema.safeParse(validRegistration).success).toBe(true);
  });

  it('rejects an invalid email address', () => {
    const result = registerSchema.safeParse({ ...validRegistration, email: 'osal@' });
    expect(firstError(result, 'email')).toBe('Enter a valid email address');
  });

  it('requires a password with a letter and a number', () => {
    const result = registerSchema.safeParse({
      ...validRegistration,
      password: 'cookingtime',
      confirmPassword: 'cookingtime',
    });
    expect(firstError(result, 'password')).toBe('Password must include a number');
  });

  it('reports mismatched passwords on the confirm field', () => {
    const result = registerSchema.safeParse({ ...validRegistration, confirmPassword: 'cooking124' });
    expect(firstError(result, 'confirmPassword')).toBe('Passwords do not match');
  });

  it('rejects usernames with symbols other than underscores', () => {
    const result = registerSchema.safeParse({ ...validRegistration, username: 'osal-g!' });
    expect(firstError(result, 'username')).toBe('Use only letters, numbers and underscores');
  });
});
