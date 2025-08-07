import { connectToDatabase } from '@/lib/mongodb';

export async function POST(request) {
  try {
    const { email } = await request.json();
    const db = await connectToDatabase();
    const profile = await db.collection('profiles').findOne({ email });

    if (!profile) {
      return Response.json({
        success: false,
        message: "Profile not found",
      }, { status: 404 });
    }

    return Response.json({
      success: true,
      profile,
    });
  } catch (error) {
    console.error(error);
    return Response.json({
      success: false,
      message: "Internal server error",
    }, { status: 500 });
  }
}
