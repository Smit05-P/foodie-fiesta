import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import dbConnect from '@/lib/db';
import User from '@/lib/models/User';
import { z } from 'zod';

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export async function POST(req) {
  try {
    await dbConnect();
    
    let body;
    try {
      body = await req.json();
    } catch (e) {
      return NextResponse.json(
        { message: 'Invalid JSON body', error: 'Invalid JSON body' },
        { status: 400 }
      );
    }

    // 1. Validate Input
    const validation = registerSchema.safeParse(body);
    if (!validation.success) {
      const errorMessage = validation.error.issues[0]?.message || 'Validation failed';
      return NextResponse.json(
        { message: errorMessage, error: errorMessage },
        { status: 400 }
      );
    }

    const { name, email, password } = validation.data;

    // 2. Check if user exists
    const userExists = await User.findOne({ email });
    if (userExists) {
      return NextResponse.json(
        { message: 'User already exists', error: 'User already exists' },
        { status: 400 }
      );
    }

    // 3. Hash Password
    const hashedPassword = await bcrypt.hash(password, 12);

    // 4. Create User
    const user = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    return NextResponse.json(
      { message: 'User registered successfully', user: { id: user._id.toString(), name: user.name, email: user.email } },
      { status: 201 }
    );
  } catch (error) {
    console.error('Registration Error:', error);
    const msg = error.message || 'Internal Server Error';
    return NextResponse.json(
      { message: msg, error: msg },
      { status: 500 }
    );
  }
}
