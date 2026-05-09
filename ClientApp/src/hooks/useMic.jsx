import React, { useRef } from 'react';
import {
  AudioConfig,
  ResultReason,
  SpeechConfig,
  SpeechRecognizer,
  CancellationReason,
} from 'microsoft-cognitiveservices-speech-sdk';
import { getTokenOrRefresh } from '../util/speechToText';

export const useMic = (field, updateUser) => {
  const [active, setActive] = React.useState(false);
  const recognizerRef = useRef(null);
  const accumulatedTextRef = useRef('');

  // Start continuous recognition
  const startRecognition = async () => {
    try {
      // console.log('Starting continuous speech recognition...');
      
      // Clean up any existing recognizer
      if (recognizerRef.current) {
        try {
          recognizerRef.current.stopContinuousRecognitionAsync(() => {
            recognizerRef.current.close();
          });
        } catch (e) {
          try {
            recognizerRef.current.close();
          } catch (e2) {
            // Ignore cleanup errors
          }
        }
        recognizerRef.current = null;
      }

      accumulatedTextRef.current = '';

      // console.log('Getting speech token...');
      const tokenObj = await getTokenOrRefresh();
      
      if (!tokenObj || !tokenObj.authToken || tokenObj.error) {
        let errorMsg = 'Unknown error';
        if (tokenObj?.error) {
          if (tokenObj.error.message) {
            errorMsg = tokenObj.error.message;
          } else if (tokenObj.error.originalError) {
            errorMsg = tokenObj.error.originalError.message || JSON.stringify(tokenObj.error.originalError);
          } else {
            errorMsg = JSON.stringify(tokenObj.error);
          }
        }
        console.error('Failed to get speech token:', errorMsg, tokenObj);
        throw new Error(`Failed to get speech token: ${errorMsg}`);
      }

      // console.log('Token retrieved successfully, creating speech config...');
      const speechConfig = SpeechConfig.fromAuthorizationToken(
        tokenObj.authToken,
        tokenObj.region
      );
      speechConfig.speechRecognitionLanguage = 'en-US';

      // console.log('Configuring microphone input...');
      const audioConfig = AudioConfig.fromDefaultMicrophoneInput();
      const recognizer = new SpeechRecognizer(speechConfig, audioConfig);
      recognizerRef.current = recognizer;

      // Set up event handlers for continuous recognition
      recognizer.recognizing = (s, e) => {
        // Intermediate results - user is still speaking
        if (e.result.reason === ResultReason.RecognizingSpeech) {
          const text = e.result.text?.trim();
          if (text) {
            // console.log('Recognizing (intermediate):', text);
            // Update UI with intermediate results in real-time
            // Combine accumulated text with intermediate result
            const currentText = accumulatedTextRef.current;
            const fullText = currentText ? `${currentText} ${text}` : text;
            updateUser(fullText);
          }
        }
      };

      recognizer.recognized = (s, e) => {
        // Final result for a phrase
        if (e.result.reason === ResultReason.RecognizedSpeech) {
          const text = e.result.text?.trim();
          if (text) {
            // console.log('Recognized (final):', text);
            // Accumulate text
            accumulatedTextRef.current += (accumulatedTextRef.current ? ' ' : '') + text;
            // Update UI with final accumulated text
            updateUser(accumulatedTextRef.current);
          }
        } else if (e.result.reason === ResultReason.NoMatch) {
          console.warn('No speech was recognized');
        }
      };

      recognizer.canceled = (s, e) => {
        const cancellation = CancellationReason.fromResult(e);
        // console.log('Recognition canceled:', cancellation);
        if (cancellation === CancellationReason.Error) {
          console.error('Error details:', e.errorDetails);
        }
        setActive(false);
        cleanup();
      };

      recognizer.sessionStopped = (s, e) => {
        // console.log('Session stopped');
        setActive(false);
        cleanup();
      };

      // console.log('Starting continuous recognition...');
      setActive(true);
      
      recognizer.startContinuousRecognitionAsync(
        () => {
          // console.log('Continuous recognition started successfully');
        },
        (error) => {
          console.error('Error starting continuous recognition:', error);
          setActive(false);
          cleanup();
          throw error;
        }
      );
    } catch (error) {
      console.error('Error in startRecognition:', error);
      setActive(false);
      cleanup();
      throw error;
    }
  };

  // Stop recognition - text is already in input box, no need to send again
  const stopRecognition = () => {
    // console.log('Stopping recognition...');
    if (recognizerRef.current) {
      try {
        recognizerRef.current.stopContinuousRecognitionAsync(
          () => {
            // console.log('Recognition stopped');
            // Text is already in the input box from the recognized events
            cleanup();
          },
          (error) => {
            console.error('Error stopping recognition:', error);
            cleanup();
          }
        );
      } catch (error) {
        console.error('Error in stopRecognition:', error);
        cleanup();
      }
    } else {
      setActive(false);
    }
  };

  // Cleanup function
  const cleanup = () => {
    try {
      if (recognizerRef.current) {
        recognizerRef.current.close();
        recognizerRef.current = null;
      }
    } catch (e) {
      // Ignore cleanup errors
    }
    setActive(false);
    accumulatedTextRef.current = '';
  };

  return [startRecognition, stopRecognition, active];
};
