import { connectToDatabase } from '@/lib/mongodb';

export async function GET() {
  try {
    const db = await connectToDatabase();
    const hostelsCollection = db.collection('hostels');
    const data = await hostelsCollection.find().toArray();
    
    return Response.json(data);
  } catch (error) {
    console.error('Error fetching hostels:', error);
    return Response.json(
      { success: false, message: 'Failed to fetch hostels' },
      { status: 500 }
    );
  }
}
