import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/lib/models/User';
import { withAdminProtection } from '@/lib/auth';

/**
 * GET all users for admin management.
 */
export async function GET() {
  return withAdminProtection(async () => {
    try {
      await dbConnect();
      const users = await User.find({}).sort({ createdAt: -1 });
      return NextResponse.json(users, { status: 200 });
    } catch (error) {
      console.error('Admin Users GET Error:', error);
      return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
  });
}

/**
 * PATCH to update user role.
 */
export async function PATCH(req) {
  return withAdminProtection(async () => {
    try {
      const { userId, role } = await req.json();

      if (!userId || !role) {
        return NextResponse.json({ message: 'Missing userId or role' }, { status: 400 });
      }

      await dbConnect();
      const user = await User.findByIdAndUpdate(userId, { role }, { new: true });

      if (!user) {
        return NextResponse.json({ message: 'User not found' }, { status: 404 });
      }

      return NextResponse.json(user, { status: 200 });
    } catch (error) {
      console.error('Admin Users PATCH Error:', error);
      return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
  });
}
