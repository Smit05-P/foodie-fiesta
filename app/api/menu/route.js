import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Dish from '@/lib/models/Dish';

export async function GET(req) {
  try {
    await dbConnect();
    
    const { searchParams } = new URL(req.url);
    const category = searchParams.get('category');
    
    let query = {};
    if (category && category !== 'All') {
      query.category = category;
    }

    const dishes = await Dish.find(query).sort({ rating: -1 });

    return NextResponse.json(dishes, { status: 200 });
  } catch (error) {
    console.error('Menu GET Error:', error);
    return NextResponse.json(
      { message: 'Failed to fetch menu items' },
      { status: 500 }
    );
  }
}

// Optional: Protected POST route for adding menu items (Admin only)
export async function POST(req) {
  try {
    // Note: In production, check session for admin role here
    await dbConnect();
    const body = await req.json();
    
    const dish = await Dish.create(body);
    
    return NextResponse.json(dish, { status: 201 });
  } catch (error) {
    console.error('Menu POST Error:', error);
    return NextResponse.json(
      { message: 'Failed to create menu item' },
      { status: 500 }
    );
  }
}
