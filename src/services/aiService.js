// Simulated AI service. No API keys, no network - pure keyword/heuristic logic
// that mimics the Speech -> Translate -> Classify -> Sentiment -> Cluster -> Brief pipeline.
import { getCategory } from '../data/categories';

const KEYWORDS = {
  water: ['water', 'drinking', 'tap ', 'pipeline', 'borewell', 'पानी', 'जल ', 'नल', 'ପାଣି', 'জল', 'পানি', 'தண்ணீர்', 'குடிநீர்', 'నీరు', 'నీళ్ళు'],
  roads: ['road', 'pothole', 'bridge', 'highway', 'सड़क', 'गड्ढा', 'ରାସ୍ତା', 'ଗାତ', 'রাস্তা', 'சாலை', 'రోడ్డు'],
  health: ['hospital', 'doctor', 'medicine', 'clinic', 'health', 'अस्पताल', 'डॉक्टर', 'दवा', 'ଡାକ୍ତର', 'ହସ୍ପିଟାଲ', 'হাসপাতাল', 'ডাক্তার', 'ওষুধ', 'மருத்துவமனை', 'மருத்துவர்', 'ఆసుపత్రి', 'డాక్టర్'],
  education: ['school', 'teacher', 'college', 'student', 'स्कूल', 'शिक्षक', 'ସ୍କୁଲ', 'ଶିକ୍ଷକ', 'স্কুল', 'শিক্ষক', 'பள்ளி', 'ஆசிரியர்', 'పాఠశాల', 'ఉపాధ్యాయ'],
  agriculture: ['farm', 'irrigation', 'crop', 'fertilizer', 'सिंचाई', 'किसान', 'फसल', 'ଚାଷ', 'ଜଳସେଚନ', 'সেচ', 'কৃষক', 'ফসল', 'பாசன', 'விவசாய', 'సాగునీరు', 'రైతు', 'పంట'],
  sanitation: ['garbage', 'drain', 'sewage', 'waste', 'toilet', 'कचरा', 'नाली', 'ଆବର୍ଜନା', 'ନାଳ', 'আবর্জনা', 'নর্দমা', 'குப்பை', 'சாக்கடை', 'చెత్త', 'డ్రైనేజీ'],
  electricity: ['electricity', 'power cut', 'transformer', 'streetlight', 'बिजली', 'ବିଜୁଳି', 'বিদ্যুৎ', 'மின்சாரம்', 'విద్యుత్', 'కరెంట్'],
  safety: ['theft', 'crime', 'police', 'unsafe', 'harass', 'चोरी', 'पुलिस', 'ଚୋରି', 'ପୋଲିସ', 'চুরি', 'পুলিশ', 'திருட்டு', 'காவல்', 'దొంగతనం', 'పోలీసు'],
  transport: ['bus', 'train', 'traffic', 'auto ', 'बस', 'ट्रेन', 'বাস', 'பேருந்து', 'బస్సు'],
};

const URGENT = ['urgent', 'emergency', 'immediately', 'danger', 'accident', 'dying', 'children', 'elderly', 'sick', 'तुरंत', 'खतरा', 'ଜରୁରୀ', 'ଦୁର୍ଘଟଣା', 'ଭୟ', 'জরুরি', 'বিপদ', 'அவசர', 'ஆபத்து', 'అత్యవసర', 'ప్రమాదం'];
const NEGATIVE = [' no ', ' not ', 'never', 'worst', 'suffering', 'broken', 'dirty', 'shortage', 'lack', 'नहीं', 'गंदा', 'ନାହିଁ', 'নেই', 'இல்லை', 'లేదు', 'படவில்லை'];
const POSITIVE = ['thank', 'please', 'request', 'suggest', 'hope', 'appreciate'];

const delay = (ms) => new Promise((r) => setTimeout(r, ms));

