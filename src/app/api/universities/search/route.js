import { connectToDatabase } from '@/lib/mongodb';

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const query = searchParams.get('q');
  
  if (!query) {
    return Response.json({ error: 'Search query is required' }, { status: 400 });
  }
  
  try {
    const db = await connectToDatabase();
    const universities = await db.collection('universities')
      .find({ 
        name: { $regex: query, $options: 'i' } 
      })
      .toArray();
    
    return Response.json(universities);
  } catch (error) {
    console.error('Error searching universities:', error);
    return Response.json({ error: 'Search failed' }, { status: 500 });
  }
}
