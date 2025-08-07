const { MongoClient } = require('mongodb');

const universities = [
  {
    name: "National University of Sciences & Technology",
    location: "Islamabad",
    address: "NUST Campus, Sector H-12, Islamabad",
    coordinates: {
      lat: 33.6844,
      lng: 73.0479
    }
  },
  {
    name: "Iqra University",
    location: "Islamabad", 
    address: "Iqra University Campus, Sector H-9, Islamabad",
    coordinates: {
      lat: 33.6844,
      lng: 73.0479
    }
  },
  {
    name: "COMSATS",
    location: "Islamabad",
    address: "COMSATS University Islamabad, Park Road, Islamabad",
    coordinates: {
      lat: 33.6844,
      lng: 73.0479
    }
  }
];

async function addUniversities() {
  const client = new MongoClient(process.env.MONGODB_URI || 'mongodb://localhost:27017/mydormie');
  
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    
    const db = client.db();
    const universitiesCollection = db.collection('universities');
    
    // Clear existing universities
    await universitiesCollection.deleteMany({});
    console.log('Cleared existing universities');
    
    // Add new universities
    for (const university of universities) {
      const result = await universitiesCollection.insertOne({
        ...university,
        createdAt: new Date()
      });
      console.log(`Added university: ${university.name} with ID: ${result.insertedId}`);
    }
    
    console.log('All universities added successfully!');
    
  } catch (error) {
    console.error('Error adding universities:', error);
  } finally {
    await client.close();
  }
}

// Run the script
addUniversities();

