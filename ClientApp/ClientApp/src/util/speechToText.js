import axios from 'axios';
import Cookie from 'universal-cookie';

const { SPEECH_KEY, SPEECH_REGION } = window.config;

export async function getTokenOrRefresh() {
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
      const res = await axios.post(
        `https://${SPEECH_REGION}.api.cognitive.microsoft.com/sts/v1.0/issueToken`,
        null,
        headers
      );
      const token = res.data;
      const region = SPEECH_REGION;
      cookie.set('speech-token', region + ':' + token, {
        maxAge: 540,
        path: '/',
      });
      return { authToken: token, region: region };
    } catch (err) {
      return { authToken: null, error: err };
    }
  } else {
    const idx = speechToken.indexOf(':');
    return {
      authToken: speechToken.slice(idx + 1),
      region: speechToken.slice(0, idx),
    };
  }
}
