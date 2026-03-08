# Tenderpreneur Server Documentation

## Project Overview

The Express.js backend API for the Tenderpreneur application. Responsibilities:
- Tender data management
- Subscription/notification management
- Treasury API integration
- Push notification dispatch via OneSignal

## Quick Start

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Configure environment variables (see below)

# Start development server
npm run dev
```

Server runs on `http://localhost:5000`

## Project Structure

```
├── config/
│   ├── onesignal.js         # OneSignal SDK setup
│   └── README.md
├── models/
│   ├── Tender.js            # Tender MongoDB schema
│   └── Subscription.js      # Subscription schema
├── controllers/
│   ├── tenderController.js  # Tender business logic
│   └── subscriptionController.js
├── routes/
│   ├── tenderRoutes.js      # Tender endpoints
│   ├── subscriptionRoutes.js
│   └── treazyAPIRoutes.js   # Treasury API integration
├── server.js                # Express app setup
├── .env.example
├── package.json
└── README.md
```

## Environment Variables

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/tenderpreneur

# Treasury API
TREASURY_API_URL=https://api.treasury.example.com
TREASURY_API_KEY=your_api_key

# OneSignal
ONESIGNAL_APP_ID=your_app_id
ONESIGNAL_APP_AUTH_KEY=your_app_auth_key
ONESIGNAL_USER_AUTH_KEY=your_user_auth_key
```

## API Endpoints

### Tenders

#### GET /api/tenders
Get all active tenders with filtering and pagination.

**Query Parameters:**
- `category` - Filter by tender category
- `organ` - Filter by organ of state
- `province` - Filter by province
- `status` - Tender status (default: 'active')
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 20)

**Response:**
```json
{
  "data": [
    {
      "_id": "...",
      "tenderNumber": "TSH-2024-001",
      "title": "Supply of IT Equipment",
      "organOfState": "Department of Finance",
      "category": "Goods",
      "province": "Gauteng",
      "closingDate": "2024-03-15T17:00:00Z",
      "status": "active"
    }
  ],
  "pagination": {
    "total": 150,
    "page": 1,
    "limit": 20,
    "pages": 8
  }
}
```

#### GET /api/tenders/filters
Get available filter options.

**Response:**
```json
{
  "categories": ["Goods", "Services", "Works"],
  "organs": ["Department of Finance", "Department of Health"],
  "provinces": ["Gauteng", "Western Cape", "KwaZulu-Natal"]
}
```

#### GET /api/tenders/:id
Get detailed information for a specific tender.

**Response:**
```json
{
  "_id": "...",
  "tenderNumber": "TSH-2024-001",
  "title": "Supply of IT Equipment",
  "description": "...",
  "organOfState": "Department of Finance",
  "category": "Goods",
  "province": "Gauteng",
  "tenderType": "Open Competitive Bidding",
  "closingDate": "2024-03-15T17:00:00Z",
  "briefingSession": {
    "dateTime": "2024-03-08T10:00:00Z",
    "venue": "Room 101, Finance Building"
  },
  "enquiries": {
    "contactPerson": "John Doe",
    "email": "john@example.com",
    "phone": "+27123456789"
  },
  "documents": [
    {
      "name": "Tender Document.pdf",
      "url": "https://...",
      "fileSize": "2.5MB"
    }
  ],
  "status": "active"
}
```

### Subscriptions

#### POST /api/subscriptions/subscribe
Create or update a subscription to tender notifications.

**Request Body:**
```json
{
  "email": "user@example.com",
  "onesignalPlayerId": "player-id-from-onesignal",
  "filters": {
    "categories": ["Goods"],
    "organs": ["Department of Finance"],
    "provinces": ["Gauteng"]
  }
}
```

**Response:**
```json
{
  "message": "Subscribed successfully",
  "subscription": {
    "_id": "...",
    "email": "user@example.com",
    "isActive": true,
    "filters": {...}
  }
}
```

#### POST /api/subscriptions/unsubscribe
Deactivate a subscription.

**Request Body:**
```json
{
  "email": "user@example.com"
}
```

#### GET /api/subscriptions
Get subscription details for an email.

**Query Parameters:**
- `email` - User email address

**Response:**
```json
{
  "_id": "...",
  "email": "user@example.com",
  "onesignalPlayerId": "...",
  "filters": {...},
  "isActive": true
}
```

#### PUT /api/subscriptions
Update subscription filters.

**Request Body:**
```json
{
  "email": "user@example.com",
  "filters": {
    "categories": ["Services", "Works"],
    "organs": [],
    "provinces": ["Western Cape"]
  }
}
```

### Treasury API Integration

#### POST /api/treasury/sync
Sync tenders from government treasury API.

**Response:**
```json
{
  "message": "Successfully synced 45 tenders",
  "count": 45
}
```

## Database Models

### Tender Schema

```javascript
{
  tenderNumber: String (unique, required),
  title: String (required),
  description: String,
  organOfState: String (required),
  category: String (required),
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
  status: String (enum: ['active', 'closed', 'awarded'], default: 'active'),
  treasuryReferenceId: String,
  createdAt: Date,
  updatedAt: Date
}
```

**Indexes:**
- `{ organOfState, category, province, status }`
- `{ closingDate }`

### Subscription Schema

```javascript
{
  userId: String,
  email: String (indexed),
  onesignalPlayerId: String (indexed),
  filters: {
    categories: [String],
    organs: [String],
    provinces: [String]
  },
  isActive: Boolean (default: true),
  createdAt: Date,
  updatedAt: Date
}
```

## OneSignal Integration

Notifications are sent via OneSignal. The configuration is in `config/onesignal.js`:

### Sending Notifications

**To a single user:**
```javascript
await sendNotificationToSubscription(playerId, {
  title: 'New Tender Alert',
  message: 'A new tender matching your criteria has been posted',
  data: { tenderId: '...' }
});
```

**To multiple users (broadcast):**
```javascript
await broadcastNotification({
  title: 'New Tender',
  message: 'Check out this new government tender',
  data: { category: 'Services' }
}, {
  categories: ['Services']
});
```

## Treasury API Integration

To integrate with a government treasury API, modify `routes/treazyAPIRoutes.js`:

1. Update `TREASURY_API_URL` with actual endpoint
2. Modify request headers and parameters
3. Map API response fields to Tender model fields
4. Handle pagination and rate limiting

Example integration:
```javascript
const response = await axios.get(`${TREASURY_API_URL}/tenders`, {
  headers: {
    'Authorization': `Bearer ${TREASURY_API_KEY}`,
  },
  params: {
    status: 'active',
    limit: 100
  }
});
```

## Available Scripts

```bash
# Development server with auto-reload
npm run dev

