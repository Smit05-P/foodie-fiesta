import { NextResponse } from 'next/server';

// Mock everything before importing the route
jest.mock('next/server', () => ({
  NextResponse: {
    json: jest.fn((data, options) => ({
      data,
      status: options?.status || 200,
      json: async () => data,
    })),
  },
}));

jest.mock('@/lib/db', () => jest.fn());
jest.mock('@/lib/models/User', () => ({
    findOne: jest.fn(),
    create: jest.fn(),
}));
jest.mock('bcryptjs');

import { POST } from '@/app/api/register/route';
import User from '@/lib/models/User';
import bcrypt from 'bcryptjs';

describe('POST /api/register', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should return 400 if validation fails (short password)', async () => {
    const req = {
      json: jest.fn().mockResolvedValue({
        name: 'Test User',
        email: 'test@example.com',
        password: '123', // Too short
      }),
    };

    const response = await POST(req);

    expect(response.status).toBe(400);
    expect(response.data.message).toBeDefined();
  });

  it('should return 400 if user already exists', async () => {
    const req = {
      json: jest.fn().mockResolvedValue({
        name: 'Test User',
        email: 'existing@example.com',
        password: 'password123',
      }),
    };

    User.findOne.mockResolvedValue({ email: 'existing@example.com' });

    const response = await POST(req);

    expect(response.status).toBe(400);
    expect(response.data.message).toBe('User already exists');
  });

  it('should create a user and return 201 on success', async () => {
    const req = {
      json: jest.fn().mockResolvedValue({
        name: 'New User',
        email: 'new@example.com',
        password: 'password123',
      }),
    };

    User.findOne.mockResolvedValue(null);
    bcrypt.hash.mockResolvedValue('hashed_password');
    User.create.mockResolvedValue({
      _id: { toString: () => 'user_id' },
      name: 'New User',
      email: 'new@example.com',
    });

    const response = await POST(req);

    expect(response.status).toBe(201);
    expect(response.data.message).toBe('User registered successfully');
    expect(User.create).toHaveBeenCalledWith(expect.objectContaining({
      name: 'New User',
      email: 'new@example.com',
      password: 'hashed_password',
    }));
  });
});
