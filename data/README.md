# Hostel Data Import Guide

## 📊 Step 1: Prepare Your Google Sheets Data

### Export from Google Sheets:
1. **NUST Hostels Sheet**: File → Download → CSV → Save as `nust-hostels.csv`
2. **COMSATS & Iqra Hostels Sheet**: File → Download → CSV → Save as `comsats-iqra-hostels.csv`

### Required CSV Columns:
```
Name,Contact No,Location,Google Maps Link,Type
```

### Column Descriptions:
- **Name**: Hostel name (e.g., "Student Hostel ABC")
- **Contact No**: Phone number (e.g., "+92-300-1234567")
- **Location**: Address (e.g., "Sector H-12, Islamabad")
- **Google Maps Link**: Full Google Maps URL
- **Type**: "Boys", "Girls", or "Mixed"

## 🚀 Step 2: Import Data

### Replace Template Files:
1. Replace `nust-hostels.csv` with your actual NUST hostels data
2. Replace `comsats-iqra-hostels.csv` with your actual COMSATS & Iqra hostels data

### Run Import Script:
```bash
node scripts/import-hostels.js import
```

## 📸 Step 3: Add Photos (Optional)

### Generate Photo Filenames:
```bash
node scripts/import-hostels.js photos
```

### Add Photos:
1. Place hostel photos in `public/images/hostels/`
2. Use the generated filenames (e.g., `student-hostel-abc.jpg`)
3. Supported formats: JPG, PNG, WebP

## 📋 Example CSV Format:

```csv
Name,Contact No,Location,Google Maps Link,Type
Student Hostel ABC,+92-300-1234567,Sector H-12 Islamabad,https://maps.google.com/abc,Boys
Girls Hostel XYZ,+92-300-1234568,Sector H-12 Islamabad,https://maps.google.com/xyz,Girls
Mixed Hostel 123,+92-300-1234569,Park Road Islamabad,https://maps.google.com/123,Mixed
```

## 🔧 Troubleshooting

### Common Issues:
1. **CSV Encoding**: Ensure files are saved as UTF-8
2. **Column Names**: Must match exactly (case-sensitive)
3. **Empty Fields**: Use empty strings, not "N/A" or "None"

### Validation:
- Script will show import summary
- Check console for any errors
- Verify data in MongoDB after import

## 📁 File Structure:
```
data/
├── nust-hostels.csv          # Your NUST hostels data
├── comsats-iqra-hostels.csv  # Your COMSATS & Iqra hostels data
└── README.md                 # This guide

public/images/hostels/        # Hostel photos (after photo generation)
├── student-hostel-abc.jpg
├── girls-hostel-xyz.jpg
└── mixed-hostel-123.jpg
```
