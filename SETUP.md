# MyDormie Setup Guide

## Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- MongoDB (local or cloud instance)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd dormie-nextjs
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Setup**
   Create a `.env.local` file in the root directory with the following variables:
   ```env
   # MongoDB Connection String
   MONGODB_URI=mongodb://localhost:27017/mydormie
   
   # Optional: Override Firebase config if needed
   # FIREBASE_API_KEY=your_firebase_api_key
   # FIREBASE_AUTH_DOMAIN=your_firebase_auth_domain
   # FIREBASE_PROJECT_ID=your_firebase_project_id
   # FIREBASE_STORAGE_BUCKET=your_firebase_storage_bucket
   # FIREBASE_MESSAGING_SENDER_ID=your_firebase_messaging_sender_id
   # FIREBASE_APP_ID=your_firebase_app_id
   # FIREBASE_MEASUREMENT_ID=your_firebase_measurement_id
   ```

4. **Database Setup**
   - Ensure MongoDB is running
   - The application will automatically create the necessary collections
   - You may need to populate the database with sample data for:
     - `hostels` collection
     - `unihostels` collection  
     - `universities` collection
     - `profiles` collection

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## Database Collections

The application uses the following MongoDB collections:

- **hostels**: Regular hostel listings
- **unihostels**: University-specific hostel listings
- **universities**: University information
- **profiles**: User profile data

## Features Fixed

- ✅ Missing globals.css file created
- ✅ Tailwind CSS configuration added
- ✅ PostCSS configuration corrected
- ✅ User authentication state management improved
- ✅ API error handling enhanced
- ✅ Image fallback handling added
- ✅ Component state initialization fixed

## Troubleshooting

1. **MongoDB Connection Issues**
   - Ensure MongoDB is running
   - Check your connection string in `.env.local`
   - Verify network connectivity if using cloud MongoDB

2. **Firebase Authentication Issues**
   - Verify Firebase configuration in `src/lib/firebase.js`
   - Ensure Firebase project is properly set up
   - Check if email verification is enabled

3. **Styling Issues**
   - Run `npm run build` to check for CSS compilation errors
   - Clear browser cache if styles aren't loading

4. **API Errors**
   - Check browser console for detailed error messages
   - Verify API routes are working in Network tab
   - Ensure database collections exist and have data

## Development

- **Build for production**: `npm run build`
- **Start production server**: `npm start`
- **Run linting**: `npm run lint`
