import { Mic, MicOff } from 'lucide-react';
import useSpeechRecognition from '../../hooks/useSpeechRecognition.js';
import { getLanguage } from '../../data/languages';

export default function VoiceInput({ language, onTranscript }) {
  const { supported, listening, interim, error, start, stop } = useSpeechRecognition(getLanguage(language).speech);

  if (!supported) {
    return <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800">Voice input needs Chrome or Edge. You can still type or use the sample text.</p>;
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      <button
        type="button"
        onClick={() => (listening ? stop() : start((t) => onTranscript(t)))}
        className={`flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold text-white transition ${listening ? 'animate-pulse-ring bg-red-500' : 'bg-navy-800 hover:bg-navy-700'}`}
        aria-pressed={listening}
      >
        {listening ? <MicOff size={18} /> : <Mic size={18} />}
        {listening ? 'Stop listening' : `Speak in ${language}`}
      </button>
      {listening && <span className="text-sm text-slate-500">Listening... {interim && <em className="text-navy-700">{interim}</em>}</span>}
      {error && <span className="text-sm text-red-600">{error}</span>}
    </div>
  );
}
