# Real Estate Property Management - MERN Stack Application

A full-stack web application for managing real estate properties with complete CRUD operations. Built with React, Node.js, Express, and MongoDB.

## Features

- ✅ **Complete CRUD Operations**: Create, Read, Update, and Delete properties
- ✅ **Property Management**: Manage property details including title, description, price, location, type, status, area, and images
- ✅ **Filtering**: Filter properties by type and status
- ✅ **Responsive Design**: Mobile-friendly UI built with Tailwind CSS
- ✅ **Error Handling**: Comprehensive error handling with user-friendly messages
- ✅ **Loading States**: Loading indicators for better UX
- ✅ **Form Validation**: Client-side form validation

## Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM for MongoDB
- **dotenv** - Environment variables
- **CORS** - Cross-origin resource sharing

### Frontend
- **React** - UI library
- **React Router** - Routing
- **Axios** - HTTP client
- **Tailwind CSS** - Styling framework

## Project Structure

```
real-estate-app/
├── server/
│   ├── config/
│   │   └── db.js              # MongoDB connection
│   ├── controllers/
│   │   └── propertyController.js  # Property CRUD logic
│   ├── data/
│   │   └── seed.js            # Database seeding script
│   ├── models/
│   │   └── Property.js        # Property schema
│   ├── routes/
│   │   └── propertyRoutes.js  # API routes
│   └── server.js              # Express server
├── client/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── PropertyCard.js
│   │   │   └── PropertyForm.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── AddProperty.js
│   │   │   ├── EditProperty.js
│   │   │   └── PropertyDetails.js
│   │   ├── services/
│   │   │   └── api.js         # Axios API configuration
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
├── package.json
├── .env.example
└── README.md
```

## Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas account)
- npm or yarn

### Step 1: Clone the Repository

```bash
git clone <repository-url>
cd real-estate-app
```

### Step 2: Install Dependencies

#### Install Backend Dependencies

```bash
npm install
```

#### Install Frontend Dependencies

```bash
cd client
npm install
cd ..
```

Or install all at once:

```bash
npm run install-all
```

### Step 3: Environment Configuration

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Edit `.env` and add your MongoDB connection string:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/real-estate
```

**For MongoDB Atlas (Cloud):**
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/real-estate?retryWrites=true&w=majority
```

### Step 4: Start MongoDB

Make sure MongoDB is running on your system:

**Local MongoDB:**
```bash
# Windows
net start MongoDB

# macOS (using Homebrew)
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

**Or use MongoDB Atlas** (cloud database - no local installation needed)

### Step 5: Seed the Database (Optional but Recommended)

Populate the database with sample test data for all property types and statuses:

```bash
npm run seed
```

This will:
- Clear existing properties (optional - you can modify the seed file to keep existing data)
- Add 15 sample properties covering:
  - All property types (Apartment, House, Plot, Commercial)
  - All statuses (Available, Sold, Rented)
  - Various price ranges and locations
  - Properties with and without images
  - Edge cases for testing

**Note:** You can run this command anytime to reset your database with fresh test data.

### Step 6: Run the Application

#### Option 1: Run Backend and Frontend Separately

**Terminal 1 - Backend:**
```bash
npm run dev
```
Server will run on `http://localhost:5000`

**Terminal 2 - Frontend:**
```bash
npm run client
```
Client will run on `http://localhost:3000`

#### Option 2: Run Both Together

You'll need to run them in separate terminals as shown above.

## API Endpoints

### Properties

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/properties` | Get all properties |
| GET | `/api/properties/:id` | Get property by ID |
| POST | `/api/properties` | Create new property |
| PUT | `/api/properties/:id` | Update property |
| DELETE | `/api/properties/:id` | Delete property |

### Example API Request

**Create Property:**
```bash
POST http://localhost:5000/api/properties
Content-Type: application/json

{
  "title": "Modern Apartment",
  "description": "Beautiful 2-bedroom apartment",
  "price": 250000,
  "location": "New York, NY",
  "propertyType": "Apartment",
  "status": "Available",
  "area": 1200,
  "images": ["https://example.com/image1.jpg"]
}
```

## Property Model

```javascript
{
  title: String (required),
  description: String,
  price: Number (required),
  location: String (required),
  propertyType: String (required) - ['Apartment', 'House', 'Plot', 'Commercial'],
  status: String (required) - ['Available', 'Sold', 'Rented'],
  area: Number,
  images: [String],
  createdAt: Date (auto-generated)
}
```

## Available Scripts

### Root Directory

- `npm start` - Start production server
- `npm run dev` - Start development server with nodemon
- `npm run client` - Start React development server
- `npm run seed` - Seed database with sample test data
- `npm run install-all` - Install both backend and frontend dependencies

### Client Directory

- `npm start` - Start React development server
- `npm run build` - Build for production
- `npm test` - Run tests

## Features in Detail

### Home Page
- Display all properties in a responsive grid layout
- Filter properties by type and status
- View property cards with key information
- Quick actions: View Details, Edit, Delete

### Add Property Page
- Form to add new properties
- Client-side validation
- Success/error messages
- Auto-redirect after successful creation

### Edit Property Page
- Pre-populated form with existing property data
- Update property information
- Validation and error handling

### Property Details Page
- Full property information display
- Large image gallery
- All property details
- Edit and Delete actions

## Troubleshooting

### MongoDB Connection Issues

1. **Check if MongoDB is running:**
   ```bash
   # Windows
   net start MongoDB
   
   # Check MongoDB service status
   ```

2. **Verify connection string in `.env` file**

3. **For MongoDB Atlas:**
   - Ensure your IP is whitelisted
   - Check username and password are correct
   - Verify network access settings

### Port Already in Use

If port 5000 or 3000 is already in use:

1. Change port in `.env` file (backend)
2. Change port in `client/package.json` scripts (frontend)

### CORS Errors

CORS is already configured in the backend. If you encounter CORS errors:
- Ensure backend is running on port 5000
- Check `proxy` setting in `client/package.json`

## Development Notes

- The application uses React Hooks for state management
- All forms are controlled components
- Error handling is implemented on both client and server
- Loading states provide better user experience
- Responsive design works on all screen sizes

## License

This project is open source and available under the MIT License.

## Author

Created as a full-stack MERN application demonstration.

---

**Happy Coding! 🏠**
