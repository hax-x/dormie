import { connectToDatabase } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

export async function POST(request) {
  try {
    const { id } = await request.json();
    const db = await connectToDatabase();
    const hostelCollection = db.collection("unihostels");
    const hostelData = await hostelCollection.findOne({ _id: new ObjectId(id) });
    
    if (!hostelData) {
      return Response.json({ success: false, message: "Hostel not found" }, { status: 404 });
    }
    
    return Response.json(hostelData);
  } catch (error) {
    console.error("Error fetching hostel:", error);
    return Response.json({ success: false, message: "Failed to fetch hostel" }, { status: 500 });
  }
}
