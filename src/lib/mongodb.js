import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI || "mongodb://localhost:27017/mydormie";

const client = new MongoClient(uri, {
  serverApi: {
    version: '1',
    strict: true,
    deprecationErrors: true,
  }
});

let db = null;

export async function connectToDatabase() {
  if (db) return db;

  try {
    await client.connect();
    console.log("MongoDB connected successfully");
    // Use 'test' database where the data was actually saved
    db = client.db("test");
    return db;
  } catch (error) {
    console.error("MongoDB connection failed:", error.message);
    throw error;
  }
}
