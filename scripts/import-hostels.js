const { MongoClient } = require('mongodb');
const fs = require('fs');
const path = require('path');

// University mapping for easy reference
const UNIVERSITY_MAP = {
  'NUST': '6898883fed465d6f4f9cd130', // National University of Sciences & Technology
  'COMSATS': '68988840ed465d6f4f9cd132',
  'Iqra': '6898883fed465d6f4f9cd131' // Iqra University
};

// Function to parse CSV data
function parseCSV(csvContent) {
  const lines = csvContent.split('\n').filter(line => line.trim());
  const headers = lines[0].split(',').map(h => h.trim().replace(/"/g, ''));
  const data = [];
  
  for (let i = 1; i < lines.length; i++) {
    const values = lines[i].split(',').map(v => v.trim().replace(/"/g, ''));
    const row = {};
    headers.forEach((header, index) => {
      row[header] = values[index] || '';
    });
    data.push(row);
  }
  
  return data;
}

// Function to clean and validate hostel data
function processHostelData(rawData, universityId, universityName = null) {
  return rawData
    .filter(hostel => hostel['Hostel Name'] && hostel['Hostel Name'].trim() !== '') // Filter out empty rows
    .map((hostel, index) => ({
      name: hostel['Hostel Name'] || hostel.Name || hostel.name || `Hostel ${index + 1}`,
      contactNo: hostel['Contact No.'] || hostel['Contact No'] || hostel.contactNo || hostel.contact || '',
      location: hostel.Location || hostel.location || hostel['Hostel Name'] || '', // Use hostel name as location if no location provided
      googleMapsLink: hostel['Google Maps Link'] || hostel.googleMapsLink || hostel.mapsLink || '',
      type: (hostel['type of Hostel'] || hostel.Type || hostel.type || 'Mixed').toLowerCase(),
      universityId: universityId,
      image: null, // Will be set later when photos are added
      createdAt: new Date(),
      updatedAt: new Date()
    }));
}

// Function to import hostels from CSV file
async function importHostelsFromCSV(filePath, universityId, universityName = null) {
  try {
    const csvContent = fs.readFileSync(filePath, 'utf-8');
    const rawData = parseCSV(csvContent);
    const processedData = processHostelData(rawData, universityId, universityName);
    
    console.log(`Processing ${processedData.length} hostels from ${path.basename(filePath)}`);
    
    return processedData;
  } catch (error) {
    console.error(`Error processing ${filePath}:`, error);
    return [];
  }
}

// Main import function
async function importAllHostels() {
  const client = new MongoClient(process.env.MONGODB_URI || 'mongodb://localhost:27017/mydormie');
  
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    
    const db = client.db();
    const hostelsCollection = db.collection('hostels');
    
    // Clear existing hostels
    await hostelsCollection.deleteMany({});
    console.log('Cleared existing hostels');
    
    let totalImported = 0;
    
    // Import NUST hostels
    const nustHostelsPath = path.join(__dirname, '../data/nust-hostels.csv');
    if (fs.existsSync(nustHostelsPath)) {
      const nustHostels = await importHostelsFromCSV(nustHostelsPath, UNIVERSITY_MAP.NUST);
      if (nustHostels.length > 0) {
        const result = await hostelsCollection.insertMany(nustHostels);
        console.log(`✅ Imported ${result.insertedCount} hostels for NUST`);
        totalImported += result.insertedCount;
      }
    } else {
      console.log('⚠️  NUST hostels CSV not found. Please place nust-hostels.csv in the data/ folder');
    }
    
    // Import COMSATS & Iqra hostels
    const comsatsIqraHostelsPath = path.join(__dirname, '../data/comsats-iqra-hostels.csv');
    if (fs.existsSync(comsatsIqraHostelsPath)) {
      const csvContent = fs.readFileSync(comsatsIqraHostelsPath, 'utf-8');
      const rawData = parseCSV(csvContent);
      
      // Split hostels between COMSATS and Iqra - for now, assign all to both universities
      // since they share the same area and hostels serve both universities
      const comsatsHostels = rawData
        .filter(hostel => hostel['Hostel Name'] && hostel['Hostel Name'].trim() !== '');
      
      const iqraHostels = rawData
        .filter(hostel => hostel['Hostel Name'] && hostel['Hostel Name'].trim() !== '');
      
      // Import COMSATS hostels
      if (comsatsHostels.length > 0) {
        const processedComsatsHostels = processHostelData(comsatsHostels, UNIVERSITY_MAP.COMSATS);
        const result = await hostelsCollection.insertMany(processedComsatsHostels);
        console.log(`✅ Imported ${result.insertedCount} hostels for COMSATS`);
        totalImported += result.insertedCount;
      }
      
      // Import Iqra hostels
      if (iqraHostels.length > 0) {
        const processedIqraHostels = processHostelData(iqraHostels, UNIVERSITY_MAP.Iqra);
        const result = await hostelsCollection.insertMany(processedIqraHostels);
        console.log(`✅ Imported ${result.insertedCount} hostels for Iqra University`);
        totalImported += result.insertedCount;
      }
      
    } else {
      console.log('⚠️  COMSATS & Iqra hostels CSV not found. Please place comsats-iqra-hostels.csv in the data/ folder');
    }
    
    console.log(`\n🎉 Total hostels imported: ${totalImported}`);
    
    // Show summary
    const summary = await hostelsCollection.aggregate([
      {
        $group: {
          _id: '$universityId',
          count: { $sum: 1 }
        }
      }
    ]).toArray();
    
    console.log('\n📊 Import Summary:');
    for (const item of summary) {
      const university = Object.entries(UNIVERSITY_MAP).find(([key, value]) => value === item._id.toString());
      console.log(`  ${university ? university[0] : 'Unknown'}: ${item.count} hostels`);
    }
    
  } catch (error) {
    console.error('Error importing hostels:', error);
  } finally {
    await client.close();
  }
}

// Function to add photos to existing hostels
async function addPhotosToHostels() {
  const client = new MongoClient(process.env.MONGODB_URI || 'mongodb://localhost:27017/mydormie');
  
  try {
    await client.connect();
    console.log('Connected to MongoDB');
    
    const db = client.db();
    const hostelsCollection = db.collection('hostels');
    
    // Get all hostels
    const hostels = await hostelsCollection.find({}).toArray();
    
    console.log(`Found ${hostels.length} hostels to update with photos`);
    
    for (const hostel of hostels) {
      // Generate photo filename based on hostel name
      const photoFilename = hostel.name
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, '')
        .replace(/\s+/g, '-')
        .replace(/^-+|-+$/g, '') + '.jpg';
      
      // Update hostel with photo filename
      await hostelsCollection.updateOne(
        { _id: hostel._id },
        { 
          $set: { 
            image: photoFilename,
            updatedAt: new Date()
          }
        }
      );
      
      console.log(`✅ Updated ${hostel.name} with photo: ${photoFilename}`);
    }
    
    console.log('\n🎉 All hostels updated with photo filenames!');
    console.log('📸 Next step: Place photos in public/images/hostels/ with the generated filenames');
    
  } catch (error) {
    console.error('Error adding photos to hostels:', error);
  } finally {
    await client.close();
  }
}

// CLI interface
const command = process.argv[2];

if (command === 'import') {
  importAllHostels();
} else if (command === 'photos') {
  addPhotosToHostels();
} else {
  console.log(`
🚀 Hostel Import Script

Usage:
  node scripts/import-hostels.js import    - Import hostels from CSV files
  node scripts/import-hostels.js photos    - Add photo filenames to existing hostels

Setup:
  1. Create data/ folder in project root
  2. Place your CSV files:
     - data/nust-hostels.csv
     - data/comsats-iqra-hostels.csv
  3. Run: node scripts/import-hostels.js import
  4. For photos: node scripts/import-hostels.js photos
  `);
}
