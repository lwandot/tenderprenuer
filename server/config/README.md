# Tenderpreneur Backend Configuration

## Environment Variables

Create a `.env` file in the server directory with the following variables:

```
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/tenderpreneur

# Treasury API
TREASURY_API_URL=https://api.treasury.example.com
TREASURY_API_KEY=your_api_key_here

# OneSignal
ONESIGNAL_APP_ID=your_app_id
ONESIGNAL_APP_AUTH_KEY=your_app_auth_key
ONESIGNAL_USER_AUTH_KEY=your_user_auth_key
```

## Setup Instructions

1. Install MongoDB locally or use MongoDB Atlas
2. Get OneSignal API credentials from https://onesignal.com
3. Update Treasury API credentials when ready
