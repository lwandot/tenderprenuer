# Getting Started with Tenderpreneur

## Overview
This guide will help you set up and run the Tenderpreneur application locally.

## Prerequisites
- **Node.js v16+** - [Download](https://nodejs.org/)
- **npm v8+** - Comes with Node.js
- **MongoDB** - Either [local](https://docs.mongodb.com/manual/installation/) or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free)
- **Git** - [Download](https://git-scm.com/)

## Step 1: Clone the Project

```bash
cd c:\Users\Administrator\PersonalProjects\tenderpreneur
```

## Step 2: Install Dependencies

```bash
# Install all packages at once
npm run install-all

# OR install manually
npm install
cd client && npm install
cd ../server && npm install
```

## Step 3: Configure Environment Variables

### Backend Configuration

1. Create `.env` file in `server/` directory:
```bash
cd server
cp .env.example .env
```

2. Edit `server/.env` and update:
```
MONGODB_URI=mongodb://localhost:27017/tenderpreneur
ONESIGNAL_APP_ID=your_app_id
ONESIGNAL_APP_AUTH_KEY=your_app_auth_key
ONESIGNAL_USER_AUTH_KEY=your_user_auth_key
TREASURY_API_URL=https://api.treasury.example.com (placeholder for now)
```

### Frontend Configuration

1. Create `.env` file in `client/` directory:
```bash
cd ../client
cp .env.example .env
```

2. Edit `client/.env`:
```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_ONESIGNAL_APP_ID=your_onesignal_app_id
```

## Step 4: Setup Required Services

### MongoDB Setup

**Option A: Local MongoDB**
```bash
# Windows - Download from https://www.mongodb.com/try/download/community
# Follow installation instructions
# MongoDB will run on localhost:27017
```

**Option B: MongoDB Atlas (Cloud)**
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create free account
3. Create a new cluster
4. Get connection string
5. Update `MONGODB_URI` in `server/.env`

Example: `mongodb+srv://user:password@cluster.mongodb.net/tenderpreneur`

### OneSignal Setup

1. Sign up at [OneSignal](https://onesignal.com) (free tier available)
2. Create a new Web App
3. Configure Web Push Options
4. Get your credentials:
   - App ID
   - App Auth Key
   - User Auth Key
5. Update `.env` files with these values

## Step 5: Run the Application

### Option A: Run Both Frontend & Backend Together
```bash
# From root directory
npm run dev
```

This will start:
- Backend: `http://localhost:5000`
- Frontend: `http://localhost:3000`

### Option B: Run Separately (in different terminals)

**Terminal 1 - Backend:**
```bash
npm run server
```

**Terminal 2 - Frontend:**
```bash
npm run client
```

## Step 6: Access the Application

Open your browser and go to: **`http://localhost:3000`**

### First Time Features
- ✅ View list of active tenders (sample data needed)
- ✅ Filter by Category, Organ of State, Province
- ✅ Click tenders to view full details
- ✅ Subscribe to push notifications

## Common Issues & Solutions

### "Cannot find module 'express'"
```bash
cd server
npm install
```

### "MongoDB connection failed"
- Ensure MongoDB is running
- Check connection string in `.env`
- For Atlas: Whitelist your IP in Database Access

### "OneSignal App ID not found"
- Check that `.env` files are created (not `.env.example`)
- Restart the development server
- Clear browser cache

### "CORS error when calling API"
- Ensure backend is running on port 5000
- Check `REACT_APP_API_URL` matches backend URL

### "Port already in use"
- Backend: Change PORT in `server/.env`
- Frontend: `PORT=3001 npm start --prefix client`

## Development Workflow

### Making Changes

**Backend Changes:**
- Edit files in `server/`
- Server auto-restarts with nodemon
- Test endpoints with browser or Postman

**Frontend Changes:**
- Edit files in `client/src/`
- React hot-reloads automatically
- Changes visible immediately in browser

### Testing the Tender List

1. Add sample data to MongoDB:
```javascript
// In MongoDB, insert sample document:
db.tenders.insertOne({
  tenderNumber: "TSH-2024-001",
  title: "Supply of Office Equipment",
  organOfState: "Department of Finance",
  category: "Goods",
  province: "Gauteng",
  closingDate: new Date("2024-04-15"),
  status: "active"
})
```

2. Visit `http://localhost:3000` to see the tender

### Testing Notifications

1. Subscribe via the modal on the app
2. Check OneSignal dashboard for subscription
3. Send test notification from OneSignal dashboard
4. Check browser notifications

## Next Steps

1. **Integrate Treasury API**:
   - Update `TREASURY_API_URL` with real endpoint
   - Modify sync endpoint to match API format
   - Run: `curl -X POST http://localhost:5000/api/treasury/sync`

2. **Add Authentication**:
   - Implement JWT tokens
   - Add login/register endpoints
   - Secure sensitive routes

3. **Deploy Application**:
   - Frontend: Vercel, Netlify, or AWS S3
   - Backend: Heroku, Railway, or AWS Lambda
   - Database: MongoDB Atlas

4. **Add More Features**:
   - User favorites/bookmarks
   - Email digests
   - Tender comparison
   - Tender alerts with custom keywords

## Useful Commands

```bash
# View logs
npm run dev       # Shows both server and client logs

# Stop servers
Ctrl+C            # Stops current process
# For background: kill terminal

# Clear MongoDB data (optional)
# Connect to MongoDB and run: db.tenders.deleteMany({})

# View running processes
netstat -ano | findstr :5000    # Windows - check port 5000
lsof -i :5000                   # Mac/Linux

# Kill process on port 5000
taskkill /PID <PID> /F          # Windows
kill -9 <PID>                   # Mac/Linux
```

## File Structure Reference

```
tenderpreneur/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── services/       # API service
│   │   ├── styles/         # CSS files
│   │   ├── App.js
│   │   └── index.js
│   ├── public/             # Static files
│   ├── .env                # Client config (DO NOT COMMIT)
│   ├── .env.example        # Template
│   └── package.json
│
├── server/                 # Express backend
│   ├── config/             # Configuration
│   ├── models/             # DB schemas
│   ├── controllers/        # Business logic
│   ├── routes/             # API endpoints
│   ├── server.js           # Entry point
│   ├── .env                # Server config (DO NOT COMMIT)
│   ├── .env.example        # Template
│   └── package.json
│
├── .github/
│   └── copilot-instructions.md
├── .gitignore
├── docker-compose.yml
├── README.md               # Main docs
└── package.json
```

## Getting Help

- Check the [main README.md](README.md) for API documentation
- See [client/README.md](client/README.md) for frontend details
- See [server/README.md](server/README.md) for backend details
- Check browser console (F12) for errors
- Check terminal output for server errors

## Ready to Deploy?

See [DEPLOYMENT.md](DEPLOYMENT.md) for cloud deployment instructions (to be created).

Happy coding! 🚀
