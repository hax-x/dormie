import { connectToDatabase } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

export async function GET(request, { params }) {
  try {
    const db = await connectToDatabase();
    const university = await db.collection('universities')
      .findOne({ _id: new ObjectId(params.id) });
    
    if (!university) {
      return Response.json({ error: 'University not found' }, { status: 404 });
    }
    
    return Response.json(university);
  } catch (error) {
    console.error('Error fetching university:', error);
    return Response.json({ error: 'Failed to fetch university' }, { status: 500 });
  }
}

