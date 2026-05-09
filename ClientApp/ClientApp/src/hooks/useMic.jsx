import React from 'react';
import {
  AudioConfig,
  ResultReason,
  SpeechConfig,
  SpeechRecognizer,
} from 'microsoft-cognitiveservices-speech-sdk';
import { getTokenOrRefresh } from '../util/speechToText';

export const useMic = (field, updateUser) => {
  const [active, setActive] = React.useState(false);
  // const [tokenObj, setTokenObj] = useState({});
  // const fetch = async () => {
  //   const token = await getTokenOrRefresh();
  //   setTokenObj(token);
  // };

  // useEffect(() => {
  //   fetch();
  // }, []);

  const sttFromMic = async () => {
    const tokenObj = await getTokenOrRefresh();
    const speechConfig = SpeechConfig.fromAuthorizationToken(
      tokenObj.authToken,
      tokenObj.region
    );
    speechConfig.speechRecognitionLanguage = 'en-US';

    const audioConfig = AudioConfig.fromDefaultMicrophoneInput();
    const recognizer = new SpeechRecognizer(speechConfig, audioConfig);

    setActive(true);

    recognizer.recognizeOnceAsync((result) => {
      if (result.reason === ResultReason.RecognizedSpeech) {
        updateUser(result.text);
        setActive(false);
      } else {
        setActive(false);
      }
    });
  };
  return [sttFromMic, active];
};
