import { getCategory } from './categories';
import { buildTimeline } from '../services/complaintService';

const ago = (days) => new Date(Date.now() - days * 864e5).toISOString();

// [id, language, state, district, category, urgency, sentiment, text, title, daysAgo, status, upvotes]
const RAW = [
  ['1101', 'Hindi', 'Uttar Pradesh', 'Varanasi', 'agriculture', 'High', 'Frustrated', 'हमारे गाँव में सिंचाई की सुविधा उपलब्ध नहीं है।', 'No irrigation facility in village', 6, 'In Progress', 312],
  ['2202', 'English', 'Odisha', 'Khordha', 'water', 'High', 'Frustrated', 'No drinking water supply in our ward for five days. Children and elderly are suffering.', 'Drinking water cut for 5 days', 3, 'Under Review', 428],
  ['3303', 'Odia', 'Odisha', 'Cuttack', 'roads', 'Medium', 'Concerned', 'ମୁଖ୍ୟ ରାସ୍ତାରେ ବଡ଼ ଗାତ ହୋଇଛି, ଦୁର୍ଘଟଣା ହେବାର ଭୟ ଅଛି।', 'Large potholes on main road', 8, 'Submitted', 187],
  ['4404', 'Bengali', 'West Bengal', 'Howrah', 'health', 'High', 'Concerned', 'আমাদের গ্রামের হাসপাতালে ডাক্তার নেই, ওষুধও পাওয়া যায় না।', 'No doctor at village hospital', 5, 'In Progress', 256],
  ['5505', 'Tamil', 'Tamil Nadu', 'Madurai', 'sanitation', 'Medium', 'Frustrated', 'தெருவில் குப்பை அள்ளப்படவில்லை, சாக்கடை நிரம்பி வழிகிறது.', 'Garbage and overflowing drains', 4, 'Under Review', 143],
  ['6606', 'Telugu', 'Telangana', 'Warangal', 'electricity', 'Medium', 'Frustrated', 'రోజుకు ఆరు గంటలు విద్యుత్ కోత ఉంటోంది, రైతులు ఇబ్బంది పడుతున్నారు.', 'Daily 6-hour power cuts', 10, 'Resolved', 201],
  ['7707', 'English', 'Bihar', 'Patna', 'education', 'Medium', 'Hopeful', 'Government school lacks teachers for science and maths. Request posting of teachers.', 'Shortage of science teachers', 12, 'Resolved', 98],
  ['8808', 'English', 'Odisha', 'Bhubaneswar', 'safety', 'High', 'Concerned', 'Street lights are not working near the bus stand and theft cases are rising at night.', 'Unsafe bus stand at night', 2, 'Submitted', 164],
  ['9909', 'Hindi', 'Madhya Pradesh', 'Bhopal', 'water', 'High', 'Frustrated', 'हमारे मोहल्ले में नल से गंदा पानी आ रहा है।', 'Contaminated tap water', 7, 'In Progress', 221],
  ['1010', 'English', 'Odisha', 'Puri', 'transport', 'Low', 'Hopeful', 'Request for more morning bus services between Puri and nearby villages.', 'More buses needed for villages', 14, 'Resolved', 74],
  ['1111', 'English', 'Karnataka', 'Mysuru', 'roads', 'Medium', 'Frustrated', 'Road repair has been left incomplete for months near the market.', 'Incomplete road repair near market', 9, 'Under Review', 119],
  ['1212', 'Odia', 'Odisha', 'Kalahandi', 'agriculture', 'High', 'Frustrated', 'ଆମ ଗାଁରେ ଉପଯୁକ୍ତ ଜଳସେଚନ ବ୍ୟବସ୍ଥା ନାହିଁ।', 'No irrigation in Kalahandi village', 1, 'Submitted', 356],
];

export const seedComplaints = () =>
  RAW.map(([n, language, state, district, category, urgency, sentiment, text, title, days, status, upvotes]) => {
    const cat = getCategory(category);
    const createdAt = ago(days);
    return {
      id: `VOB-2026-${n}`, title, text, language, state, district, category, urgency, sentiment,
      summary: `Citizens are reporting ${cat.issue} in ${district}.`,
      cluster: cat.cluster, department: cat.department, confidence: 85 + (Number(n) % 12),
      status, createdAt, upvotes, mine: false,
      timeline: buildTimeline(createdAt, status, cat.department),
    };
  });

export const seedPosts = () => [
  {
    id: 'p1', author: 'Anita M., Bhubaneswar', category: 'water', upvotes: 86, createdAt: ago(2),
    title: 'Should ward-level water quality reports be made public every month?',
    body: 'Many of us get cloudy water but no one tells us if it is safe. Monthly public test results would build trust.',
    replies: [
      { author: 'Rahul K.', text: 'Fully agree. Even a simple SMS update would help.', at: ago(1) },
      { author: 'Sneha P.', text: 'Chennai already does this for some zones. It works.', at: ago(1) },
    ],
  },
  {
    id: 'p2', author: 'Suresh R., Warangal', category: 'agriculture', upvotes: 64, createdAt: ago(4),
    title: 'Farmers need daytime power for irrigation pumps',
    body: 'Night-time supply is risky and tiring. A fixed 8-hour daytime slot would transform farming life.',
    replies: [{ author: 'Lakshmi D.', text: 'Same issue in our village. Signing on to this.', at: ago(3) }],
  },
  {
    id: 'p3', author: 'Imran S., Howrah', category: 'health', upvotes: 51, createdAt: ago(6),
    title: 'Mobile health vans for remote villages - good idea?',
    body: 'A weekly visit by a doctor and medicine van could cover villages without a clinic nearby.',
    replies: [],
  },
];

export const seedPolls = () => [
  {
    id: 'poll1', question: 'What should your district prioritise this year?',
    options: [
      { id: 'a', text: 'Clean drinking water', votes: 482 },
      { id: 'b', text: 'Better roads', votes: 311 },
      { id: 'c', text: 'Healthcare access', votes: 397 },
      { id: 'd', text: 'Quality schools', votes: 268 },
    ],
  },
  {
    id: 'poll2', question: 'Would you use a voice-based complaint line in your regional language?',
    options: [
      { id: 'a', text: 'Yes, daily', votes: 214 },
      { id: 'b', text: 'Yes, occasionally', votes: 358 },
      { id: 'c', text: 'Not sure', votes: 72 },
    ],
  },
  {
    id: 'poll3', question: 'Which channel is best to receive complaint status updates?',
    options: [
      { id: 'a', text: 'SMS', votes: 290 },
      { id: 'b', text: 'WhatsApp', votes: 441 },
      { id: 'c', text: 'App notification', votes: 156 },
    ],
  },
];
