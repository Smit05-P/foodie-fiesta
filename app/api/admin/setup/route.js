import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import dbConnect from '@/lib/db';
import User from '@/lib/models/User';

/**
 * SEED ROUTE: Accessing this route in development will create the primary admin user.
 * GET /api/admin/setup
 */
export async function GET() {
  try {
    await dbConnect();

    const adminEmail = 'admin@foodiefiesta.com';
    const adminPassword = 'admin123';

    // 1. Check if admin already exists
    const existingAdmin = await User.findOne({ email: adminEmail });

    if (existingAdmin) {
      // Ensure existing one has admin role
      if (existingAdmin.role !== 'admin') {
        existingAdmin.role = 'admin';
        await existingAdmin.save();
        return NextResponse.json({ 
          message: 'Existing user promoted to Admin', 
          credentials: { email: adminEmail, password: 'Used existing password' } 
        });
      }
      return NextResponse.json({ 
        message: 'Admin account already exists', 
        credentials: { email: adminEmail, password: 'Refer to your initial setup' } 
      });
    }

    // 2. Hash Password
    const hashedPassword = await bcrypt.hash(adminPassword, 12);

    // 3. Create Admin
    const admin = await User.create({
      name: 'Fiesta Admin',
      email: adminEmail,
      password: hashedPassword,
      role: 'admin',
    });

    return NextResponse.json({
      message: 'Initial Admin Account Created Successfully!',
      credentials: {
        email: adminEmail,
        password: adminPassword,
        role: 'admin'
      },
      instructions: 'Please log in at /login and then visit /admin'
    }, { status: 201 });

  } catch (error) {
    return NextResponse.json({ 
      message: 'Internal Server Error',
      error: error.message,
      stack: process.env.NODE_ENV === 'development' ? error.stack : undefined
    }, { status: 500 });
  }
}
