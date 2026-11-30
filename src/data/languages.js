export const LANGUAGES = [
  {
    code: 'hi', name: 'Hindi', native: 'हिन्दी', speech: 'hi-IN',
    tagline: 'हर आवाज़ मायने रखती है',
    sample: 'हमारे गाँव में सिंचाई की सुविधा उपलब्ध नहीं है।',
  },
  {
    code: 'en', name: 'English', native: 'English', speech: 'en-IN',
    tagline: 'Every voice matters',
    sample: 'There has been no drinking water supply in our ward for five days. Children and elderly are suffering.',
  },
  {
    code: 'or', name: 'Odia', native: 'ଓଡ଼ିଆ', speech: 'or-IN',
    tagline: 'ପ୍ରତ୍ୟେକ ସ୍ୱର ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ',
    sample: 'ଆମ ଗାଁରେ ଉପଯୁକ୍ତ ଜଳସେଚନ ବ୍ୟବସ୍ଥା ନାହିଁ।',
  },
  {
    code: 'bn', name: 'Bengali', native: 'বাংলা', speech: 'bn-IN',
    tagline: 'প্রতিটি কণ্ঠ গুরুত্বপূর্ণ',
    sample: 'আমাদের গ্রামের হাসপাতালে ডাক্তার নেই, ওষুধও পাওয়া যায় না।',
  },
  {
    code: 'ta', name: 'Tamil', native: 'தமிழ்', speech: 'ta-IN',
    tagline: 'ஒவ்வொரு குரலும் முக்கியம்',
    sample: 'தெருவில் குப்பை அள்ளப்படவில்லை, சாக்கடை நிரம்பி வழிகிறது.',
  },
  {
    code: 'te', name: 'Telugu', native: 'తెలుగు', speech: 'te-IN',
    tagline: 'ప్రతి గొంతుక ముఖ్యమైనది',
    sample: 'రోజుకు ఆరు గంటలు విద్యుత్ కోత ఉంటోంది, రైతులు ఇబ్బంది పడుతున్నారు.',
  },
];

export const getLanguage = (name) => LANGUAGES.find((l) => l.name === name) || LANGUAGES[1];
