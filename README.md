# Voice of Bharat - AI Parliament of Citizens

AI-powered multilingual civic engagement platform: citizens report problems by **voice or text** in Hindi, English, Odia, Bengali, Tamil or Telugu, and AI-style services categorize, summarize and cluster them into **Heat Topics** for decision makers.

Hackathon prototype - **no backend, no API keys**. Data lives in browser LocalStorage. <br>
🌐 **Live Website:** https://voice-of-bharat-pi.vercel.app/

## Features
- Landing page, citizen dashboard, admin analytics dashboard
- Voice (Web Speech API) + text complaint submission in 6 languages
- Simulated AI: categorization, urgency, sentiment, summary, clustering, policy brief
- Unique complaint IDs (`VOB-2026-XXXX`) with status timeline tracking
- Community discussions, replies, upvotes and public polls
- Responsive, accessible navy / saffron / green design

## Tech
React 18 + Vite, JavaScript, Tailwind CSS 3, React Router 6, Lucide React.

## Run locally
```bash
npm install
npm run dev
```
Open http://localhost:5173. Build for production with `npm run build`.

> Voice input works in Chrome / Edge (needs microphone permission). Other browsers can use typing or the "Use sample" button.

## Project structure
```
src/
  components/  layout, ui, charts, complaint, community
  pages/       Landing, Dashboard, SubmitComplaint, TrackComplaint, Community, Admin
  services/    aiService (simulated AI), complaintService, storageService
  data/        categories, languages, states, demoData
  context/     AppContext (state + LocalStorage)
  hooks/       useSpeechRecognition
  utils/       format helpers
```

## Demo flow
1. **Report Issue** -> pick a language -> "Use sample" (or speak) -> *Analyze with AI* -> *Confirm & submit*.
2. Copy the tracking ID -> **Track** to see the timeline.
3. Open **Admin** -> change the complaint status -> watch the timeline update.
4. **Community** -> vote in polls, post and reply.
5. Admin -> *Reset demo data* restores the seed data.

## Future scope
Real speech/translation models (Whisper, BERT), Node + MongoDB backend, image evidence upload, official portal integration.

