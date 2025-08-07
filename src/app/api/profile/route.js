import { connectToDatabase } from '@/lib/mongodb';

export async function POST(request) {
  try {
    const profileData = await request.json();
    const db = await connectToDatabase();
    const profileCollection = db.collection('profiles');

    // Create a profile document with the simplified structure
    const profile = {
      fullName: profileData.fullName,
      email: profileData.email,
      password: profileData.password,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await profileCollection.insertOne(profile);
    if (result.acknowledged) {
      return Response.json({
        success: true,
        message: "Profile added to database",
        profileId: result.insertedId
      }, { status: 201 });
    } else {
      throw new Error("Failed to add data to the Database");
    }
  } catch (error) {
    console.error(error);
    return Response.json({
      success: false,
      message: "Failed to add profile to database"
    }, { status: 500 });
  }
}
