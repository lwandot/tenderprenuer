import OneSignal from 'onesignal-node';

const onesignal = new OneSignal.Client({
  userAuthKey: process.env.ONESIGNAL_USER_AUTH_KEY,
  app: {
    appAuthKey: process.env.ONESIGNAL_APP_AUTH_KEY,
    appId: process.env.ONESIGNAL_APP_ID,
  },
});

export const sendNotificationToSubscription = async (playerId, notification) => {
  try {
    const response = await onesignal.createNotification({
      include_player_ids: [playerId],
      contents: { 
        en: notification.message 
      },
      headings: { 
        en: notification.title 
      },
      data: notification.data || {},
    });

    return response;
  } catch (error) {
    console.error('OneSignal API Error:', error);
    throw error;
  }
};

export const broadcastNotification = async (notification, filters = {}) => {
  try {
    const segmentFilter = buildSegmentFilter(filters);

    const response = await onesignal.createNotification({
      ...(segmentFilter ? { filters: segmentFilter } : { included_segments: ['All'] }),
      contents: { 
        en: notification.message 
      },
      headings: { 
        en: notification.title 
      },
      data: notification.data || {},
    });

    return response;
  } catch (error) {
    console.error('OneSignal API Error:', error);
    throw error;
  }
};

// Helper function to build OneSignal segment filters
const buildSegmentFilter = (filters) => {
  if (!filters || Object.keys(filters).length === 0) {
    return null;
  }

  const segmentFilter = [];

  if (filters.categories && filters.categories.length > 0) {
    segmentFilter.push({
      field: 'tag',
      key: 'categories',
      value: filters.categories,
    });
  }

  if (filters.organs && filters.organs.length > 0) {
    segmentFilter.push({
      field: 'tag',
      key: 'organs',
      value: filters.organs,
    });
  }

  if (filters.provinces && filters.provinces.length > 0) {
    segmentFilter.push({
      field: 'tag',
      key: 'provinces',
      value: filters.provinces,
    });
  }

  return segmentFilter.length > 0 ? segmentFilter : null;
};

export default onesignal;
