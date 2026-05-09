import axios from 'axios';
import Cookie from 'universal-cookie';

const { SPEECH_KEY, SPEECH_REGION } = window.config;

export async function getTokenOrRefresh() {
  // Check if config is available
  if (!window.config) {
    console.error('window.config is not available');
    return { authToken: null, error: new Error('Application configuration not loaded. Please refresh the page.') };
  }
  
  if (!SPEECH_KEY || !SPEECH_REGION) {
    console.error('Speech configuration missing:', {
      hasKey: !!SPEECH_KEY,
      hasRegion: !!SPEECH_REGION,
      config: window.config
    });
    return { 
      authToken: null, 
      error: new Error('SPEECH_KEY or SPEECH_REGION not found in configuration. Please check your config.js file.') 
    };
  }
  
  if (!SPEECH_KEY.trim() || !SPEECH_REGION.trim()) {
    console.error('Speech configuration has empty values');
    return { 
      authToken: null, 
      error: new Error('SPEECH_KEY or SPEECH_REGION is empty. Please configure them in config.js') 
    };
  }

  const cookie = new Cookie();
  const speechToken = cookie.get('speech-token');

  if (speechToken === undefined) {
    const headers = {
      headers: {
        'Ocp-Apim-Subscription-Key': SPEECH_KEY,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
    };

    try {
      // console.log('Requesting token from Azure Speech Service...', {
      //   region: SPEECH_REGION,
      //   keyPresent: !!SPEECH_KEY
      // });
      
      const res = await axios.post(
        `https://${SPEECH_REGION}.api.cognitive.microsoft.com/sts/v1.0/issueToken`,
        null,
        headers
      );
      
      if (!res.data || typeof res.data !== 'string') {
        throw new Error('Invalid token response from Azure Speech Service');
      }
      
      const token = res.data;
      const region = SPEECH_REGION;
      cookie.set('speech-token', region + ':' + token, {
        maxAge: 540,
        path: '/',
      });
      // console.log('Token retrieved and cached successfully');
      return { authToken: token, region: region };
    } catch (err) {
      console.error('Error getting speech token:', err);
      
      // Extract more detailed error information
      let errorMessage = 'Failed to get speech token';
      if (err.response) {
        // Server responded with error status
        const status = err.response.status;
        errorMessage = `Azure Speech Service error (${status}): `;
        
        if (status === 401) {
          errorMessage += 'Unauthorized - Invalid SPEECH_KEY. Please verify your Azure Speech Service subscription key.';
        } else if (status === 403) {
          errorMessage += 'Forbidden - Access denied. Check your subscription status.';
        } else if (status === 404) {
          errorMessage += 'Not Found - Invalid region or endpoint. Verify SPEECH_REGION is correct.';
        } else if (status === 429) {
          errorMessage += 'Too Many Requests - Rate limit exceeded. Please try again later.';
        } else {
          errorMessage += err.response.statusText || 'Unknown error';
        }
        
        if (err.response.data) {
          const dataStr = typeof err.response.data === 'string' 
            ? err.response.data 
            : JSON.stringify(err.response.data);
          if (dataStr && dataStr.length < 200) {
            errorMessage += ` - ${dataStr}`;
          }
        }
      } else if (err.request) {
        // Request was made but no response received
        errorMessage = 'No response from Azure Speech Service. Possible causes:\n';
        errorMessage += '- Network connectivity issue\n';
        errorMessage += '- CORS policy blocking the request\n';
        errorMessage += '- Firewall blocking the connection';
      } else if (err.message) {
        errorMessage = err.message;
      }
      
      const error = new Error(errorMessage);
      error.originalError = err;
      return { authToken: null, error: error };
    }
  } else {
    try {
      const idx = speechToken.indexOf(':');
      if (idx === -1) {
        throw new Error('Invalid speech token format');
      }
      return {
        authToken: speechToken.slice(idx + 1),
        region: speechToken.slice(0, idx),
      };
    } catch (err) {
      console.error('Error parsing speech token:', err);
      // Clear invalid token and try to get a new one
      cookie.remove('speech-token');
      return getTokenOrRefresh();
    }
  }
}
