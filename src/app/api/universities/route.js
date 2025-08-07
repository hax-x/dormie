import { connectToDatabase } from '@/lib/mongodb';

export async function GET() {
  try {
    const db = await connectToDatabase();
    const universitiesCollection = db.collection('universities');
    const data = await universitiesCollection.find().toArray();
    
    return Response.json(data);
  } catch (error) {
    console.error('Error fetching universities:', error);
    return Response.json(
      { success: false, message: 'Failed to fetch universities' },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const universityData = await request.json();
    const db = await connectToDatabase();
    const universitiesCollection = db.collection('universities');

    const university = {
      name: universityData.name,
      location: universityData.location,
      address: universityData.address,
      coordinates: universityData.coordinates || null,
      createdAt: new Date()
    };

    const result = await universitiesCollection.insertOne(university);
    if (result.acknowledged) {
      return Response.json({
        success: true,
        message: "University added successfully",
        universityId: result.insertedId
      }, { status: 201 });
    } else {
      throw new Error("Failed to add university to database");
    }
  } catch (error) {
    console.error(error);
    return Response.json({
      success: false,
      message: "Failed to add university to database"
    }, { status: 500 });
  }
}