# Production server
npm start

# Build (Node.js doesn't require build)
npm run build
```

## Error Handling

All endpoints return consistent error responses:

```json
{
  "error": "Error message describing what went wrong"
}
```

Error codes:
- `200` - Success
- `201` - Created
- `400` - Bad request (missing required fields)
- `404` - Not found
- `500` - Server error

## Middleware

1. **CORS** - Enabled for all routes
2. **JSON Parser** - Parses JSON request bodies
3. **Error Handler** - Catches and formats errors

## Deployment

### Heroku
```bash
git push heroku main
```

### Railway
```bash
railway up
```

### Docker
```bash
docker build -t tenderpreneur-server .
docker run -e PORT=5000 -p 5000:5000 tenderpreneur-server
```

### AWS/Google Cloud/Azure
1. Build Docker image
2. Deploy to container service
3. Set environment variables
4. Configure MongoDB Atlas connection

## Performance Considerations

- Tenders indexed by common filters
- Pagination to limit response size
- MongoDB connection pooling enabled
- Async/await for non-blocking operations

## Security Notes

- Add authentication middleware for sensitive endpoints
- Validate and sanitize all inputs
- Use HTTPS in production
- Implement rate limiting
- Store sensitive data in secure vault
- Regular security audits

## Future Improvements

- [ ] JWT authentication
- [ ] Per-user audit logs
- [ ] Caching layer (Redis)
- [ ] WebSocket support for real-time updates
- [ ] Advanced analytics
- [ ] Email notification backup
- [ ] Batch processing for large syncs
