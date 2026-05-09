import { axiosInstance } from '../util/index';
import { 
  setResourcesWithoutGroup,
  setCommunityCalls,
  setDemoChamps,
  setSecurityPortals,
  setEndToEndTrainingsWithoutGroup,
  setDecksWithoutGroup
} from '../slices';
import { store } from '../store';

// Type for AppDispatch (for TypeScript)
type AppDispatch = typeof store.dispatch;

/**
 * Fetches resources with groups
 * 
 * Direct API: https://app-data-and-ai-resource-hub-prod.azurewebsites.net/api/resources/listwithgroups
 * Request Body: { isEndToEnd: false, isDeck: false, instanceIds: [4, 5, 6] }
 * 
 * Instance IDs:
 * - 4 = Analytics Resource Hub (FRH)
 * - 5 = Build and Modernize AI Apps (BMAA)
 * - 6 = SQL Resource Hub
 * 
 * @param dispatch - Redux dispatch function
 * @param instanceIds - Array of instance IDs (default: [4, 5, 6])
 */
export const fetchResources = (dispatch: AppDispatch, instanceIds: number[] = [4, 5, 6]) => {
  return axiosInstance
    .post('https://app-data-and-ai-resource-hub-prod.azurewebsites.net/api/resources/listwithgroups', { 
      isEndToEnd: false,
      isDeck: false,
      instanceIds 
    })
    .then(({ data }) => {
      // Flatten the grouped data - API returns grouped structure
      let allResources: any[] = [];
      let communityCalls: any[] = [];
      let demoChamps: any[] = [];
      let securityPortals: any[] = [];
      let endToEndTrainings: any[] = [];
      let decks: any[] = [];
      
      if (data?.data && Array.isArray(data.data)) {
        // Flatten all resources from groups
        // The API might return groups with resources array, or flat array
        data.data.forEach((group: any) => {
          if (group.resources && Array.isArray(group.resources)) {
            // It's a group with resources
            allResources = [...allResources, ...group.resources];
          } else if (group.id || group.name) {
            // It's a resource item itself
            allResources.push(group);
          }
        });
        
        // Categorize resources based on their properties
        allResources.forEach((resource: any) => {
          // Community Calls
          if (resource.isCommunityCall === true || resource.isCommunityCall) {
            communityCalls.push({ ...resource, isCommunityCall: true });
          }
          // Demo Champs (note: property name might vary)
          if (resource.isDemoChamps === true || resource.isDemoChamp === true || resource.isDemoChamps || resource.isDemoChamp) {
            demoChamps.push({ ...resource, isDemoChamps: true });
          }
          // Security Portals
          if (resource.isSecurity === true || resource.isSecurity) {
            securityPortals.push({ ...resource, isSecurity: true });
          }
          // End-to-End Trainings
          if (resource.isEndToEnd === true || resource.isEndToEnd || resource.type === 3) {
            endToEndTrainings.push({ ...resource, isEndToEnd: true });
          }
          // Decks
          if (resource.isDeck === true || resource.isDeck || resource.type === 2) {
            decks.push({ ...resource, isDeck: true });
          }
        });
      } else if (data?.data && !Array.isArray(data.data)) {
        // Handle case where data.data is an object
        console.warn('Resources API returned unexpected data structure:', data);
      }
      
      // Dispatch all categorized resources
      dispatch(setResourcesWithoutGroup(allResources));
      dispatch(setCommunityCalls(communityCalls));
      dispatch(setDemoChamps(demoChamps));
      dispatch(setSecurityPortals(securityPortals));
      dispatch(setEndToEndTrainingsWithoutGroup(endToEndTrainings));
      dispatch(setDecksWithoutGroup(decks));
    })
    .catch((error) => {
      console.error('Error fetching resources:', error);
    });
};

