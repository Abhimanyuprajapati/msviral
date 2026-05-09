import { BrowserCacheLocation } from '@azure/msal-browser';

export const msalConfig = {
  auth: {
    clientId: '3d39783e-912b-48d4-982d-65614ae17764',
    authority: 'https://login.microsoftonline.com/organizations',
    redirectUri: window.location.origin,
  },
  scopes: ['api://3d39783e-912b-48d4-982d-65614ae17764/Users.Read'],
  cache: {
    cacheLocation: BrowserCacheLocation.LocalStorage, // "sessionStorage"
  },
};
