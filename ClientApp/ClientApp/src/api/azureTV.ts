import { axiosInstance } from '../util/index';
import { setAzureTVsWithoutGroup } from '../slices';
import { store } from '../store';

// Type for AppDispatch (for TypeScript)
type AppDispatch = typeof store.dispatch;

/**
 * Fetches Azure TV videos with groups
 * 
 * Direct API: https://app-data-and-ai-resource-hub-prod.azurewebsites.net/api/azuretv/listwithgroups?instanceId=5
 * Request Body: { isEndToEnd: false, isDeck: false, instanceIds: [14] }
 * 
 * Instance IDs:
 * - 14 = Azure TV videos
 * 
 * @param dispatch - Redux dispatch function
 * @param instanceIds - Array of instance IDs (default: [14])
 */
export const fetchAzureTV = (dispatch: AppDispatch, instanceIds: number[] = [14]) => {
  return axiosInstance
    .post('https://app-data-and-ai-resource-hub-prod.azurewebsites.net/api/azuretv/listwithgroups?instanceId=5', { 
      isEndToEnd: false,
      isDeck: false,
      instanceIds 
    })
    .then(({ data }) => {
      // Flatten the grouped data if needed - API might return grouped structure
      let azureTVs: any[] = [];
      if (data?.data) {
        if (Array.isArray(data.data)) {
          // Check if it's an array of groups or flat array
          if (data.data.length > 0 && data.data[0]?.resources) {
            // It's grouped - flatten it
            azureTVs = data.data.flatMap((group: any) => group.resources || []);
          } else {
            // It's already flat
            azureTVs = data.data;
          }
        }
      }
      // Add isAzureTV flag and ensure instanceId is set
      azureTVs = azureTVs.map((d: any) => ({ 
        ...d, 
        isAzureTV: true,
        instanceId: d.instanceId || 14 // Ensure instanceId is set
      }));
      dispatch(setAzureTVsWithoutGroup(azureTVs));
    })
    .catch((error) => {
      console.error('Error fetching Azure TV:', error);
    });
};

