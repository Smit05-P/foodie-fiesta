import { NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';
import dbConnect from '@/lib/db';
import Order from '@/lib/models/Order';

export async function POST(req) {
  try {
    const session = await getServerSession(authOptions);
    if (!session) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    await dbConnect();
    const { orderId, paymentId, simulateFailure } = await req.json();

    if (!orderId || !paymentId) {
      return NextResponse.json({ message: 'Missing orderId or paymentId' }, { status: 400 });
    }

    // Simulate network delay for payment verification
    await new Promise(resolve => setTimeout(resolve, 2000));

    // 1. Find the order
    const order = await Order.findOne({ _id: orderId, userId: session.user.id });

    if (!order) {
      return NextResponse.json({ message: 'Order not found' }, { status: 404 });
    }

    // 2. Handle Simulation Failure
    if (simulateFailure) {
      order.status = 'cancelled';
      order.paymentStatus = 'failed';
      await order.save();
      return NextResponse.json({ 
        message: 'Payment simulation failure: Transaction rejected by card issuer.' 
      }, { status: 400 });
    }

    // 3. Update status (Success)
    order.status = 'confirmed';
    order.paymentStatus = 'paid';
    order.paymentId = paymentId;
    await order.save();

    return NextResponse.json({ 
      message: 'Payment verified and order confirmed', 
      order 
    }, { status: 200 });
  } catch (error) {
    console.error('Payment Verification Error:', error);
    return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
  }
}
