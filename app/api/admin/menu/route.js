import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Dish from '@/lib/models/Dish';
import { withAdminProtection } from '@/lib/auth';

/**
 * GET all dishes for the admin menu manager.
 */
export async function GET() {
  return withAdminProtection(async () => {
    try {
      await dbConnect();
      const dishes = await Dish.find({}).sort({ createdAt: -1 });
      return NextResponse.json(dishes);
    } catch (error) {
      console.error('Error fetching admin menu:', error);
      return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
  });
}

/**
 * POST a new dish to the menu.
 */
export async function POST(req) {
  return withAdminProtection(async () => {
    try {
      await dbConnect();
      const body = await req.json();
      
      // Basic validation
      const { name, description, price, category, image } = body;
      if (!name || !description || !price || !category || !image) {
        return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
      }

      const dish = await Dish.create(body);
      return NextResponse.json(dish, { status: 201 });
    } catch (error) {
      console.error('Error creating dish:', error);
      if (error.name === 'ValidationError') {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
  });
}
