import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Order from '@/lib/models/Order';
import { withAdminProtection } from '@/lib/auth';

/**
 * PATCH to update order status (Admin only).
 */
export async function PATCH(req, { params }) {
  return withAdminProtection(async () => {
    try {
      const { id } = params;
      const { status } = await req.json();

      if (!status) {
        return NextResponse.json({ message: 'Missing status' }, { status: 400 });
      }

      await dbConnect();
      const order = await Order.findByIdAndUpdate(
        id,
        { status },
        { new: true }
      );

      if (!order) {
        return NextResponse.json({ message: 'Order not found' }, { status: 404 });
      }

      return NextResponse.json(order, { status: 200 });
    } catch (error) {
      console.error('Admin Order PATCH Error:', error);
      return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
  });
}
