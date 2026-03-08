# Tenderpreneur - Government Tenders Web Application

A modern web application for browsing and subscribing to government tender notifications.

## Features

- **Browse Tenders**: View all active government tenders with comprehensive details
- **Advanced Filtering**: Filter by Category, Organ of State, Province, and more
- **Tender Details**: View tender information including:
  - Tender Number and Title
  - Organ of State
  - Tender Type and Category
  - Province
  - Closing Date
  - Briefing Session Details
  - Contact Information (Enquiries)
  - Downloadable Documents
- **Push Notifications**: Subscribe to get instant notifications for matching tenders
- **Notification Filters**: Customize which tenders you want to be notified about
- **Treasury API Integration**: Automatic synchronization with government treasury data

## Tech Stack

### Frontend
- **React 18** - UI library
- **Axios** - HTTP client for API communication
- **React Router** - Client-side routing
- **OneSignal SDK** - Push notifications
- **CSS3** - Responsive styling

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB ODM
- **OneSignal Node SDK** - Push notification service
- **Axios** - HTTP client for Treasury API calls

## Project Structure

```
tenderpreneur/
├── client/                     # React Frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── TenderList.js
│   │   │   ├── TenderCard.js
│   │   │   ├── FilterBar.js
│   │   │   └── SubscriptionModal.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── styles/
│   │   │   ├── TenderList.css
│   │   │   ├── TenderCard.css
│   │   │   ├── FilterBar.css
│   │   │   └── SubscriptionModal.css
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   ├── .env.example
│   └── package.json
│
├── server/                     # Express Backend
│   ├── config/
│   │   ├── onesignal.js
│   │   └── README.md
│   ├── models/
│   │   ├── Tender.js
│   │   └── Subscription.js
│   ├── controllers/
│   │   ├── tenderController.js
│   │   └── subscriptionController.js
│   ├── routes/
│   │   ├── tenderRoutes.js
│   │   ├── subscriptionRoutes.js
│   │   └── treazyAPIRoutes.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
├── .github/
│   └── copilot-instructions.md
├── README.md
└── package.json
```

## Prerequisites

- **Node.js** (v16+)
- **npm** (v8+)
- **MongoDB** (local or Atlas)
- **OneSignal** account (free tier available)
- **Government Treasury API** credentials (when integrated)

## Installation & Setup

### 1. Clone and Install Dependencies

```bash
# Install all dependencies
npm run install-all

# Or manually:
npm install
cd client && npm install
cd ../server && npm install
```

### 2. Configure Environment Variables

#### Client (.env in client/)
```bash
cp client/.env.example client/.env
```

Edit `client/.env`:
```
REACT_APP_API_URL=http://localhost:5000
REACT_APP_ONESIGNAL_APP_ID=your_onesignal_app_id
```

#### Server (.env in server/)
```bash
cp server/.env.example server/.env
```

Edit `server/.env`:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/tenderpreneur
TREASURY_API_URL=https://api.treasury.example.com
TREASURY_API_KEY=your_treasury_api_key
ONESIGNAL_APP_ID=your_app_id
ONESIGNAL_APP_AUTH_KEY=your_app_auth_key
ONESIGNAL_USER_AUTH_KEY=your_user_auth_key
```

### 3. Setup Services

#### MongoDB
- **Local**: Install MongoDB and start the service
- **Atlas**: Create a free cluster at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas) and use the connection string

#### OneSignal
1. Create a free account at [onesignal.com](https://onesignal.com)
2. Create a new Web app
3. Copy your App ID and API Keys to the `.env` file

### 4. Run the Application

```bash
# Run both frontend and backend concurrently
npm run dev

# Or run separately:
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend
npm run client
```

The application will be available at `http://localhost:3000`

## API Endpoints

### Tenders
- `GET /api/tenders` - Get all active tenders with filters
- `GET /api/tenders?category=XXX&organ=YYY&province=ZZZ` - Filter tenders
- `GET /api/tenders/filters` - Get available filter options
- `GET /api/tenders/:id` - Get tender details

### Subscriptions
- `POST /api/subscriptions/subscribe` - Subscribe to notifications
- `POST /api/subscriptions/unsubscribe` - Unsubscribe from notifications
- `GET /api/subscriptions?email=X` - Get subscription details
- `PUT /api/subscriptions` - Update subscription filters

