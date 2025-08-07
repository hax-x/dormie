import { connectToDatabase } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

export async function GET(request, { params }) {
  try {
    const db = await connectToDatabase();
    
    // Try to find hostels with universityId as string first, then as ObjectId
    let hostels = await db.collection('hostels')
      .find({ universityId: params.id })
      .toArray();
    
    // If no results found with string, try with ObjectId
    if (hostels.length === 0) {
      try {
        hostels = await db.collection('hostels')
          .find({ universityId: new ObjectId(params.id) })
          .toArray();
      } catch (objectIdError) {
        // If ObjectId conversion fails, return empty array
        console.log('ObjectId conversion failed, returning empty array');
      }
    }
    
    return Response.json(hostels);
  } catch (error) {
    console.error('Error fetching hostels by university:', error);
    return Response.json({ error: 'Failed to fetch hostels' }, { status: 500 });
  }
}
