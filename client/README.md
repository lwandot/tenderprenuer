# Tenderpreneur Client Documentation

## Project Overview

The React frontend application for browsing government tenders. Features include:
- Interactive tender list with real-time filtering
- Detailed tender views with all information
- Push notification subscriptions via OneSignal
- Responsive design for all devices

## Quick Start

```bash
# Install dependencies
npm install

# Create .env file
cp .env.example .env

# Configure environment variables
# Edit .env with your API URL and OneSignal App ID

# Start development server
npm start
```

The app will open at `http://localhost:3000`

## Project Structure

```
src/
├── components/
│   ├── TenderList.js        # Main tender listing with pagination
│   ├── TenderCard.js        # Individual tender card component
│   ├── FilterBar.js         # Filter controls
│   └── SubscriptionModal.js # Notification subscription UI
├── services/
│   └── api.js               # Axios API client
├── styles/
│   ├── TenderList.css
│   ├── TenderCard.css
│   ├── FilterBar.css
│   └── SubscriptionModal.css
├── App.js                   # Main app component
├── App.css                  # Global styles
├── index.js                 # React entry point
└── index.css                # Basic styling

public/
└── index.html               # HTML template
```

## Key Components

### TenderList.js
- Fetches and displays tenders from API
- Handles pagination
- Shows tender details in modal
- Supports URL query parameters for filters

### TenderCard.js
- Displays tender summary
- Shows closing date with urgency indicator
- Clickable to view full details

### FilterBar.js
- Loads filter options from API
- Applies client-side URL routing for filters
- Reset button to clear all filters

### SubscriptionModal.js
- Email subscription form
- Filter preferences for notifications
- Integration with OneSignal
- Success/error messages

## Environment Variables

```env
REACT_APP_API_URL=http://localhost:5000
REACT_APP_ONESIGNAL_APP_ID=your_app_id_here
```

## Available Scripts

```bash
# Start development server
npm start

# Build for production
npm build

# Run tests
npm test

# Eject (one-way operation)
npm eject
```

## API Integration

The app uses Axios for API calls. The API client is configured in `services/api.js`:

```javascript
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000',
});
```

### API Endpoints Used

- `GET /api/tenders` - Fetch tenders with optional filters
- `GET /api/tenders/filters` - Get available filter options
- `POST /api/subscriptions/subscribe` - Create subscription

## OneSignal Integration

OneSignal is initialized in the HTML template and the App component:

1. App ID is set via environment variable
2. User receives notification permission prompt
3. When subscribing, the Player ID is sent to the backend

## Styling

- CSS modules approach for component isolation
- Linear gradient theme colors: `#667eea` to `#764ba2`
- Mobile-responsive design with CSS Grid/Flexbox
- Color scheme:
  - Primary: #667eea (Purple)
  - Secondary: #764ba2 (Dark Purple)
  - Error: #d32f2f (Red)
  - Success: #2e7d32 (Green)

## Responsive Design

Breakpoints:
- Desktop: 1200px+
- Tablet: 768px - 1199px
- Mobile: < 768px

Grid cards are responsive using `grid-template-columns: repeat(auto-fill, minmax(300px, 1fr))`

## Deployment

### Build
```bash
npm run build
```

Generates optimized production build in `build/` directory.

### Deploy to Vercel
```bash
npm i -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Drag build/ folder to Netlify
```

### Deploy to Traditional Hosting
1. Build: `npm run build`
2. Upload `build/` folder to web server
3. Ensure API_URL in .env points to backend

## Troubleshooting

### API Calls Failing
- Check `REACT_APP_API_URL` is correct
- Ensure backend server is running
- Check browser console for CORS errors

### Notifications Not Working
- Verify `REACT_APP_ONESIGNAL_APP_ID` is correct
- Check browser notification permissions
- Look for errors in OneSignal dashboard

### Page Not Refreshing on Filter
- Filters are applied via URL query params
- Hitting browser back/forward should restore state

## Performance Tips

- App uses React.StrictMode for strict checks
- API responses are paginated (20 items per page)
- Consider adding React.memo for TenderCard if list gets large

## Future Improvements

- Add loading skeletons for better UX
- Implement caching for filter options
- Add error boundary component
- Consider pagination component extraction
- Add unit and integration tests