export function detectLanguage(text) {
  if (/[\u0900-\u097F]/.test(text)) return 'Hindi';
  if (/[\u0B00-\u0B7F]/.test(text)) return 'Odia';
  if (/[\u0980-\u09FF]/.test(text)) return 'Bengali';
  if (/[\u0B80-\u0BFF]/.test(text)) return 'Tamil';
  if (/[\u0C00-\u0C7F]/.test(text)) return 'Telugu';
  return 'English';
}

export const PIPELINE_STEPS = [
  'Speech-to-text',
  'AI translation',
  'NLP classification',
  'Sentiment & urgency',
  'Smart clustering',
];

export async function analyzeComplaint(text, { district } = {}) {
  await delay(1800); // simulate model latency
  const t = ` ${text.toLowerCase()} `;

  let best = 'other';
  let bestScore = 0;
  const matched = [];
  Object.entries(KEYWORDS).forEach(([cat, words]) => {
    const hits = words.filter((w) => t.includes(w));
    if (hits.length > bestScore) {
      best = cat;
      bestScore = hits.length;
      matched.length = 0;
      matched.push(...hits.map((h) => h.trim()));
    }
  });

  const urgentHits = URGENT.filter((w) => t.includes(w)).length;
  const negHits = NEGATIVE.filter((w) => t.includes(w)).length;
  const posHits = POSITIVE.filter((w) => t.includes(w)).length;

  const riskCats = ['health', 'safety'];
  const urgencyScore = urgentHits + (riskCats.includes(best) ? 1 : 0) + (negHits >= 2 ? 1 : 0);
  const urgency = urgencyScore >= 2 ? 'High' : urgencyScore === 1 ? 'Medium' : posHits ? 'Low' : 'Medium';

  let sentiment = 'Neutral';
  if (posHits && !urgentHits) sentiment = 'Hopeful';
  else if (urgentHits) sentiment = 'Concerned';
  if (negHits >= 1 && !urgentHits) sentiment = 'Frustrated';
  if (negHits >= 2 && urgentHits) sentiment = 'Frustrated';

  const cat = getCategory(best);
  const place = district && district.trim() ? district.trim() : 'the reported area';
  const firstLine = text.split(/[.!?।\n]/)[0].trim();

  return {
    language: detectLanguage(text),
    category: best,
    urgency,
    sentiment,
    cluster: cat.cluster,
    department: cat.department,
    summary: `Citizens are reporting ${cat.issue} in ${place}.`,
    title: firstLine.length > 60 ? `${firstLine.slice(0, 57)}...` : firstLine || 'Citizen complaint',
    confidence: Math.min(97, 78 + bestScore * 6 + (text.length % 7)),
    keywords: matched.slice(0, 4),
  };
}

export async function generatePolicyBrief(complaints) {
  await delay(1200);
  if (!complaints.length) return 'No complaints available to summarise yet.';
  const byCat = {};
  complaints.forEach((c) => { byCat[c.category] = (byCat[c.category] || 0) + 1 + c.upvotes / 100; });
  const [topId] = Object.entries(byCat).sort((a, b) => b[1] - a[1])[0];
  const top = getCategory(topId);
  const related = complaints.filter((c) => c.category === topId);
  const high = related.filter((c) => c.urgency === 'High').length;
  const districts = [...new Set(related.map((c) => c.district))].slice(0, 4).join(', ');
  const open = related.filter((c) => c.status !== 'Resolved').length;
  const votes = related.reduce((s, c) => s + c.upvotes, 0);
  return [
    `POLICY BRIEF - ${top.cluster.toUpperCase()}`,
    '',
    `Overview: ${related.length} citizen reports (${votes} community upvotes) point to ${top.issue}. ${high} are rated high urgency and ${open} remain unresolved.`,
    `Most affected districts: ${districts || 'N/A'}.`,
    '',
    'Recommended actions:',
    `1. Fast-track the ${high} high-urgency cases through the ${top.department}.`,
    '2. Run a district-level audit of existing infrastructure and service gaps.',
    '3. Publish a public status update within 14 days to rebuild citizen trust.',
    '',
    '(Generated by the simulated Voice of Bharat AI engine.)',
  ].join('\n');
}
