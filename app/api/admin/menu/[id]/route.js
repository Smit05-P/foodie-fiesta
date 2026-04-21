import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Dish from '@/lib/models/Dish';
import { withAdminProtection } from '@/lib/auth';

/**
 * PATCH to update a specific dish.
 */
export async function PATCH(req, { params }) {
  return withAdminProtection(async () => {
    try {
      await dbConnect();
      const { id } = params;
      const body = await req.json();

      const updatedDish = await Dish.findByIdAndUpdate(
        id,
        { $set: body },
        { new: true, runValidators: true }
      );

      if (!updatedDish) {
        return NextResponse.json({ error: 'Dish not found' }, { status: 404 });
      }

      return NextResponse.json(updatedDish);
    } catch (error) {
      console.error('Error updating dish:', error);
      return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
  });
}

/**
 * DELETE a specific dish.
 */
export async function DELETE(req, { params }) {
  return withAdminProtection(async () => {
    try {
      await dbConnect();
      const { id } = params;

      const deletedDish = await Dish.findByIdAndDelete(id);

      if (!deletedDish) {
        return NextResponse.json({ error: 'Dish not found' }, { status: 404 });
      }

      return NextResponse.json({ message: 'Dish deleted successfully' });
    } catch (error) {
      console.error('Error deleting dish:', error);
      return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
    }
  });
}
