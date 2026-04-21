import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Order from '@/lib/models/Order';
import { withAdminProtection } from '@/lib/auth';

/**
 * GET all orders for the admin dashboard.
 */
export async function GET() {
  return withAdminProtection(async () => {
    try {
      await dbConnect();
      const orders = await Order.find({})
        .populate('userId', 'name email')
        .sort({ createdAt: -1 });
      
      return NextResponse.json(orders, { status: 200 });
    } catch (error) {
      console.error('Admin Orders GET Error:', error);
      return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
  });
}
