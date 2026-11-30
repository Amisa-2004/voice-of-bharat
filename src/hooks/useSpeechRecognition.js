import { useCallback, useEffect, useRef, useState } from 'react';

const SpeechRecognition =
  typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : null;

export default function useSpeechRecognition(lang) {
  const [listening, setListening] = useState(false);
  const [interim, setInterim] = useState('');
  const [error, setError] = useState('');
  const recRef = useRef(null);
  const supported = Boolean(SpeechRecognition);

  const stop = useCallback(() => {
    if (recRef.current) recRef.current.stop();
  }, []);

  const start = useCallback(
    (onFinal) => {
      if (!SpeechRecognition) return;
      setError('');
      const rec = new SpeechRecognition();
      rec.lang = lang;
      rec.continuous = true;
      rec.interimResults = true;
      rec.onresult = (e) => {
        let live = '';
        for (let i = e.resultIndex; i < e.results.length; i += 1) {
          const chunk = e.results[i][0].transcript;
          if (e.results[i].isFinal) onFinal(chunk);
          else live += chunk;
        }
        setInterim(live);
      };
      rec.onerror = (e) => setError(e.error === 'not-allowed' ? 'Microphone permission denied.' : `Voice error: ${e.error}`);
      rec.onend = () => { setListening(false); setInterim(''); };
      recRef.current = rec;
      rec.start();
      setListening(true);
    },
    [lang]
  );

  // Stop listening if the language changes or the component unmounts.
  useEffect(() => () => { if (recRef.current) recRef.current.abort(); }, [lang]);

  return { supported, listening, interim, error, start, stop };
}
