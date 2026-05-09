import { axiosInstance } from '../util/index';
import { setEvents } from '../slices';
import { store } from '../store';

// Type for AppDispatch (for TypeScript)
type AppDispatch = typeof store.dispatch;

/**
 * Fetches events from the API and stores them in Redux
 * This is the real API endpoint used in the original app
 * 
 * API Endpoint: POST /events/list
 * Request Body: { isSecurity: false, instanceIds: [4, 5, 6] }
 * 
 * Instance IDs:
 * - 4 = Analytics Resource Hub (FRH)
 * - 5 = Build and Modernize AI Apps (BMAA)
 * - 6 = SQL Resource Hub
 * 
 * @param dispatch - Redux dispatch function
 * @param instanceIds - Array of instance IDs to filter events (default: [4, 5, 6])
 */
export const fetchEvents = (dispatch: AppDispatch, instanceIds: number[] = [4, 5, 6]) => {
  return axiosInstance
    .post('https://app-data-and-ai-resource-hub-prod.azurewebsites.net/api/events/list', { 
      isSecurity: false, 
      instanceIds 
    })
    .then(({ data }) => {
      // Transform data: add isEvent flag to each event
      const events = data?.data?.map((d: any) => ({ ...d, isEvent: true })) || [];
      dispatch(setEvents(events));
    })
    .catch((error) => {
      console.error('Error fetching events:', error);
      // Optionally dispatch an error action or show notification
    });
};

