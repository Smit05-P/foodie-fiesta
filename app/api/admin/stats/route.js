import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Order from '@/lib/models/Order';
import User from '@/lib/models/User';
import Dish from '@/lib/models/Dish';
import { withAdminProtection } from '@/lib/auth';

/**
 * GET admin stats for the dashboard overview.
 */
export async function GET() {
  return withAdminProtection(async () => {
    try {
      await dbConnect();

      // 1. Core Metrics
      const totalOrders = await Order.countDocuments({});
      const totalUsers = await User.countDocuments({});
      const activeMenuItems = await Dish.countDocuments({});

      // Calculate Total Revenue
      const revenueData = await Order.aggregate([
        { $match: { paymentStatus: 'paid' } },
        { $group: { _id: null, total: { $sum: '$totalAmount' } } }
      ]);
      const totalRevenue = revenueData[0]?.total || 0;

      // 2. Sales Data for Chart (Last 7 Days)
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

      const salesByDay = await Order.aggregate([
        { 
          $match: { 
            createdAt: { $gte: sevenDaysAgo },
            paymentStatus: 'paid' 
          } 
        },
        {
          $group: {
            _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
            revenue: { $sum: "$totalAmount" },
            count: { $sum: 1 }
          }
        },
        { $sort: { "_id": 1 } }
      ]);

      // Format for Recharts
      const chartData = salesByDay.map(day => ({
        date: day._id,
        revenue: day.revenue,
        orders: day.count
      }));

      // 3. Recent Orders
      const recentOrders = await Order.find({})
        .populate('userId', 'name')
        .sort({ createdAt: -1 })
        .limit(5);

      return NextResponse.json({
        metrics: {
          totalRevenue,
          totalOrders,
          totalUsers,
          activeMenuItems
        },
        chartData,
        recentOrders
      }, { status: 200 });

    } catch (error) {
      console.error('Admin Stats GET Error:', error);
      return NextResponse.json({ message: 'Internal Server Error' }, { status: 500 });
    }
  });
}