### Treasury API Integration
- `POST /api/treasury/sync` - Sync tenders from treasury API

## Features Guide

### Browsing Tenders
1. Open the application
2. View the list of active tenders
3. Use filters to narrow down results by Category, Organ of State, or Province
4. Click "View Details" to see full tender information

### Subscribing to Notifications
1. Click the "📬 Subscribe to Notifications" button
2. Enter your email address
3. (Optional) Select filter preferences
4. OneSignal will request notification permissions
5. Confirm subscription

### Managing Subscriptions
- Update your preferences through the subscription modal
- Unsubscribe anytime by clicking the subscription button again
- Customize which tender types you want notifications for

## Database Schema

### Tender Model
```javascript
{
  tenderNumber: String,
  title: String,
  description: String,
  organOfState: String,
  category: String,
  province: String,
  tenderType: String,
  closingDate: Date,
  briefingSession: {
    dateTime: Date,
    venue: String
  },
  enquiries: {
    contactPerson: String,
    email: String,
    phone: String
  },
  documents: [{
    name: String,
    url: String,
    fileSize: String
  }],
  status: String // 'active', 'closed', 'awarded'
}
```

### Subscription Model
```javascript
{
  userId: String,
  email: String,
  onesignalPlayerId: String,
  filters: {
    categories: [String],
    organs: [String],
    provinces: [String]
  },
  isActive: Boolean
}
```

## Treasury API Integration

To integrate with a government treasury API:

1. Update `TREASURY_API_URL` and `TREASURY_API_KEY` in `.env`
2. Modify `server/routes/treazyAPIRoutes.js` to match your API's response format
3. Run the sync endpoint to import tenders:
   ```bash
   curl -X POST http://localhost:5000/api/treasury/sync
   ```

## Development

### Build Frontend
```bash
npm run build --prefix client
```

### Build Backend
```bash
npm run build --prefix server
```

### Run Tests (Coming Soon)
```bash
npm test
```

## Deployment

### Frontend (Vercel, Netlify, etc.)
```bash
npm run build --prefix client
# Deploy the build/ folder
```

### Backend (Heroku, Railway, AWS, etc.)
```bash
npm start --prefix server
```

## Environment Variables Reference

### Client
| Variable | Description | Example |
|----------|-------------|---------|
| REACT_APP_API_URL | Backend API URL | http://localhost:5000 |
| REACT_APP_ONESIGNAL_APP_ID | OneSignal Application ID | a1b2c3d4-e5f6-7890 |

### Server
| Variable | Description | Example |
|----------|-------------|---------|
| PORT | Server port | 5000 |
| NODE_ENV | Environment | development/production |
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/tenderpreneur |
| TREASURY_API_URL | Treasury API endpoint | https://api.treasury.gov.za |
| TREASURY_API_KEY | Treasury API key | abc123... |
| ONESIGNAL_APP_ID | OneSignal App ID | a1b2c3d4-e5f6-7890 |
| ONESIGNAL_APP_AUTH_KEY | OneSignal App Auth Key | xxx... |
| ONESIGNAL_USER_AUTH_KEY | OneSignal User Auth Key | yyy... |

## Troubleshooting

### MongoDB Connection Failed
- Ensure MongoDB is running locally or verify Atlas connection string
- Check firewall/network settings

### OneSignal Not Sending Notifications
- Verify App ID and Auth Keys in `.env`
- Ensure notifications are enabled in browser
- Check OneSignal dashboard for errors

### CORS Errors
- Verify `REACT_APP_API_URL` matches your backend URL
- Ensure backend has CORS enabled (already configured)

### Treasury API Sync Not Working
- Verify API credentials and endpoint URL
- Check API response format matches the expected schema
- Review server logs for errors

## Future Enhancements

- [ ] User authentication and accounts
- [ ] Save favorite tenders
- [ ] Email digest subscriptions
- [ ] Tender comparison tool
- [ ] Mobile native apps
- [ ] Advanced analytics
- [ ] Bid management system
- [ ] Document comparison tool

## Support

For issues or questions:
1. Check existing GitHub issues
2. Create a new issue with detailed description
3. Contact support team

## License

MIT License - See LICENSE file for details

## Credits

Built with React, Node.js, and OneSignal for government tender transparency.
