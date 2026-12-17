import React, { useState, useEffect, useMemo } from "react";
import {
  Globe,
  ChevronRight,
  ChevronLeft,
  Check,
  ShieldCheck,
  Sparkles,
  Glasses,
  AlertCircle,
  CheckCircle2,
  Send,
  RotateCcw,
} from "lucide-react";

const GOOGLE_SHEETS_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbxbvDhxt5hejNhKA_Az1iqOzxNPJZ-ihRlnviZsTmrt_W_507Hml1fj7Lki10nEy51d/exec";

const HERO_IMAGE_URL =
  "https://images.unsplash.com/photo-1574258495973-f010dfbb5371?auto=format&fit=crop&w=1400&q=85";

const LANGUAGES = [
  { code: "en", label: "English", nativeName: "English", dir: "ltr" },
  { code: "hi", label: "Hindi", nativeName: "हिन्दी", dir: "ltr" },
  { code: "te", label: "Telugu", nativeName: "తెలుగు", dir: "ltr" },
  { code: "ta", label: "Tamil", nativeName: "தமிழ்", dir: "ltr" },
  { code: "kn", label: "Kannada", nativeName: "ಕನ್ನಡ", dir: "ltr" },
  { code: "ml", label: "Malayalam", nativeName: "മലയാളം", dir: "ltr" },
  { code: "mr", label: "Marathi", nativeName: "मराठी", dir: "ltr" },
  { code: "gu", label: "Gujarati", nativeName: "ગુજરાતી", dir: "ltr" },
  { code: "bn", label: "Bengali", nativeName: "বাংলা", dir: "ltr" },
  { code: "pa", label: "Punjabi", nativeName: "ਪੰਜਾਬੀ", dir: "ltr" },
  { code: "or", label: "Odia", nativeName: "ଓଡ଼ିଆ", dir: "ltr" },
  { code: "as", label: "Assamese", nativeName: "অসমীয়া", dir: "ltr" },
  { code: "ur", label: "Urdu", nativeName: "اردو", dir: "rtl" },
];

const BRAND_OPTIONS = [
  "Ray-Ban",
  "Oakley",
  "Vogue Eyewear",
  "Carrera",
  "Polaroid",
  "Fastrack",
  "Titan Eye+",
  "Tommy Hilfiger",
  "Calvin Klein",
  "Armani Exchange",
  "Emporio Armani",
  "BOSS",
  "Hugo",
  "Guess",
  "Police",
  "Nike",
  "Adidas",
  "Puma",
  "Levi’s",
  "Prada",
  "Gucci",
  "Versace",
  "Burberry",
  "Montblanc",
  "Tom Ford",
];

const BASE_TRANSLATIONS = {
  en: {
    surveyTitle: "India Eyewear Consumer Survey 2026",
    tagline: "Your Vision. Your Style. Your Preferences.",
    subtitle: "A nationwide, anonymous consumer research study",
    welcomeTitle: "Welcome!",
    welcomeLead: "Help shape the future of eyewear in India.",
    welcomeDesc:
      "This survey aims to understand eyewear usage, purchasing habits, brand awareness, frame and lens preferences, spending patterns and optical store experiences across India.",
    noRightWrong:
      "There are no right or wrong answers. We are interested in your genuine opinions and preferences.",
    estimatedTimeLabel: "Estimated time",
    estimatedTimeValue: "5–7 minutes",
    privacyHeading: "Your privacy",
    privacyPoints: [
      "This survey is anonymous.",
      "Please do not enter your name, phone number or email address.",
      "No personally identifying information is required.",
      "Responses will be analysed in aggregate for consumer research purposes.",
      "Participation is voluntary.",
    ],
    startButton: "Start Survey",
    changeLanguage: "Language",
    questionCounter: "Question {current} of {total}",
    backButton: "Back",
    continueButton: "Continue",
    submitButton: "Submit Survey",
    submittingText: "Recording your response...",
    optionalBadge: "Optional",
    mandatoryBadge: "Required",
    selectOneHint: "Select one option",
    selectMultipleHint: "Select all that apply",
    shortTextPlaceholder: "Type your answer here...",
    longTextPlaceholder: "Share your thoughts here...",
    missingMandatoryError: "Please answer this required question before continuing.",
    underageBlockedError:
      "Participants under 18 must have permission from a parent or legal guardian to submit this survey.",
    submissionFailedError:
      "We could not submit your response right now. Please check your connection and try again.",
    thankYouTitle: "Thank you!",
    thankYouRecorded: "Your response has been recorded.",
    thankYouDesc:
      "Your contribution helps build a better understanding of eyewear preferences across India.",
    thankYouAppreciation: "We appreciate your time and participation.",
    submitAnotherButton: "Submit Another Response",
    sections: {
      s1: "Section 1: About You",
      s2: "Section 2: Eyewear Usage and Buying Habits",
      s3: "Section 3: Brand Preferences",
      s4: "Section 4: Spending Preferences",
      s5: "Section 5: Lens Preferences",
      s6: "Section 6: Frame and Style Preferences",
      s7: "Section 7: Optical Store Experience",
    },
    questions: {
      q1: "Which state or union territory do you currently live in?",
      q2: "Which city or town do you live in?",
      q3: "What is your age group?",
      q4: "Gender",
      q5: "What best describes your occupation?",
      q6: "If you are under 18, do you have permission from a parent or legal guardian to participate?",
      q7: "Which types of eyewear do you currently use?",
      q8: "How frequently do you purchase eyewear?",
      q9: "How many pairs of spectacles do you currently own?",
      q10: "Where do you usually purchase eyewear?",
      q11: "What is your biggest reason for purchasing new eyewear?",
      q12: "When did you last purchase eyewear?",
      q13: "Approximately how much did you spend on your last eyewear purchase?",
      q14: "Which of these eyewear brands have you heard of?",
      q15: "Which eyewear brand would you most prefer to purchase?",
      q16: "What matters most when choosing an eyewear brand?",
      q17: "Would you pay more for a well-known eyewear brand?",
      q18: "Which price segment do you associate with the eyewear brands you know?",
      q18Hint: "You may mention brand names and price ranges.",
      q19: "What is your usual budget for a spectacle frame alone?",
      q20: "What is your usual budget for complete spectacles (frame + lenses)?",
      q21: "What is your usual budget for sunglasses?",
      q22: "How do you prefer to pay for eyewear?",
      q23: "Which types of lenses do you currently use or prefer?",
      q24: "What is most important when choosing lenses?",
      q25: "Which lens brands have you heard of or purchased?",
      q26: "Which frame materials do you prefer?",
      q27: "Which frame styles do you prefer?",
      q28: "What makes you choose one optical store over another?",
      q29: "What additional products or services would you like an optical store to offer?",
      q30: "What brands, products or services would you like to see more of in your city?",
      q31: "What is one improvement you would like to see in optical stores in India?",
      q32: "Who usually conducts your eye check-ups?",
      q33: "How often do you use contact lenses?",
    },
    options: {
      "Andhra Pradesh": "Andhra Pradesh",
      "Arunachal Pradesh": "Arunachal Pradesh",
      Assam: "Assam",
      Bihar: "Bihar",
      Chhattisgarh: "Chhattisgarh",
      Goa: "Goa",
      Gujarat: "Gujarat",
      Haryana: "Haryana",
      "Himachal Pradesh": "Himachal Pradesh",
      Jharkhand: "Jharkhand",
      Karnataka: "Karnataka",
      Kerala: "Kerala",
      "Madhya Pradesh": "Madhya Pradesh",
      Maharashtra: "Maharashtra",
      Manipur: "Manipur",
      Meghalaya: "Meghalaya",
      Mizoram: "Mizoram",
      Nagaland: "Nagaland",
      Odisha: "Odisha",
      Punjab: "Punjab",
      Rajasthan: "Rajasthan",
      Sikkim: "Sikkim",
      "Tamil Nadu": "Tamil Nadu",
      Telangana: "Telangana",
      Tripura: "Tripura",
      "Uttar Pradesh": "Uttar Pradesh",
      Uttarakhand: "Uttarakhand",
      "West Bengal": "West Bengal",
      "Andaman and Nicobar Islands": "Andaman and Nicobar Islands",
      Chandigarh: "Chandigarh",
      "Dadra and Nagar Haveli and Daman and Diu": "Dadra and Nagar Haveli and Daman and Diu",
      Delhi: "Delhi",
      "Jammu and Kashmir": "Jammu and Kashmir",
      Ladakh: "Ladakh",
      Lakshadweep: "Lakshadweep",
      Puducherry: "Puducherry",
      Other: "Other",
      "Below 18": "Below 18",
      "18–24": "18–24",
      "25–34": "25–34",
      "35–44": "35–44",
      "45–54": "45–54",
      "55–64": "55–64",
      "65 or above": "65 or above",
      Male: "Male",
      Female: "Female",
      "Prefer not to say": "Prefer not to say",
      Student: "Student",
      "Salaried employee": "Salaried employee",
      "Business owner": "Business owner",
      "Self-employed": "Self-employed",
      Homemaker: "Homemaker",
      Professional: "Professional",
      Retired: "Retired",
      "I am 18 or older": "I am 18 or older",
      "I am under 18 and have parent/guardian permission":
        "I am under 18 and have parent/guardian permission",
      "I am under 18 and do not have permission":
        "I am under 18 and do not have permission",
      "Prescription spectacles": "Prescription spectacles",
      "Reading glasses": "Reading glasses",
      "Computer glasses": "Computer glasses",
      Sunglasses: "Sunglasses",
      "Contact lenses": "Contact lenses",
      "I do not currently use eyewear": "I do not currently use eyewear",
      "Every 6 months": "Every 6 months",
      "Once a year": "Once a year",
      "Every 1–2 years": "Every 1–2 years",
      "Every 3–5 years": "Every 3–5 years",
      "Only when necessary": "Only when necessary",
      "I have never purchased eyewear": "I have never purchased eyewear",
      "0": "0",
      "1": "1",
      "2": "2",
      "3": "3",
      "4–5": "4–5",
      "More than 5": "More than 5",
      "Independent local optical store": "Independent local optical store",
      "Branded optical showroom": "Branded optical showroom",
      "Shopping mall optical store": "Shopping mall optical store",
      "Online eyewear website or app": "Online eyewear website or app",
      "Hospital or eye clinic": "Hospital or eye clinic",
      "Change in prescription": "Change in prescription",
      "Fashion or style": "Fashion or style",
      "Replacement of damaged glasses": "Replacement of damaged glasses",
      "Need for an additional pair": "Need for an additional pair",
      "Work or computer use": "Work or computer use",
      "Special occasion or gifting": "Special occasion or gifting",
      "Within the last 3 months": "Within the last 3 months",
      "3–6 months ago": "3–6 months ago",
      "6–12 months ago": "6–12 months ago",
      "1–2 years ago": "1–2 years ago",
      "More than 2 years ago": "More than 2 years ago",
      "Below ₹500": "Below ₹500",
      "₹500–999": "₹500–999",
      "₹1,000–1,999": "₹1,000–1,999",
      "₹2,000–2,999": "₹2,000–2,999",
      "₹3,000–4,999": "₹3,000–4,999",
      "₹5,000–7,499": "₹5,000–7,499",
      "₹7,500–9,999": "₹7,500–9,999",
      "₹10,000–14,999": "₹10,000–14,999",
      "₹15,000 or above": "₹15,000 or above",
      "I do not remember": "I do not remember",
      "I do not recognise any of these": "I do not recognise any of these",
      "No brand preference": "No brand preference",
      "Brand reputation": "Brand reputation",
      "Design and appearance": "Design and appearance",
      "Quality and durability": "Quality and durability",
      "Comfort and fit": "Comfort and fit",
      Price: "Price",
      "Latest trends": "Latest trends",
      "Celebrity or influencer association": "Celebrity or influencer association",
      "Warranty and after-sales service": "Warranty and after-sales service",
      "Definitely yes": "Definitely yes",
      "Probably yes": "Probably yes",
      "Depends on design and quality": "Depends on design and quality",
      "Probably not": "Probably not",
      "Definitely not": "Definitely not",
      "₹1,000–1,499": "₹1,000–1,499",
      "₹1,500–1,999": "₹1,500–1,999",
      "₹10,000 or above": "₹10,000 or above",
      "I do not know": "I do not know",
      "Below ₹1,000": "Below ₹1,000",
      "₹5,000–9,999": "₹5,000–9,999",
      "I do not buy sunglasses": "I do not buy sunglasses",
      UPI: "UPI",
      Cash: "Cash",
      "Debit or credit card": "Debit or credit card",
      EMI: "EMI",
      "Depends on the purchase amount": "Depends on the purchase amount",
      "Single-vision lenses": "Single-vision lenses",
      "Bifocal lenses": "Bifocal lenses",
      "Progressive lenses": "Progressive lenses",
      "Blue-light filter lenses": "Blue-light filter lenses",
      "Photochromic / transition lenses": "Photochromic / transition lenses",
      "Anti-glare lenses": "Anti-glare lenses",
      "High-index thin lenses": "High-index thin lenses",
      "Not sure": "Not sure",
      "Clarity of vision": "Clarity of vision",
      "Thin and lightweight lenses": "Thin and lightweight lenses",
      "Scratch resistance": "Scratch resistance",
      "Anti-reflective coating": "Anti-reflective coating",
      "UV protection": "UV protection",
      "Blue-light filtering": "Blue-light filtering",
      Essilor: "Essilor",
      ZEISS: "ZEISS",
      HOYA: "HOYA",
      Nikon: "Nikon",
      Rodenstock: "Rodenstock",
      "Kodak Lens": "Kodak Lens",
      "I do not know any lens brands": "I do not know any lens brands",
      Metal: "Metal",
      Acetate: "Acetate",
      TR90: "TR90",
      Titanium: "Titanium",
      Plastic: "Plastic",
      "No preference": "No preference",
      Rectangle: "Rectangle",
      Square: "Square",
      Round: "Round",
      Aviator: "Aviator",
      Wayfarer: "Wayfarer",
      "Cat-eye": "Cat-eye",
      Oversized: "Oversized",
      Rimless: "Rimless",
      "Half-rim": "Half-rim",
      "Minimal or unconventional designs": "Minimal or unconventional designs",
      "Better pricing": "Better pricing",
      "More brand choices": "More brand choices",
      "Genuine branded products": "Genuine branded products",
      "Professional eye testing": "Professional eye testing",
      "Expert recommendations": "Expert recommendations",
      "Good customer service": "Good customer service",
      "Warranty and after-sales support": "Warranty and after-sales support",
      "Convenient location": "Convenient location",
      "Faster delivery": "Faster delivery",
      "Digital frame selection": "Digital frame selection",
      "Virtual try-on": "Virtual try-on",
      "Home delivery": "Home delivery",
      "Home eye testing": "Home eye testing",
      "Lens comparison and demonstration": "Lens comparison and demonstration",
      "Free frame adjustments and repairs": "Free frame adjustments and repairs",
      "Online appointment booking": "Online appointment booking",
      "Membership and loyalty benefits": "Membership and loyalty benefits",
      "More international brands": "More international brands",
      "Qualified optometrist or ophthalmologist (eye doctor)":
        "Qualified optometrist or ophthalmologist (eye doctor)",
      "Optical store staff or salesperson":
        "Optical store staff or salesperson",
      "General physician or family doctor":
        "General physician or family doctor",
      "I check myself or do not get eye check-ups":
        "I check myself or do not get eye check-ups",
      "Daily (every day)": "Daily (every day)",
      "A few times a week": "A few times a week",
      "Occasionally / for special occasions":
        "Occasionally / for special occasions",
      "I used to wear them, not anymore": "I used to wear them, not anymore",
      "Never used contact lenses": "Never used contact lenses",
    },
  },
  hi: {
    surveyTitle: "भारत आईवियर उपभोक्ता सर्वेक्षण 2026",
    tagline: "आपकी नज़र। आपकी शैली। आपकी पसंद।",
    subtitle: "एक राष्ट्रव्यापी, गुमनाम उपभोक्ता शोध अध्ययन",
    welcomeTitle: "स्वागत है!",
    welcomeLead: "भारत में आईवियर के भविष्य को आकार देने में मदद करें।",
    welcomeDesc:
      "इस सर्वेक्षण का उद्देश्य पूरे भारत में आईवियर के उपयोग, खरीदारी की आदतों, ब्रांड जागरूकता, फ़्रेम और लेंस की प्राथमिकताओं, खर्च करने के तरीकों और ऑप्टिकल स्टोर के अनुभवों को समझना है।",
    noRightWrong:
      "कोई सही या गलत उत्तर नहीं है। हमें आपकी सच्ची राय और प्राथमिकताओं में रुचि है।",
    estimatedTimeLabel: "अनुमानित समय",
    estimatedTimeValue: "5–7 मिनट",
    privacyHeading: "आपकी गोपनीयता",
    privacyPoints: [
      "यह सर्वेक्षण गुमनाम है।",
      "कृपया अपना नाम, फ़ोन नंबर या ईमेल पता दर्ज न करें।",
      "किसी भी व्यक्तिगत पहचान योग्य जानकारी की आवश्यकता नहीं है।",
      "प्रतिक्रियाओं का विश्लेषण उपभोक्ता शोध के उद्देश्य से सामूहिक रूप से किया जाएगा।",
      "भागीदारी स्वैच्छिक है।",
    ],
    startButton: "सर्वेक्षण शुरू करें",
    changeLanguage: "भाषा",
    questionCounter: "प्रश्न {current} / {total}",
    backButton: "पीछे",
    continueButton: "आगे बढ़ें",
    submitButton: "सर्वेक्षण जमा करें",
    submittingText: "आपकी प्रतिक्रिया दर्ज की जा रही है...",
    optionalBadge: "वैकल्पिक",
    mandatoryBadge: "अनिवार्य",
    selectOneHint: "एक विकल्प चुनें",
    selectMultipleHint: "सभी लागू विकल्प चुनें",
    shortTextPlaceholder: "अपना उत्तर यहाँ लिखें...",
    longTextPlaceholder: "अपने विचार यहाँ साझा करें...",
    missingMandatoryError: "आगे बढ़ने से पहले कृपया इस अनिवार्य प्रश्न का उत्तर दें।",
    underageBlockedError:
      "18 वर्ष से कम आयु के प्रतिभागियों के पास यह सर्वेक्षण जमा करने के लिए माता-पिता या कानूनी अभिभावक की अनुमति होनी आवश्यक है।",
    submissionFailedError:
      "हम अभी आपकी प्रतिक्रिया दर्ज नहीं कर सके। कृपया अपना कनेक्शन जांचें और पुनः प्रयास करें।",
    thankYouTitle: "धन्यवाद!",
    thankYouRecorded: "आपकी प्रतिक्रिया दर्ज कर ली गई है।",
    thankYouDesc:
      "आपका योगदान पूरे भारत में आईवियर प्राथमिकताओं को बेहतर ढंग से समझने में मदद करता है।",
    thankYouAppreciation: "आपके समय और भागीदारी के लिए हम आभारी हैं।",
    submitAnotherButton: "अन्य प्रतिक्रिया दर्ज करें",
    sections: {
      s1: "खंड 1: आपके बारे में",
      s2: "खंड 2: आईवियर उपयोग और खरीदारी की आदतें",
      s3: "खंड 3: ब्रांड प्राथमिकताएं",
      s4: "खंड 4: खर्च करने की प्राथमिकताएं",
      s5: "खंड 5: लेंस प्राथमिकताएं",
      s6: "खंड 6: फ़्रेम और शैली प्राथमिकताएं",
      s7: "खंड 7: ऑप्टिकल स्टोर का अनुभव",
    },
    questions: {
      q1: "आप वर्तमान में किस राज्य या केंद्र शासित प्रदेश में रहते हैं?",
      q2: "आप किस शहर या कस्बे में रहते हैं?",
      q3: "आपका आयु वर्ग क्या है?",
      q4: "लिंग",
      q5: "आपका पेशा सबसे अच्छा किससे वर्णित होता है?",
      q6: "यदि आपकी आयु 18 वर्ष से कम है, तो क्या आपके पास भाग लेने के लिए माता-पिता या कानूनी अभिभावक की अनुमति है?",
      q7: "आप वर्तमान में किस प्रकार के आईवियर का उपयोग करते हैं?",
      q8: "आप कितनी बार आईवियर खरीदते हैं?",
      q9: "आपके पास वर्तमान में चश्मे की कितनी जोड़ियाँ हैं?",
      q10: "आप आमतौर पर आईवियर कहाँ से खरीदते हैं?",
      q11: "नया आईवियर खरीदने का आपका सबसे बड़ा कारण क्या है?",
      q12: "आपने पिछली बार आईवियर कब खरीदा था?",
      q13: "आपने अपनी पिछली आईवियर खरीदारी पर लगभग कितना खर्च किया था?",
      q14: "इनमें से किन आईवियर ब्रांडों के बारे में आपने सुना है?",
      q15: "आप किस आईवियर ब्रांड को खरीदना सबसे अधिक पसंद करेंगे?",
      q16: "आईवियर ब्रांड चुनते समय सबसे महत्वपूर्ण क्या है?",
      q17: "क्या आप किसी जाने-माने आईवियर ब्रांड के लिए अधिक भुगतान करेंगे?",
      q18: "आप जिन आईवियर ब्रांडों को जानते हैं, उनसे आप किस मूल्य वर्ग को जोड़ते हैं?",
      q18Hint: "आप ब्रांड नाम और मूल्य सीमा का उल्लेख कर सकते हैं।",
      q19: "केवल चश्मे के फ़्रेम के लिए आपका सामान्य बजट क्या है?",
      q20: "पूरे चश्मे (फ़्रेम + लेंस) के लिए आपका सामान्य बजट क्या है?",
      q21: "धूप के चश्मे (सनग्लासेस) के लिए आपका सामान्य बजट क्या है?",
      q22: "आप आईवियर के लिए भुगतान करना कैसे पसंद करते हैं?",
      q23: "आप वर्तमान में किस प्रकार के लेंस का उपयोग करते हैं या पसंद करते हैं?",
      q24: "लेंस चुनते समय सबसे महत्वपूर्ण क्या है?",
      q25: "आपने किन लेंस ब्रांडों के बारे में सुना है या खरीदा है?",
      q26: "आपको किस प्रकार के फ़्रेम मटेरियल पसंद हैं?",
      q27: "आपको किस प्रकार की फ़्रेम शैलियाँ पसंद हैं?",
      q28: "किस कारण से आप एक ऑप्टिकल स्टोर को दूसरे के मुकाबले चुनते हैं?",
      q29: "आप चाहेंगे कि ऑप्टिकल स्टोर कौन से अतिरिक्त उत्पाद या सेवाएं प्रदान करें?",
      q30: "आप अपने शहर में किन ब्रांडों, उत्पादों या सेवाओं को अधिक देखना चाहेंगे?",
      q31: "भारत के ऑप्टिकल स्टोर्स में आप एक कौन-सा सुधार देखना चाहेंगे?",
    },
    options: {
      Other: "अन्य",
      "Below 18": "18 से कम",
      "65 or above": "65 या उससे अधिक",
      Male: "पुरुष",
      Female: "महिला",
      "Prefer not to say": "नहीं बताना चाहते",
      Student: "छात्र / छात्रा",
      "Salaried employee": "वेतनभोगी कर्मचारी",
      "Business owner": "व्यापार स्वामी",
      "Self-employed": "स्वरोज़गार",
      Homemaker: "गृहिणी",
      Professional: "पेशेवर",
      Retired: "सेवानिवृत्त",
      "I am 18 or older": "मैं 18 या उससे अधिक आयु का/की हूँ",
      "I am under 18 and have parent/guardian permission":
        "मैं 18 वर्ष से कम आयु का/की हूँ और माता-पिता/अभिभावक की अनुमति है",
      "I am under 18 and do not have permission":
        "मैं 18 वर्ष से कम आयु का/की हूँ और अनुमति नहीं है",
      "Prescription spectacles": "प्रिस्क्रिप्शन चश्मा",
      "Reading glasses": "पढ़ने का चश्मा",
      "Computer glasses": "कंप्यूटर चश्मा",
      Sunglasses: "सनग्लासेस (धूप का चश्मा)",
      "Contact lenses": "कॉन्टैक्ट लेंस",
      "I do not currently use eyewear": "मैं वर्तमान में आईवियर का उपयोग नहीं करता/करती",
      "Every 6 months": "हर 6 महीने में",
      "Once a year": "साल में एक बार",
      "Every 1–2 years": "हर 1–2 साल में",
      "Every 3–5 years": "हर 3–5 साल में",
      "Only when necessary": "केवल ज़रूरत पड़ने पर",
      "I have never purchased eyewear": "मैंने कभी आईवियर नहीं खरीदा है",
      "More than 5": "5 से अधिक",
      "Independent local optical store": "स्वतंत्र स्थानीय ऑप्टिकल स्टोर",
      "Branded optical showroom": "ब्रांडेड ऑप्टिकल शोरूम",
      "Shopping mall optical store": "शॉपिंग मॉल ऑप्टिकल स्टोर",
      "Online eyewear website or app": "ऑनलाइन आईवियर वेबसाइट या ऐप",
      "Hospital or eye clinic": "अस्पताल या नेत्र क्लिनिक",
      "Change in prescription": "प्रिस्क्रिप्शन में बदलाव",
      "Fashion or style": "फ़ैशन या शैली",
      "Replacement of damaged glasses": "खराब/टूटे चश्मे को बदलना",
      "Need for an additional pair": "अतिरिक्त जोड़ी की आवश्यकता",
      "Work or computer use": "काम या कंप्यूटर उपयोग",
      "Special occasion or gifting": "विशेष अवसर या उपहार देने के लिए",
      "Within the last 3 months": "पिछले 3 महीनों के भीतर",
      "3–6 months ago": "3–6 महीने पहले",
      "6–12 months ago": "6–12 महीने पहले",
      "1–2 years ago": "1–2 साल पहले",
      "More than 2 years ago": "2 साल से अधिक समय पहले",
      "Below ₹500": "₹500 से कम",
      "₹15,000 or above": "₹15,000 या उससे अधिक",
      "I do not remember": "मुझे याद नहीं है",
      "I do not recognise any of these": "मैं इनमें से किसी को नहीं पहचानता/पहचानती",
      "No brand preference": "कोई ब्रांड प्राथमिकता नहीं",
      "Brand reputation": "ब्रांड की प्रतिष्ठा",
      "Design and appearance": "डिज़ाइन और दिखावट",
      "Quality and durability": "गुणवत्ता और टिकाऊपन",
      "Comfort and fit": "आराम और फ़िट",
      Price: "क़ीमत",
      "Latest trends": "नवीनतम रुझान",
      "Celebrity or influencer association": "सेलिब्रिटी या इन्फ्लुएंसर जुड़ाव",
      "Warranty and after-sales service": "वारंटी और बिक्री के बाद सेवा",
      "Definitely yes": "निश्चित रूप से हाँ",
      "Probably yes": "संभवतः हाँ",
      "Depends on design and quality": "डिज़ाइन और गुणवत्ता पर निर्भर करता है",
      "Probably not": "संभवतः नहीं",
      "Definitely not": "निश्चित रूप से नहीं",
      "₹10,000 or above": "₹10,000 या उससे अधिक",
      "I do not know": "मुझे नहीं पता",
      "Below ₹1,000": "₹1,000 से कम",
      "I do not buy sunglasses": "मैं सनग्लासेस नहीं खरीदता/खरीदती",
      UPI: "यूपीआई (UPI)",
      Cash: "नकद",
      "Debit or credit card": "डेबिट या क्रेडिट कार्ड",
      EMI: "ईएमआई (EMI)",
      "Depends on the purchase amount": "खरीदारी की राशि पर निर्भर करता है",
      "Single-vision lenses": "सिंगल-विज़न लेंस",
      "Bifocal lenses": "बाइफ़ोकल लेंस",
      "Progressive lenses": "प्रोग्रेसिव लेंस",
      "Blue-light filter lenses": "ब्लू-लाइट फ़िल्टर लेंस",
      "Photochromic / transition lenses": "फ़ोटोक्रोमिक / ट्रांज़िशन लेंस",
      "Anti-glare lenses": "एंटी-ग्लेयर लेंस",
      "High-index thin lenses": "हाई-इंडेक्स पतले लेंस",
      "Not sure": "निश्चित नहीं है",
      "Clarity of vision": "दृष्टि की स्पष्टता",
      "Thin and lightweight lenses": "पतले और हल्के लेंस",
      "Scratch resistance": "खरोंच प्रतिरोधक क्षमता",
      "Anti-reflective coating": "एंटी-रिफ़्लेक्टिव कोटिंग",
      "UV protection": "यूवी (UV) सुरक्षा",
      "Blue-light filtering": "ब्लू-लाइट फ़िल्टरिंग",
      "I do not know any lens brands": "मुझे किसी लेंस ब्रांड की जानकारी नहीं है",
      Metal: "मेटल (धातु)",
      Acetate: "एसीटेट",
      TR90: "टीआर90 (TR90)",
      Titanium: "टाइटेनियम",
      Plastic: "प्लास्टिक",
      "No preference": "कोई प्राथमिकता नहीं",
      Rectangle: "आयताकार (Rectangle)",
      Square: "वर्गाकार (Square)",
      Round: "गोल (Round)",
      Aviator: "एविएटर (Aviator)",
      Wayfarer: "वेफ़रर (Wayfarer)",
      "Cat-eye": "कैट-आई (Cat-eye)",
      Oversized: "ओवरसाइज़्ड (Oversized)",
      Rimless: "रिमलेस (Rimless)",
      "Half-rim": "हाफ़-रिम (Half-rim)",
      "Minimal or unconventional designs": "सरल या अपरंपरागत डिज़ाइन",
      "Better pricing": "बेहतर क़ीमत",
      "More brand choices": "अधिक ब्रांड विकल्प",
      "Genuine branded products": "असली ब्रांडेड उत्पाद",
      "Professional eye testing": "पेशेवर नेत्र परीक्षण",
      "Expert recommendations": "विशेषज्ञ सुझाव",
      "Good customer service": "अच्छी ग्राहक सेवा",
      "Warranty and after-sales support": "वारंटी और बिक्री के बाद सहायता",
      "Convenient location": "सुविधाजनक स्थान",
      "Faster delivery": "तेज़ डिलीवरी",
      "Digital frame selection": "डिजिटल फ़्रेम चयन",
      "Virtual try-on": "वर्चुअल ट्राई-ऑन",
      "Home delivery": "होम डिलीवरी",
      "Home eye testing": "घर पर नेत्र परीक्षण",
      "Lens comparison and demonstration": "लेंस तुलना और प्रदर्शन",
      "Free frame adjustments and repairs": "मुफ़्त फ़्रेम समायोजन और मरम्मत",
      "Online appointment booking": "ऑनलाइन अपॉइंटमेंट बुकिंग",
      "Membership and loyalty benefits": "सदस्यता और लॉयल्टी लाभ",
      "More international brands": "अधिक अंतर्राष्ट्रीय ब्रांड",
    },
  },
};

const REGIONAL_PATCHES = {
  te: {
    surveyTitle: "ఇండియా ఐవేర్ కన్స్యూమర్ సర్వే 2026",
    tagline: "మీ దృష్టి. మీ శైలి. మీ ప్రాధాన్యతలు.",
    subtitle: "దేశవ్యాప్త, అనామక వినియోగదారు పరిశోధన అధ్యయనం",
    welcomeTitle: "స్వాగతం!",
    welcomeLead: "భారతదేశంలో ఐవేర్ భవిష్యత్తును రూపొందించడంలో సహాయపడండి.",
    welcomeDesc:
      "భారతదేశవ్యాప్తంగా ఐవేర్ వినియోగం, కొనుగోలు అలవాట్లు, బ్రాండ్ అవగాహన, ఫ్రేమ్ మరియు లెన్స్ ప్రాధాన్యతలు, ఖర్చు విధానాలు మరియు ఆప్టికల్ స్టోర్ అనుభవాలను అర్థం చేసుకోవడమే ఈ సర్వే లక్ష్యం.",
    noRightWrong:
      "సరైన లేదా తప్పు సమాధానాలు లేవు. మీ నిజమైన అభిప్రాయాలు మరియు ప్రాధాన్యతలపై మాకు ఆసక్తి ఉంది.",
    estimatedTimeLabel: "అంచనా సమయం",
    estimatedTimeValue: "5–7 నిమిషాలు",
    privacyHeading: "మీ గోప్యత",
    privacyPoints: [
      "ఈ సర్వే అనామకమైనది.",
      "దయచేసి మీ పేరు, ఫోన్ నంబర్ లేదా ఇమెయిల్ చిరునామాను నమోదు చేయవద్దు.",
      "వ్యక్తిగతంగా గుర్తించదగిన సమాచారం అవసరం లేదు.",
      "వినియోగదారు పరిశోధన ప్రయోజనాల కోసం ప్రతిస్పందనలను సమూహంగా విశ్లేషిస్తారు.",
      "పాల్గొనడం స్వచ్ఛందమైనది.",
    ],
    startButton: "సర్వే ప్రారంభించండి",
    changeLanguage: "భాష",
    questionCounter: "ప్రశ్న {current} / {total}",
    backButton: "వెనుకకు",
    continueButton: "కొనసాగించండి",
    submitButton: "సర్వే సమర్పించండి",
    submittingText: "మీ ప్రతిస్పందన నమోదు చేయబడుతోంది...",
    optionalBadge: "ఐచ్ఛికం",
    mandatoryBadge: "తప్పనిసరి",
    selectOneHint: "ఒక ఎంపికను ఎంచుకోండి",
    selectMultipleHint: "వర్తించేవన్నీ ఎంచుకోండి",
    shortTextPlaceholder: "మీ సమాధానం ఇక్కడ టైప్ చేయండి...",
    longTextPlaceholder: "మీ అభిప్రాయాలను ఇక్కడ పంచుకోండి...",
    missingMandatoryError: "కొనసాగించే ముందు దయచేసి ఈ తప్పనిసరి ప్రశ్నకు సమాధానం ఇవ్వండి.",
    underageBlockedError:
      "18 సంవత్సరాల కంటే తక్కువ వయస్సు ఉన్నవారు ఈ సర్వేను సమర్పించడానికి తల్లిదండ్రులు లేదా చట్టపరమైన సంరక్షకుల అనుమతి తప్పనిసరిగా కలిగి ఉండాలి.",
    submissionFailedError:
      "మేము ప్రస్తుతం మీ ప్రతిస్పందనను నమోదు చేయలేకపోయాము. దయచేసి మీ కనెక్షన్ తనిఖీ చేసి మళ్లీ ప్రయత్నించండి.",
    thankYouTitle: "ధన్యవాదాలు!",
    thankYouRecorded: "మీ ప్రతిస్పందన నమోదు చేయబడింది.",
    thankYouDesc:
      "మీ సహకారం భారతదేశవ్యాప్తంగా ఐవేర్ ప్రాధాన్యతలను మరింత బాగా అర్థం చేసుకోవడానికి సహాయపడుతుంది.",
    thankYouAppreciation: "మీ సమయం మరియు భాగస్వామ్యానికి మేము కృతజ్ఞులం.",
    submitAnotherButton: "మరొక ప్రతిస్పందన సమర్పించండి",
    sections: {
      s1: "విభాగం 1: మీ గురించి",
      s2: "విభాగం 2: ఐవేర్ వినియోగం మరియు కొనుగోలు అలవాట్లు",
      s3: "విభాగం 3: బ్రాండ్ ప్రాధాన్యతలు",
      s4: "విభాగం 4: ఖర్చు ప్రాధాన్యతలు",
      s5: "విభాగం 5: లెన్స్ ప్రాధాన్యతలు",
      s6: "విభాగం 6: ఫ్రేమ్ మరియు శైలి ప్రాధాన్యతలు",
      s7: "విభాగం 7: ఆప్టికల్ స్టోర్ అనుభవం",
    },
  },
  ta: {
    surveyTitle: "இந்தியா ஐவேர் நுகர்வோர் கணக்கெடுப்பு 2026",
    tagline: "உங்கள் பார்வை. உங்கள் பாணி. உங்கள் விருப்பங்கள்.",
    subtitle: "நாடு தழுவிய, அடையாளம் மறைக்கப்பட்ட நுகர்வோர் ஆராய்ச்சி ஆய்வு",
    welcomeTitle: "வரவேற்கிறோம்!",
    welcomeLead: "இந்தியாவில் ஐவேர் எதிர்காலத்தை வடிவமைக்க உதவுங்கள்.",
    welcomeDesc:
      "இந்தியா முழுவதும் ஐவேர் பயன்பாடு, வாங்கும் பழக்கங்கள், பிராண்ட் விழிப்புணர்வு, ஃபிரேம் மற்றும் லென்ஸ் விருப்பங்கள், செலவு முறைகள் மற்றும் ஆப்டிகல் ஸ்டோர் அனுபவங்களைப் புரிந்துகொள்வதே இக்கணக்கெடுப்பின் நோக்கமாகும்.",
    noRightWrong:
      "சரியான அல்லது தவறான பதில்கள் எதுவும் இல்லை. உங்கள் உண்மையான கருத்துகள் மற்றும் விருப்பங்களில் நாங்கள் ஆர்வம் கொண்டுள்ளோம்.",
    estimatedTimeLabel: "மதிப்பிடப்பட்ட நேரம்",
    estimatedTimeValue: "5–7 நிமிடங்கள்",
    privacyHeading: "உங்கள் தனியுரிமை",
    privacyPoints: [
      "இந்தக் கணக்கெடுப்பு அடையாளம் மறைக்கப்பட்டதாகும்.",
      "தயவுசெய்து உங்கள் பெயர், தொலைபேசி எண் அல்லது மின்னஞ்சல் முகவரியை உள்ளிட வேண்டாம்.",
      "தனிப்பட்ட முறையில் அடையாளம் காணக்கூடிய தகவல் எதுவும் தேவையில்லை.",
      "நுகர்வோர் ஆராய்ச்சி நோக்கங்களுக்காக பதில்கள் தொகுப்பாக பகுப்பாய்வு செய்யப்படும்.",
      "பங்கேற்பு தன்னார்வமானது.",
    ],
    startButton: "கணக்கெடுப்பைத் தொடங்குங்கள்",
    changeLanguage: "மொழி",
    questionCounter: "கேள்வி {current} / {total}",
    backButton: "பின்னால்",
    continueButton: "தொடரவும்",
    submitButton: "கணக்கெடுப்பைச் சமர்ப்பிக்கவும்",
    submittingText: "உங்கள் பதில் பதிவு செய்யப்படுகிறது...",
    optionalBadge: "விருப்பத்திற்குரியது",
    mandatoryBadge: "கட்டாயம்",
    selectOneHint: "ஒன்றைத் தேர்ந்தெடுக்கவும்",
    selectMultipleHint: "பொருந்தும் அனைத்தையும் தேர்ந்தெடுக்கவும்",
    shortTextPlaceholder: "உங்கள் பதிலை இங்கே தட்டச்சு செய்யவும்...",
    longTextPlaceholder: "உங்கள் கருத்துகளை இங்கே பகிரவும்...",
    missingMandatoryError: "தொடர்வதற்கு முன் இந்தக் கட்டாயக் கேள்விக்குப் பதிலளிக்கவும்.",
    underageBlockedError:
      "18 வயதுக்குக் குறைவானவர்கள் இக்கணக்கெடுப்பைச் சமர்ப்பிக்க பெற்றோர் அல்லது சட்டப்பூர்வ பாதுகாவலரின் அனுமதி அவசியம்.",
    submissionFailedError:
      "உங்கள் பதிலை இப்போது பதிவு செய்ய முடியவில்லை. உங்கள் இணைப்பைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.",
    thankYouTitle: "நன்றி!",
    thankYouRecorded: "உங்கள் பதில் பதிவு செய்யப்பட்டது.",
    thankYouDesc:
      "உங்கள் பங்களிப்பு இந்தியா முழுவதும் ஐவேர் விருப்பங்களை நன்கு புரிந்துகொள்ள உதவுகிறது.",
    thankYouAppreciation: "உங்கள் நேரத்திற்கும் பங்கேற்பிற்கும் நன்றி.",
    submitAnotherButton: "மற்றொரு பதிலைச் சமர்ப்பிக்கவும்",
    sections: {
      s1: "பிரிவு 1: உங்களைப் பற்றி",
      s2: "பிரிவு 2: ஐவேர் பயன்பாடு மற்றும் வாங்கும் பழக்கங்கள்",
      s3: "பிரிவு 3: பிராண்ட் விருப்பங்கள்",
      s4: "பிரிவு 4: செலவு விருப்பங்கள்",
      s5: "பிரிவு 5: லென்ஸ் விருப்பங்கள்",
      s6: "பிரிவு 6: ஃபிரேம் மற்றும் பாணி விருப்பங்கள்",
      s7: "பிரிவு 7: ஆப்டிகல் ஸ்டோர் அனுபவம்",
    },
  },
  kn: {
    surveyTitle: "ಇಂಡಿಯಾ ಐವೇರ್ ಕನ್ಸ್ಯೂಮರ್ ಸರ್ವೆ 2026",
    tagline: "ನಿಮ್ಮ ದೃಷ್ಟಿ. ನಿಮ್ಮ ಶೈಲಿ. ನಿಮ್ಮ ಆದ್ಯತೆಗಳು.",
    subtitle: "ರಾಷ್ಟ್ರವ್ಯಾಪಿ, ಅನಾಮಧೇಯ ಗ್ರಾಹಕ ಸಂಶೋಧನಾ ಅಧ್ಯಯನ",
    welcomeTitle: "ಸ್ವಾಗತ!",
    welcomeLead: "ಭಾರತದಲ್ಲಿ ಐವೇರ್ ಭವಿಷ್ಯವನ್ನು ರೂಪಿಸಲು ಸಹಾಯ ಮಾಡಿ.",
    welcomeDesc:
      "ಭಾರತದಾದ್ಯಂತ ಐವೇರ್ ಬಳಕೆ, ಖರೀದಿ ಅಭ್ಯಾಸಗಳು, ಬ್ರ್ಯಾಂಡ್ ಅರಿವು, ಫ್ರೇಮ್ ಮತ್ತು ಲೆನ್ಸ್ ಆದ್ಯತೆಗಳು, ಖರ್ಚು ವಿಧಾನಗಳು ಮತ್ತು ಆಪ್ಟಿಕಲ್ ಸ್ಟೋರ್ ಅನುಭವಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು ಈ ಸಮೀಕ್ಷೆಯ ಉದ್ದೇಶವಾಗಿದೆ.",
    noRightWrong:
      "ಸರಿಯಾದ ಅಥವಾ ತಪ್ಪಾದ ಉತ್ತರಗಳಿಲ್ಲ. ನಿಮ್ಮ ನಿಜವಾದ ಅಭಿಪ್ರಾಯಗಳು ಮತ್ತು ಆದ್ಯತೆಗಳಲ್ಲಿ ನಮಗೆ ಆಸಕ್ತಿಯಿದೆ.",
    estimatedTimeLabel: "ಅಂದಾಜು ಸಮಯ",
    estimatedTimeValue: "5–7 ನಿಮಿಷಗಳು",
    privacyHeading: "ನಿಮ್ಮ ಗೌಪ್ಯತೆ",
    privacyPoints: [
      "ಈ ಸಮೀಕ್ಷೆಯು ಅನಾಮಧೇಯವಾಗಿದೆ.",
      "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರು, ಫೋನ್ ಸಂಖ್ಯೆ ಅಥವಾ ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ನಮೂದಿಸಬೇಡಿ.",
      "ವೈಯಕ್ತಿಕವಾಗಿ ಗುರುತಿಸಬಹುದಾದ ಯಾವುದೇ ಮಾಹಿತಿ ಅಗತ್ಯವಿಲ್ಲ.",
      "ಗ್ರಾಹಕ ಸಂಶೋಧನಾ ಉದ್ದೇಶಗಳಿಗಾಗಿ ಪ್ರತಿಕ್ರಿಯೆಗಳನ್ನು ಒಟ್ಟಾರೆಯಾಗಿ ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತದೆ.",
      "ಭಾಗವಹಿಸುವಿಕೆಯು ಸ್ವಯಂಪ್ರೇರಿತವಾಗಿದೆ.",
    ],
    startButton: "ಸಮೀಕ್ಷೆ ಪ್ರಾರಂಭಿಸಿ",
    changeLanguage: "ಭಾಷೆ",
    questionCounter: "ಪ್ರಶ್ನೆ {current} / {total}",
    backButton: "ಹಿಂದೆ",
    continueButton: "ಮುಂದುವರಿಸಿ",
    submitButton: "ಸಮೀಕ್ಷೆ ಸಲ್ಲಿಸಿ",
    submittingText: "ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ದಾಖಲಿಸಲಾಗುತ್ತಿದೆ...",
    optionalBadge: "ಐಚ್ಛಿಕ",
    mandatoryBadge: "ಕಡ್ಡಾಯ",
    selectOneHint: "ಒಂದು ಆಯ್ಕೆಯನ್ನು ಆರಿಸಿ",
    selectMultipleHint: "ಅನ್ವಯವಾಗುವ ಎಲ್ಲವನ್ನೂ ಆರಿಸಿ",
    shortTextPlaceholder: "ನಿಮ್ಮ ಉತ್ತರವನ್ನು ಇಲ್ಲಿ ಟೈಪ್ ಮಾಡಿ...",
    longTextPlaceholder: "ನಿಮ್ಮ ಅನಿಸಿಕೆಗಳನ್ನು ಇಲ್ಲಿ ಹಂಚಿಕೊಳ್ಳಿ...",
    missingMandatoryError: "ಮುಂದುವರಿಯುವ ಮೊದಲು ದಯವಿಟ್ಟು ಈ ಕಡ್ಡಾಯ ಪ್ರಶ್ನೆಗೆ ಉತ್ತರಿಸಿ.",
    underageBlockedError:
      "18 ವರ್ಷಕ್ಕಿಂತ ಕಡಿಮೆ ವಯಸ್ಸಿನವರು ಈ ಸಮೀಕ್ಷೆಯನ್ನು ಸಲ್ಲಿಸಲು ಪೋಷಕರು ಅಥವಾ ಕಾನೂನುಬದ್ಧ ಪಾಲಕರ ಅನುಮತಿ ಹೊಂದಿರಬೇಕು.",
    submissionFailedError:
      "ಈಗ ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ದಾಖಲಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಸಂಪರ್ಕವನ್ನು ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    thankYouTitle: "ಧನ್ಯವಾದಗಳು!",
    thankYouRecorded: "ನಿಮ್ಮ ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ದಾಖಲಿಸಲಾಗಿದೆ.",
    thankYouDesc:
      "ನಿಮ್ಮ ಕೊಡುಗೆಯು ಭಾರತದಾದ್ಯಂತ ಐವೇರ್ ಆದ್ಯತೆಗಳನ್ನು ಉತ್ತಮವಾಗಿ ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.",
    thankYouAppreciation: "ನಿಮ್ಮ ಸಮಯ ಮತ್ತು ಭಾಗವಹಿಸುವಿಕೆಗಾಗಿ ನಾವು ಕೃತಜ್ಞರಾಗಿದ್ದೇವೆ.",
    submitAnotherButton: "ಮತ್ತೊಂದು ಪ್ರತಿಕ್ರಿಯೆಯನ್ನು ಸಲ್ಲಿಸಿ",
    sections: {
      s1: "ವಿಭಾಗ 1: ನಿಮ್ಮ ಬಗ್ಗೆ",
      s2: "ವಿಭಾಗ 2: ಐವೇರ್ ಬಳಕೆ ಮತ್ತು ಖರೀದಿ ಅಭ್ಯಾಸಗಳು",
      s3: "ವಿಭಾಗ 3: ಬ್ರ್ಯಾಂಡ್ ಆದ್ಯತೆಗಳು",
      s4: "ವಿಭಾಗ 4: ಖರ್ಚು ಆದ್ಯತೆಗಳು",
      s5: "ವಿಭಾಗ 5: ಲೆನ್ಸ್ ಆದ್ಯತೆಗಳು",
      s6: "ವಿಭಾಗ 6: ಫ್ರೇಮ್ ಮತ್ತು ಶೈಲಿ ಆದ್ಯತೆಗಳು",
      s7: "ವಿಭಾಗ 7: ಆಪ್ಟಿಕಲ್ ಸ್ಟೋರ್ ಅನುಭವ",
    },
  },
  ml: {
    surveyTitle: "ഇന്ത്യ ഐവെയർ കൺസ്യൂമർ സർവേ 2026",
    tagline: "നിങ്ങളുടെ കാഴ്ച. നിങ്ങളുടെ ശൈലി. നിങ്ങളുടെ മുൻഗണനകൾ.",
    subtitle: "രാജ്യവ്യാപകമായ, അജ്ഞാത ഉപഭോക്തൃ ഗവേഷണ പഠനം",
    welcomeTitle: "സ്വാഗതം!",
    welcomeLead: "ഇന്ത്യയിലെ ഐവെയറിന്റെ ഭാവി രൂപപ്പെടുത്താൻ സഹായിക്കുക.",
    welcomeDesc:
      "ഇന്ത്യയിലുടനീളമുള്ള ഐവെയർ ഉപയോഗം, വാങ്ങൽ ശീലങ്ങൾ, ബ്രാൻഡ് അവബോധം, ഫ്രെയിം-ലെൻസ് മുൻഗണനകൾ, ചെലവഴിക്കൽ രീതികൾ, ഒപ്റ്റിക്കൽ സ്റ്റോർ അനുഭവങ്ങൾ എന്നിവ മനസ്സിലാക്കുകയാണ് ഈ സർവേയുടെ ലക്ഷ്യം.",
    noRightWrong:
      "ശരിയായതോ തെറ്റായതോ ആയ ഉത്തരങ്ങളില്ല. നിങ്ങളുടെ യഥാർത്ഥ അഭിപ്രായങ്ങളും മുൻഗണനകളുമാണ് ഞങ്ങൾക്ക് പ്രധാനം.",
    estimatedTimeLabel: "കണക്കാക്കിയ സമയം",
    estimatedTimeValue: "5–7 മിനിറ്റ്",
    privacyHeading: "നിങ്ങളുടെ സ്വകാര്യത",
    privacyPoints: [
      "ഈ സർവേ അജ്ഞാതമാണ്.",
      "ദയവായി നിങ്ങളുടെ പേര്, ഫോൺ നമ്പർ അല്ലെങ്കിൽ ഇമെയിൽ വിലാസം നൽകരുത്.",
      "വ്യക്തിപരമായി തിരിച്ചറിയാൻ കഴിയുന്ന വിവരങ്ങളൊന്നും ആവശ്യമില്ല.",
      "ഉപഭോക്തൃ ഗവേഷണ ആവശ്യങ്ങൾക്കായി പ്രതികരണങ്ങൾ മൊത്തത്തിൽ വിശകലനം ചെയ്യും.",
      "പങ്കാളിത്തം സ്വമേധയാ ഉള്ളതാണ്.",
    ],
    startButton: "സർവേ ആരംഭിക്കുക",
    changeLanguage: "ഭാഷ",
    questionCounter: "ചോദ്യം {current} / {total}",
    backButton: "പിന്നിലേക്ക്",
    continueButton: "തുടരുക",
    submitButton: "സർവേ സമർപ്പിക്കുക",
    submittingText: "നിങ്ങളുടെ പ്രതികരണം രേഖപ്പെടുത്തുന്നു...",
    optionalBadge: "ഓപ്ഷണൽ",
    mandatoryBadge: "നിർബന്ധം",
    selectOneHint: "ഒരു ഓപ്ഷൻ തിരഞ്ഞെടുക്കുക",
    selectMultipleHint: "ബാധകമായവയെല്ലാം തിരഞ്ഞെടുക്കുക",
    shortTextPlaceholder: "നിങ്ങളുടെ ഉത്തരം ഇവിടെ ടൈപ്പ് ചെയ്യുക...",
    longTextPlaceholder: "നിങ്ങളുടെ അഭിപ്രായങ്ങൾ ഇവിടെ പങ്കുവെക്കുക...",
    missingMandatoryError: "തുടരുന്നതിന് മുമ്പ് ഈ നിർബന്ധിത ചോദ്യത്തിന് ഉത്തരം നൽകുക.",
    underageBlockedError:
      "18 വയസ്സിന് താഴെയുള്ളവർ ഈ സർവേ സമർപ്പിക്കാൻ മാതാപിതാക്കളുടെയോ നിയമപരമായ രക്ഷകർത്താവിന്റെയോ അനുമതി ഉണ്ടായിരിക്കണം.",
    submissionFailedError:
      "ഞങ്ങൾക്ക് ഇപ്പോൾ നിങ്ങളുടെ പ്രതികരണം രേഖപ്പെടുത്താൻ കഴിഞ്ഞില്ല. കണക്ഷൻ പരിശോധിച്ച് വീണ്ടും ശ്രമിക്കുക.",
    thankYouTitle: "നന്ദി!",
    thankYouRecorded: "നിങ്ങളുടെ പ്രതികരണം രേഖപ്പെടുത്തിയിരിക്കുന്നു.",
    thankYouDesc:
      "ഇന്ത്യയിലുടനീളമുള്ള ഐവെയർ മുൻഗണനകൾ നന്നായി മനസ്സിലാക്കാൻ നിങ്ങളുടെ സംഭാവന സഹായിക്കുന്നു.",
    thankYouAppreciation: "നിങ്ങളുടെ സമയത്തിനും പങ്കാളിത്തത്തിനും നന്ദി.",
    submitAnotherButton: "മറ്റൊരു പ്രതികരണം സമർപ്പിക്കുക",
    sections: {
      s1: "വിഭാഗം 1: നിങ്ങളെക്കുറിച്ച്",
      s2: "വിഭാഗം 2: ഐവെയർ ഉപയോഗവും വാങ്ങൽ ശീലങ്ങളും",
      s3: "വിഭാഗം 3: ബ്രാൻഡ് മുൻഗണനകൾ",
      s4: "വിഭാഗം 4: ചെലവഴിക്കൽ മുൻഗണനകൾ",
      s5: "വിഭാഗം 5: ലെൻസ് മുൻഗണനകൾ",
      s6: "വിഭാഗം 6: ഫ്രെയിം, ശൈലി മുൻഗണനകൾ",
      s7: "വിഭാഗം 7: ഒപ്റ്റിക്കൽ സ്റ്റോർ അനുഭവം",
    },
  },
  mr: {
    surveyTitle: "इंडिया आयवेअर कंझ्युमर सर्वे 2026",
    tagline: "तुमची दृष्टी. तुमची शैली. तुमच्या पसंती.",
    subtitle: "देशव्यापी, निनावी ग्राहक संशोधन अभ्यास",
    welcomeTitle: "स्वागत आहे!",
    welcomeLead: "भारतातील आयवेअरचे भविष्य घडविण्यास मदत करा.",
    welcomeDesc:
      "संपूर्ण भारतातील आयवेअरचा वापर, खरेदीच्या सवयी, ब्रँड जागरूकता, फ्रेम आणि लेन्स पसंती, खर्चाचे पॅटर्न आणि ऑप्टिकल स्टोअरचे अनुभव समजून घेणे हा या सर्वेक्षणाचा उद्देश आहे.",
    noRightWrong:
      "कोणतीही अचूक किंवा चुकीची उत्तरे नाहीत. आम्हाला तुमच्या प्रामाणिक मतांमध्ये आणि पसंतींमध्ये रस आहे.",
    estimatedTimeLabel: "अंदाजे वेळ",
    estimatedTimeValue: "5–7 मिनिटे",
    privacyHeading: "तुमची गोपनीयता",
    privacyPoints: [
      "हे सर्वेक्षण निनावी आहे.",
      "कृपया तुमचे नाव, फोन नंबर किंवा ईमेल पत्ता प्रविष्ट करू नका.",
      "कोणतीही वैयक्तिक ओळख पटवणारी माहिती आवश्यक नाही.",
      "ग्राहक संशोधनासाठी प्रतिसादांचे एकत्रित विश्लेषण केले जाईल.",
      "सहभाग ऐच्छिक आहे.",
    ],
    startButton: "सर्वेक्षण सुरू करा",
    changeLanguage: "भाषा",
    questionCounter: "प्रश्न {current} / {total}",
    backButton: "मागे",
    continueButton: "पुढे चला",
    submitButton: "सर्वेक्षण सबमिट करा",
    submittingText: "तुमचा प्रतिसाद नोंदवला जात आहे...",
    optionalBadge: "पर्यायी",
    mandatoryBadge: "आवश्यक",
    selectOneHint: "एक पर्याय निवडा",
    selectMultipleHint: "लागू असलेले सर्व पर्याय निवडा",
    shortTextPlaceholder: "तुमचे उत्तर येथे लिहा...",
    longTextPlaceholder: "तुमचे विचार येथे शेअर करा...",
    missingMandatoryError: "पुढे जाण्यापूर्वी कृपया या आवश्यक प्रश्नाचे उत्तर द्या.",
    underageBlockedError:
      "18 वर्षांखालील सहभागींकडे हे सर्वेक्षण सबमिट करण्यासाठी पालक किंवा कायदेशीर पालकांची परवानगी असणे आवश्यक आहे.",
    submissionFailedError:
      "आम्ही आत्ता तुमचा प्रतिसाद नोंदवू शकलो नाही. कृपया तुमचे कनेक्शन तपासा आणि पुन्हा प्रयत्न करा.",
    thankYouTitle: "धन्यवाद!",
    thankYouRecorded: "तुमचा प्रतिसाद नोंदवला गेला आहे.",
    thankYouDesc:
      "तुमचे योगदान संपूर्ण भारतातील आयवेअर पसंती अधिक चांगल्या प्रकारे समजून घेण्यास मदत करते.",
    thankYouAppreciation: "तुमच्या वेळेबद्दल आणि सहभागाबद्दल आम्ही आभारी आहोत.",
    submitAnotherButton: "दुसरा प्रतिसाद सबमिट करा",
    sections: {
      s1: "विभाग 1: तुमच्याबद्दल",
      s2: "विभाग 2: आयवेअर वापर आणि खरेदीच्या सवयी",
      s3: "विभाग 3: ब्रँड पसंती",
      s4: "विभाग 4: खर्चाच्या पसंती",
      s5: "विभाग 5: लेन्स पसंती",
      s6: "विभाग 6: फ्रेम आणि शैली पसंती",
      s7: "विभाग 7: ऑप्टिकल स्टोअर अनुभव",
    },
  },
  gu: {
    surveyTitle: "ઇન્ડિયા આઇવેર કન્ઝ્યુમર સર્વે 2026",
    tagline: "તમારી દ્રષ્ટિ. તમારી શૈલી. તમારી પસંદગી.",
    subtitle: "રાષ્ટ્રવ્યાપી, અનામી ગ્રાહક સંશોધન અભ્યાસ",
    welcomeTitle: "સ્વાગત છે!",
    welcomeLead: "ભારતમાં આઇવેરના ભવિષ્યને આકાર આપવામાં મદદ કરો.",
    welcomeDesc:
      "આ સર્વેનો હેતુ સમગ્ર ભારતમાં આઇવેરનો ઉપયોગ, ખરીદીની આદતો, બ્રાન્ડ જાગરૂકતા, ફ્રેમ અને લેન્સની પસંદગી, ખર્ચ કરવાની રીતો અને ઓપ્ટિકલ સ્ટોરના અનુભવોને સમજવાનો છે.",
    noRightWrong:
      "કોઈ સાચા કે ખોટા જવાબો નથી. અમને તમારા સાચા મંતવ્યો અને પસંદગીમાં રસ છે.",
    estimatedTimeLabel: "અંદાજિત સમય",
    estimatedTimeValue: "5–7 મિનિટ",
    privacyHeading: "તમારી ગોપનીયતા",
    privacyPoints: [
      "આ સર્વે અનામી છે.",
      "કૃપા કરીને તમારું નામ, ફોન નંબર અથવા ઇમેલ સરનામું દાખલ કરશો નહીં.",
      "વ્યક્તિગત રીતે ઓળખી શકાય તેવી કોઈ માહિતી જરૂરી નથી.",
      "ગ્રાહક સંશોધન હેતુઓ માટે પ્રતિભાવોનું સામૂહિક વિશ્લેષણ કરવામાં આવશે.",
      "ભાગીદારી સ્વૈચ્છિક છે.",
    ],
    startButton: "સર્વે શરૂ કરો",
    changeLanguage: "ભાષા",
    questionCounter: "પ્રશ્ન {current} / {total}",
    backButton: "પાછળ",
    continueButton: "ચાલુ રાખો",
    submitButton: "સર્વે સબમિટ કરો",
    submittingText: "તમારો પ્રતિભાવ નોંધાઈ રહ્યો છે...",
    optionalBadge: "વૈકલ્પિક",
    mandatoryBadge: "ફરજિયાત",
    selectOneHint: "એક વિકલ્પ પસંદ કરો",
    selectMultipleHint: "લાગુ પડતા તમામ પસંદ કરો",
    shortTextPlaceholder: "તમારો જવાબ અહીં લખો...",
    longTextPlaceholder: "તમારા વિચારો અહીં શેર કરો...",
    missingMandatoryError: "આગળ વધતા પહેલા કૃપા કરીને આ ફરજિયાત પ્રશ્નનો જવાબ આપો.",
    underageBlockedError:
      "18 વર્ષથી ઓછી ઉંમરના સહભાગીઓ પાસે આ સર્વે સબમિટ કરવા માટે માતાપિતા અથવા કાનૂની વાલીની પરવાનગી હોવી આવશ્યક છે.",
    submissionFailedError:
      "અમે અત્યારે તમારો પ્રતિભાવ નોંધી શક્યા નથી. કૃપા કરીને તમારું કનેક્શન તપાસો અને ફરી પ્રયાસ કરો.",
    thankYouTitle: "આભાર!",
    thankYouRecorded: "તમારો પ્રતિભાવ નોંધવામાં આવ્યો છે.",
    thankYouDesc:
      "તમારું યોગદાન સમગ્ર ભારતમાં આઇવેરની પસંદગીઓને વધુ સારી રીતે સમજવામાં મદદ કરે છે.",
    thankYouAppreciation: "તમારા સમય અને ભાગીદારી બદલ અમે આભારી છીએ.",
    submitAnotherButton: "બીજો પ્રતિભાવ સબમિટ કરો",
    sections: {
      s1: "વિભાગ 1: તમારા વિશે",
      s2: "વિભાગ 2: આઇવેર ઉપયોગ અને ખરીદીની આદતો",
      s3: "વિભાગ 3: બ્રાન્ડ પસંદગી",
      s4: "વિભાગ 4: ખર્ચ પસંદગી",
      s5: "વિભાગ 5: લેન્સ પસંદગી",
      s6: "વિભાગ 6: ફ્રેમ અને શૈલી પસંદગી",
      s7: "વિભાગ 7: ઓપ્ટિકલ સ્ટોરનો અનુભવ",
    },
  },
  bn: {
    surveyTitle: "ইন্ডিয়া আইওয়্যার কনজিউমার সার্ভে ২০২৬",
    tagline: "আপনার দৃষ্টি। আপনার শৈলী। আপনার পছন্দ।",
    subtitle: "দেশব্যাপী, বেনামী ভোক্তা গবেষণা অধ্যয়ন",
    welcomeTitle: "স্বাগতম!",
    welcomeLead: "ভারতে আইওয়্যারের ভবিষ্যৎ গঠনে সহায়তা করুন।",
    welcomeDesc:
      "এই জরিপের উদ্দেশ্য হলো ভারতজুড়ে আইওয়্যারের ব্যবহার, কেনাকাটার অভ্যাস, ব্র্যান্ড সচেতনতা, ফ্রেম ও লেন্সের পছন্দ, খরচের ধরণ এবং অপটিক্যাল স্টোরের অভিজ্ঞতা বোঝা।",
    noRightWrong:
      "কোনো সঠিক বা ভুল উত্তর নেই। আমরা আপনার প্রকৃত মতামত ও পছন্দে আগ্রহী।",
    estimatedTimeLabel: "আনুমানিক সময়",
    estimatedTimeValue: "৫–৭ মিনিট",
    privacyHeading: "আপনার গোপনীয়তা",
    privacyPoints: [
      "এই জরিপটি সম্পূর্ণ বেনামী।",
      "অনুগ্রহ করে আপনার নাম, ফোন নম্বর বা ইমেইল ঠিকানা লিখবেন না।",
      "ব্যক্তিগতভাবে শনাক্তযোগ্য কোনো তথ্যের প্রয়োজন নেই।",
      "ভোক্তা গবেষণার উদ্দেশ্যে প্রতিক্রিয়াগুলো সামগ্রিকভাবে বিশ্লেষণ করা হবে।",
      "অংশগ্রহণ স্বেচ্ছাধীন।",
    ],
    startButton: "জরিপ শুরু করুন",
    changeLanguage: "ভাষা",
    questionCounter: "প্রশ্ন {current} / {total}",
    backButton: "পেছনে",
    continueButton: "এগিয়ে যান",
    submitButton: "জরিপ জমা দিন",
    submittingText: "আপনার প্রতিক্রিয়া সংরক্ষণ করা হচ্ছে...",
    optionalBadge: "ঐচ্ছিক",
    mandatoryBadge: "বাধ্যতামূলক",
    selectOneHint: "একটি বিকল্প নির্বাচন করুন",
    selectMultipleHint: "প্রযোজ্য সবগুলো নির্বাচন করুন",
    shortTextPlaceholder: "আপনার উত্তর এখানে লিখুন...",
    longTextPlaceholder: "আপনার মতামত এখানে লিখুন...",
    missingMandatoryError: "এগিয়ে যাওয়ার আগে অনুগ্রহ করে এই বাধ্যতামূলক প্রশ্নের উত্তর দিন।",
    underageBlockedError:
      "১৮ বছরের কম বয়সীদের এই জরিপ জমা দেওয়ার জন্য পিতা-মাতা বা আইনগত অভিভাবকের অনুমতি থাকতে হবে।",
    submissionFailedError:
      "আমরা এখনই আপনার প্রতিক্রিয়া সংরক্ষণ করতে পারিনি। অনুগ্রহ করে সংযোগ যাচাই করে আবার চেষ্টা করুন।",
    thankYouTitle: "ধন্যবাদ!",
    thankYouRecorded: "আপনার প্রতিক্রিয়া সংরক্ষণ করা হয়েছে।",
    thankYouDesc:
      "আপনার অবদান ভারতজুড়ে আইওয়্যারের পছন্দগুলো আরও ভালোভাবে বুঝতে সাহায্য করে।",
    thankYouAppreciation: "আপনার সময় ও অংশগ্রহণের জন্য আমরা কৃতজ্ঞ।",
    submitAnotherButton: "আরেকটি প্রতিক্রিয়া জমা দিন",
    sections: {
      s1: "বিভাগ ১: আপনার সম্পর্কে",
      s2: "বিভাগ ২: আইওয়্যার ব্যবহার ও কেনাকাটার অভ্যাস",
      s3: "বিভাগ ৩: ব্র্যান্ড পছন্দ",
      s4: "বিভাগ ৪: খরচের পছন্দ",
      s5: "বিভাগ ৫: লেন্স পছন্দ",
      s6: "বিভাগ ৬: ফ্রেম ও শৈলীর পছন্দ",
      s7: "বিভাগ ৭: অপটিক্যাল স্টোরের অভিজ্ঞতা",
    },
  },
  pa: {
    surveyTitle: "ਇੰਡੀਆ ਆਈਵੀਅਰ ਕੰਜ਼ਿਊਮਰ ਸਰਵੇ 2026",
    tagline: "ਤੁਹਾਡੀ ਨਜ਼ਰ। ਤੁਹਾਡੀ ਸ਼ੈਲੀ। ਤੁਹਾਡੀਆਂ ਪਸੰਦਾਂ।",
    subtitle: "ਦੇਸ਼-ਵਿਆਪੀ, ਗੁਮਨਾਮ ਖਪਤਕਾਰ ਖੋਜ ਅਧਿਐਨ",
    welcomeTitle: "ਜੀ ਆਇਆਂ ਨੂੰ!",
    welcomeLead: "ਭਾਰਤ ਵਿੱਚ ਆਈਵੀਅਰ ਦੇ ਭਵਿੱਖ ਨੂੰ ਆਕਾਰ ਦੇਣ ਵਿੱਚ ਮਦਦ ਕਰੋ।",
    welcomeDesc:
      "ਇਸ ਸਰਵੇਖਣ ਦਾ ਉਦੇਸ਼ ਪੂਰੇ ਭਾਰਤ ਵਿੱਚ ਆਈਵੀਅਰ ਦੀ ਵਰਤੋਂ, ਖਰੀਦਦਾਰੀ ਦੀਆਂ ਆਦਤਾਂ, ਬ੍ਰਾਂਡ ਜਾਗਰੂਕਤਾ, ਫਰੇਮ ਅਤੇ ਲੈਂਸ ਪਸੰਦਾਂ, ਖਰਚਣ ਦੇ ਤਰੀਕਿਆਂ ਅਤੇ ਆਪਟੀਕਲ ਸਟੋਰ ਦੇ ਅਨੁਭਵਾਂ ਨੂੰ ਸਮਝਣਾ ਹੈ।",
    noRightWrong:
      "ਕੋਈ ਸਹੀ ਜਾਂ ਗਲਤ ਜਵਾਬ ਨਹੀਂ ਹੈ। ਸਾਨੂੰ ਤੁਹਾਡੇ ਅਸਲੀ ਵਿਚਾਰਾਂ ਅਤੇ ਪਸੰਦਾਂ ਵਿੱਚ ਦਿਲਚਸਪੀ ਹੈ।",
    estimatedTimeLabel: "ਅਨੁਮਾਨਿਤ ਸਮਾਂ",
    estimatedTimeValue: "5–7 ਮਿੰਟ",
    privacyHeading: "ਤੁਹਾਡੀ ਗੁਪਤਤਾ",
    privacyPoints: [
      "ਇਹ ਸਰਵੇਖਣ ਗੁਮਨਾਮ ਹੈ।",
      "ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਨਾਮ, ਫ਼ੋਨ ਨੰਬਰ ਜਾਂ ਈਮੇਲ ਪਤਾ ਦਰਜ ਨਾ ਕਰੋ।",
      "ਕਿਸੇ ਵੀ ਨਿੱਜੀ ਪਛਾਣ ਵਾਲੀ ਜਾਣਕਾਰੀ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।",
      "ਖਪਤਕਾਰ ਖੋਜ ਦੇ ਉਦੇਸ਼ ਲਈ ਜਵਾਬਾਂ ਦਾ ਸਮੂਹਿਕ ਵਿਸ਼ਲੇਸ਼ਣ ਕੀਤਾ ਜਾਵੇਗਾ।",
      "ਭਾਗੀਦਾਰੀ ਸਵੈ-ਇੱਛਤ ਹੈ।",
    ],
    startButton: "ਸਰਵੇਖਣ ਸ਼ੁਰੂ ਕਰੋ",
    changeLanguage: "ਭਾਸ਼ਾ",
    questionCounter: "ਸਵਾਲ {current} / {total}",
    backButton: "ਪਿੱਛੇ",
    continueButton: "ਜਾਰੀ ਰੱਖੋ",
    submitButton: "ਸਰਵੇਖਣ ਜਮ੍ਹਾਂ ਕਰੋ",
    submittingText: "ਤੁਹਾਡਾ ਜਵਾਬ ਦਰਜ ਕੀਤਾ ਜਾ ਰਿਹਾ ਹੈ...",
    optionalBadge: "ਵਿਕਲਪਿਕ",
    mandatoryBadge: "ਜ਼ਰੂਰੀ",
    selectOneHint: "ਇੱਕ ਵਿਕਲਪ ਚੁਣੋ",
    selectMultipleHint: "ਲਾਗੂ ਹੋਣ ਵਾਲੇ ਸਾਰੇ ਚੁਣੋ",
    shortTextPlaceholder: "ਆਪਣਾ ਜਵਾਬ ਇੱਥੇ ਲਿਖੋ...",
    longTextPlaceholder: "ਆਪਣੇ ਵਿਚਾਰ ਇੱਥੇ ਸਾਂਝੇ ਕਰੋ...",
    missingMandatoryError: "ਅੱਗੇ ਵਧਣ ਤੋਂ ਪਹਿਲਾਂ ਕਿਰਪਾ ਕਰਕੇ ਇਸ ਜ਼ਰੂਰੀ ਸਵਾਲ ਦਾ ਜਵਾਬ ਦਿਓ।",
    underageBlockedError:
      "18 ਸਾਲ ਤੋਂ ਘੱਟ ਉਮਰ ਦੇ ਭਾਗੀਦਾਰਾਂ ਕੋਲ ਇਹ ਸਰਵੇਖਣ ਜਮ੍ਹਾਂ ਕਰਨ ਲਈ ਮਾਪਿਆਂ ਜਾਂ ਕਾਨੂੰਨੀ ਸਰਪ੍ਰਸਤ ਦੀ ਇਜਾਜ਼ਤ ਹੋਣੀ ਲਾਜ਼ਮੀ ਹੈ।",
    submissionFailedError:
      "ਅਸੀਂ ਹੁਣੇ ਤੁਹਾਡਾ ਜਵਾਬ ਦਰਜ ਨਹੀਂ ਕਰ ਸਕੇ। ਕਿਰਪਾ ਕਰਕੇ ਆਪਣਾ ਕਨੈਕਸ਼ਨ ਜਾਂਚੋ ਅਤੇ ਦੁਬਾਰਾ ਕੋਸ਼ਿਸ਼ ਕਰੋ।",
    thankYouTitle: "ਧੰਨਵਾਦ!",
    thankYouRecorded: "ਤੁਹਾਡਾ ਜਵਾਬ ਦਰਜ ਕਰ ਲਿਆ ਗਿਆ ਹੈ।",
    thankYouDesc:
      "ਤੁਹਾਡਾ ਯੋਗਦਾਨ ਪੂਰੇ ਭਾਰਤ ਵਿੱਚ ਆਈਵੀਅਰ ਪਸੰਦਾਂ ਨੂੰ ਬਿਹਤਰ ਢੰਗ ਨਾਲ ਸਮਝਣ ਵਿੱਚ ਮਦਦ ਕਰਦਾ ਹੈ।",
    thankYouAppreciation: "ਤੁਹਾਡੇ ਸਮੇਂ ਅਤੇ ਭਾਗੀਦਾਰੀ ਲਈ ਅਸੀਂ ਧੰਨਵਾਦੀ ਹਾਂ।",
    submitAnotherButton: "ਹੋਰ ਜਵਾਬ ਦਰਜ ਕਰੋ",
    sections: {
      s1: "ਭਾਗ 1: ਤੁਹਾਡੇ ਬਾਰੇ",
      s2: "ਭਾਗ 2: ਆਈਵੀਅਰ ਵਰਤੋਂ ਅਤੇ ਖਰੀਦਦਾਰੀ ਦੀਆਂ ਆਦਤਾਂ",
      s3: "ਭਾਗ 3: ਬ੍ਰਾਂਡ ਪਸੰਦਾਂ",
      s4: "ਭਾਗ 4: ਖਰਚਣ ਦੀਆਂ ਪਸੰਦਾਂ",
      s5: "ਭਾਗ 5: ਲੈਂਸ ਪਸੰਦਾਂ",
      s6: "ਭਾਗ 6: ਫਰੇਮ ਅਤੇ ਸ਼ੈਲੀ ਪਸੰਦਾਂ",
      s7: "ਭਾਗ 7: ਆਪਟੀਕਲ ਸਟੋਰ ਦਾ ਅਨੁਭવ",
    },
  },
  or: {
    surveyTitle: "ଇଣ୍ଡିଆ ଆଇୱେୟାର କନଜ୍ୟୁମର ସର୍ଭେ ୨୦୨୬",
    tagline: "ଆପଣଙ୍କ ଦୃଷ୍ଟି। ଆପଣଙ୍କ ଶୈଳୀ। ଆପଣଙ୍କ ପସନ୍ଦ।",
    subtitle: "ଦେଶବ୍ୟାପୀ, ବେନାମୀ ଉପଭୋକ୍ତା ଗବେଷଣା ଅଧ୍ୟୟନ",
    welcomeTitle: "ସ୍ୱାଗତମ!",
    welcomeLead: "ଭାରତରେ ଆଇୱେୟାରର ଭବିଷ୍ୟତ ଗଠନ କରିବାରେ ସାହାଯ୍ୟ କରନ୍ତୁ।",
    welcomeDesc:
      "ଏହି ସର୍ଭେର ଉଦ୍ଦେଶ୍ୟ ହେଉଛି ସମଗ୍ର ଭାରତରେ ଆଇୱେୟାର ବ୍ୟବହାର, କିଣିବା ଅଭ୍ୟାସ, ବ୍ରାଣ୍ଡ ସଚେତନତା, ଫ୍ରେମ୍ ଓ ଲେନ୍ସ ପସନ୍ଦ, ଖର୍ଚ୍ଚ କରିବାର ଶୈଳୀ ଏବଂ ଅପ୍ଟିକାଲ୍ ଷ୍ଟୋରର ଅନୁଭୂତି ବୁଝିବା।",
    noRightWrong:
      "କୌଣସି ସଠିକ୍ କିମ୍ବା ଭୁଲ୍ ଉତ୍ତର ନାହିଁ। ଆମେ ଆପଣଙ୍କ ପ୍ରକୃତ ମତାମତ ଏବଂ ପସନ୍ଦ ଜାଣିବାକୁ ଆଗ୍ରହୀ।",
    estimatedTimeLabel: "ଆନୁମାନିକ ସମୟ",
    estimatedTimeValue: "୫–୭ ମିନିଟ୍",
    privacyHeading: "ଆପଣଙ୍କ ଗୋପନୀୟତା",
    privacyPoints: [
      "ଏହି ସର୍ଭେଟି ବେନାମୀ ଅଟେ।",
      "ଦୟାକରି ଆପଣଙ୍କ ନାମ, ଫୋନ୍ ନମ୍ବର କିମ୍ବା ଇମେଲ୍ ଠିକଣା ଲେଖନ୍ତୁ ନାହିଁ।",
      "ବ୍ୟକ୍ତିଗତ ଭାବେ ଚିହ୍ନଟ ହୋଇପାରୁଥିବା କୌଣସି ସୂଚନା ଆବଶ୍ୟକ ନାହିଁ।",
      "ଉପଭୋକ୍ତା ଗବେଷଣା ଉଦ୍ଦେଶ୍ୟରେ ପ୍ରତିକ୍ରିୟାଗୁଡ଼ିକୁ ସାମୂହିକ ଭାବେ ବିଶ୍ଳେଷଣ କରାଯିବ।",
      "ଅଂଶଗ୍ରହଣ ସ୍ୱେଚ୍ଛାକୃତ ଅଟେ।",
    ],
    startButton: "ସର୍ଭେ ଆରମ୍ଭ କରନ୍ତୁ",
    changeLanguage: "ଭାଷା",
    questionCounter: "ପ୍ରଶ୍ନ {current} / {total}",
    backButton: "ପଛକୁ",
    continueButton: "ଆଗକୁ ବଢ଼ନ୍ତୁ",
    submitButton: "ସର୍ଭେ ଦାଖଲ କରନ୍ତୁ",
    submittingText: "ଆପଣଙ୍କ ପ୍ରତିକ୍ରିୟା ରେକର୍ଡ କରାଯାଉଛି...",
    optionalBadge: "ଇଚ୍ଛାଧୀନ",
    mandatoryBadge: "ବାଧ୍ୟତାମୂଳକ",
    selectOneHint: "ଗୋଟିଏ ବିକଳ୍ପ ବାଛନ୍ତୁ",
    selectMultipleHint: "ପ୍ରଯୁଜ୍ୟ ସମସ୍ତ ବିକଳ୍ପ ବାଛନ୍ତୁ",
    shortTextPlaceholder: "ଆପଣଙ୍କ ଉତ୍ତର ଏଠାରେ ଲେଖନ୍ତୁ...",
    longTextPlaceholder: "ଆପଣଙ୍କ ମତାମତ ଏଠାରେ ସେୟାର କରନ୍ତୁ...",
    missingMandatoryError: "ଆଗକୁ ବଢ଼ିବା ପୂର୍ବରୁ ଦୟାକରି ଏହି ବାଧ୍ୟତାମୂଳକ ପ୍ରଶ୍ନର ଉତ୍ତର ଦିଅନ୍ତୁ।",
    underageBlockedError:
      "୧୮ ବର୍ଷରୁ କମ୍ ବୟସର ଅଂଶଗ୍ରହଣକାରୀଙ୍କ ପାଖରେ ଏହି ସର୍ଭେ ଦାଖଲ କରିବା ପାଇଁ ପିତାମାତା କିମ୍ବା ଆଇନଗତ ଅଭିଭାବକଙ୍କ ଅନୁମତି ଥିବା ଆବଶ୍ୟକ।",
    submissionFailedError:
      "ଆମେ ବର୍ତ୍ତମାନ ଆପଣଙ୍କ ପ୍ରତିକ୍ରିୟା ରେକର୍ଡ କରିପାରିଲୁ ନାହିଁ। ଦୟାକରି ଆପଣଙ୍କ ସଂଯୋଗ ଯାଞ୍ଚ କରି ପୁନଃ ଚେଷ୍ଟା କରନ୍ତୁ।",
    thankYouTitle: "ଧନ୍ୟବାଦ!",
    thankYouRecorded: "ଆପଣଙ୍କ ପ୍ରତିକ୍ରିୟା ରେକର୍ଡ କରାଯାଇଛି।",
    thankYouDesc:
      "ଆପଣଙ୍କ ଅବଦାନ ସମଗ୍ର ଭାରତରେ ଆଇୱେୟାର ପସନ୍ଦକୁ ଭଲଭାବେ ବୁଝିବାରେ ସାହାଯ୍ୟ କରେ।",
    thankYouAppreciation: "ଆପଣଙ୍କ ସମୟ ଏବଂ ଅଂଶଗ୍ରହଣ ପାଇଁ ଆମେ କୃତଜ୍ଞ।",
    submitAnotherButton: "ଅନ୍ୟ ଏକ ପ୍ରତିକ୍ରିୟା ଦାଖଲ କରନ୍ତୁ",
    sections: {
      s1: "ବିଭାଗ ୧: ଆପଣଙ୍କ ବିଷୟରେ",
      s2: "ବିଭାଗ ୨: ଆଇୱେୟାର ବ୍ୟବହାର ଏବଂ କିଣିବା ଅଭ୍ୟାସ",
      s3: "ବିଭାଗ ୩: ବ୍ରାଣ୍ଡ ପସନ୍ଦ",
      s4: "ବିଭାଗ ୪: ଖର୍ଚ୍ଚ ପସନ୍ଦ",
      s5: "ବିଭାଗ ୫: ଲେନ୍ସ ପସନ୍ଦ",
      s6: "ବିଭାଗ ୬: ଫ୍ରେମ୍ ଏବଂ ଶୈଳୀ ପସନ୍ଦ",
      s7: "ବିଭାଗ ୭: ଅପ୍ଟିକାଲ୍ ଷ୍ଟୋର ଅନୁଭୂତି",
    },
  },
  as: {
    surveyTitle: "ইণ্ডিয়া আইৱেয়াৰ কনজিউমাৰ চাৰ্ভে ২০২৬",
    tagline: "আপোনাৰ দৃষ্টি। আপোনাৰ শৈলী। আপোনাৰ পছন্দ।",
    subtitle: "দেশজোৰা, বেনামী গ্ৰাহক গৱেষণা অধ্যয়ন",
    welcomeTitle: "স্বাগতম!",
    welcomeLead: "ভাৰতত আইৱেয়াৰৰ ভৱিষ্যত গঢ় দিয়াত সহায় কৰক।",
    welcomeDesc:
      "এই সমীক্ষাৰ উদ্দেশ্য হৈছে সমগ্ৰ ভাৰতত আইৱেয়াৰৰ ব্যৱহাৰ, ক্ৰয়ৰ অভ্যাস, ব্ৰেণ্ড সজাগতা, ফ্ৰেম আৰু লেন্সৰ পছন্দ, খৰচ কৰাৰ ধৰণ আৰু অপ্টিকেল ষ্ট'ৰৰ অভিজ্ঞতা বুজা।",
    noRightWrong:
      "কোনো শুদ্ধ বা ভুল উত্তৰ নাই। আমি আপোনাৰ প্ৰকৃত মতামত আৰু পছন্দত আগ্ৰহী।",
    estimatedTimeLabel: "আনুমানিক সময়",
    estimatedTimeValue: "৫–৭ মিনিট",
    privacyHeading: "আপোনাৰ গোপনীয়তা",
    privacyPoints: [
      "এই সমীক্ষাটো বেনামী।",
      "অনুগ্ৰহ কৰি আপোনাৰ নাম, ফোন নম্বৰ বা ইমেইল ঠিকনা নিলিখিব।",
      "ব্যক্তিগতভাৱে চিনাক্ত কৰিব পৰা কোনো তথ্যৰ প্ৰয়োজন নাই।",
      "গ্ৰাহক গৱেষণাৰ উদ্দেশ্যে সঁহাৰিসমূহ সামূহিকভাৱে বিশ্লেষণ কৰা হ'ব।",
      "অংশগ্ৰহণ স্বেচ্ছামূলক।",
    ],
    startButton: "সমীক্ষা আৰম্ভ কৰক",
    changeLanguage: "ভাষা",
    questionCounter: "প্ৰশ্ন {current} / {total}",
    backButton: "পিছলৈ",
    continueButton: "আগবাঢ়ক",
    submitButton: "সমীক্ষা জমা দিয়ক",
    submittingText: "আপোনাৰ সঁহাৰি লিপিবদ্ধ কৰা হৈছে...",
    optionalBadge: "ঐচ্ছিক",
    mandatoryBadge: "বাধ্যতামূলক",
    selectOneHint: "এটা বিকল্প বাছনি কৰক",
    selectMultipleHint: "প্ৰযোজ্য সকলো বাছনি কৰক",
    shortTextPlaceholder: "আপোনাৰ উত্তৰ ইয়াত লিখক...",
    longTextPlaceholder: "আপোনাৰ মতামত ইয়াত শ্বেয়াৰ কৰক...",
    missingMandatoryError: "আগবাঢ়াৰ পূৰ্বে অনুগ্ৰহ কৰি এই বাধ্যতামূলক প্ৰশ্নটোৰ উত্তৰ দিয়ক।",
    underageBlockedError:
      "১৮ বছৰৰ তলৰ অংশগ্ৰহণকাৰীসকলে এই সমীক্ষা জমা দিবলৈ পিতৃ-মাতৃ বা আইনগত অভিভাৱকৰ অনুমতি থাকিব লাগিব।",
    submissionFailedError:
      "আমি এতিয়া আপোনাৰ সঁহাৰি লিপিবদ্ধ কৰিব নোৱাৰিলোঁ। অনুগ্ৰহ কৰি আপোনাৰ সংযোগ পৰীক্ষা কৰি পুনৰ চেষ্টা কৰক।",
    thankYouTitle: "ধন্যবাদ!",
    thankYouRecorded: "আপোনাৰ সঁহাৰি লিপিবদ্ধ কৰা হৈছে।",
    thankYouDesc:
      "আপোনাৰ অৱদানে সমগ্ৰ ভাৰতত আইৱেয়াৰৰ পছন্দসমূহ অধিক ভালদৰে বুজাত সহায় কৰে।",
    thankYouAppreciation: "আপোনাৰ সময় আৰু অংশগ্ৰহণৰ বাবে আমি কৃতজ্ঞ।",
    submitAnotherButton: "আন এটা সঁহাৰি জমা দিয়ক",
    sections: {
      s1: "খণ্ড ১: আপোনাৰ বিষয়ে",
      s2: "খণ্ড ২: আইৱেয়াৰ ব্যৱহাৰ আৰু ক্ৰয়ৰ অভ্যাস",
      s3: "খণ্ড ৩: ব্ৰেণ্ড পছন্দ",
      s4: "খণ্ড ৪: খৰচৰ পছন্দ",
      s5: "খণ্ড ৫: লেন্স পছন্দ",
      s6: "খণ্ড ৬: ফ্ৰেম আৰু শৈলী পছন্দ",
      s7: "খণ্ড ৭: অপ্টিকেল ষ্ট'ৰৰ অভিজ্ঞতা",
    },
  },
  ur: {
    surveyTitle: "انڈیا آئی ویئر کنزیومر سروے 2026",
    tagline: "آپ کی بصارت۔ آپ کا انداز۔ آپ کی ترجیحات۔",
    subtitle: "ملک گیر، گمنام صارف تحقیقاتی مطالعہ",
    welcomeTitle: "خوش آمدید!",
    welcomeLead: "بھارت میں آئی ویئر کے مستقبل کو تشکیل دینے میں مدد کریں۔",
    welcomeDesc:
      "اس سروے کا مقصد پورے بھارت میں آئی ویئر کے استعمال، خریداری کی عادات، برانڈ سے آگاہی، فریم اور لینس کی ترجیحات، اخراجات کے انداز اور آپٹیکل اسٹور کے تجربات کو سمجھنا ہے۔",
    noRightWrong:
      "کوئی صحیح یا غلط جواب نہیں ہے۔ ہمیں آپ کی حقیقی آراء اور ترجیحات میں دلچسپی ہے۔",
    estimatedTimeLabel: "متوقع وقت",
    estimatedTimeValue: "5–7 منٹ",
    privacyHeading: "آپ کی رازداری",
    privacyPoints: [
      "یہ سروے گمنام ہے۔",
      "براہ کرم اپنا نام، فون نمبر یا ای میل ایڈریس درج نہ کریں۔",
      "کسی ذاتی طور پر قابل شناخت معلومات کی ضرورت نہیں ہے۔",
      "جوابات کا تجزیہ صارف تحقیق کے مقاصد کے لیے مجموعی طور پر کیا جائے گا۔",
      "شرکت رضاکارانہ ہے۔",
    ],
    startButton: "سروے شروع کریں",
    changeLanguage: "زبان",
    questionCounter: "سوال {current} / {total}",
    backButton: "پیچھے",
    continueButton: "جاری رکھیں",
    submitButton: "سروے جمع کروائیں",
    submittingText: "آپ کا جواب ریکارڈ کیا جا رہا ہے...",
    optionalBadge: "اختیاری",
    mandatoryBadge: "لازمی",
    selectOneHint: "ایک آپشن منتخب کریں",
    selectMultipleHint: "لاگو ہونے والے تمام منتخب کریں",
    shortTextPlaceholder: "اپنا جواب یہاں لکھیں...",
    longTextPlaceholder: "اپنے خیالات یہاں شیئر کریں...",
    missingMandatoryError: "آگے بڑھنے سے پہلے براہ کرم اس لازمی سوال کا جواب دیں۔",
    underageBlockedError:
      "18 سال سے کم عمر شرکاء کے پاس یہ سروے جمع کروانے کے لیے والدین یا قانونی سرپرست کی اجازت ہونی ضروری ہے۔",
    submissionFailedError:
      "ہم ابھی آپ کا جواب ریکارڈ نہیں کر سکے۔ براہ کرم اپنا کنکشن چیک کریں اور دوبارہ کوشش کریں۔",
    thankYouTitle: "شکریہ!",
    thankYouRecorded: "آپ کا جواب ریکارڈ کر لیا گیا ہے۔",
    thankYouDesc:
      "آپ کی شرکت پورے بھارت میں آئی ویئر کی ترجیحات کو بہتر طور پر سمجھنے میں مدد دیتی ہے۔",
    thankYouAppreciation: "آپ کے وقت اور شرکت کے لیے ہم مشکور ہیں۔",
    submitAnotherButton: "ایک اور جواب جمع کروائیں",
    sections: {
      s1: "حصہ 1: آپ کے بارے میں",
      s2: "حصہ 2: آئی ویئر کے استعمال اور خریداری کی عادات",
      s3: "حصہ 3: برانڈ کی ترجیحات",
      s4: "حصہ 4: اخراجات کی ترجیحات",
      s5: "حصہ 5: لینس کی ترجیحات",
      s6: "حصہ 6: فریم اور اسٹائل کی ترجیحات",
      s7: "حصہ 7: آپٹیکل اسٹور کا تجربہ",
    },
  },
};

const TRANSLATIONS = Object.fromEntries(
  LANGUAGES.map(({ code }) => {
    const base = BASE_TRANSLATIONS.en;
    const langBase = BASE_TRANSLATIONS[code] || {};
    const patch = REGIONAL_PATCHES[code] || {};
    return [
      code,
      {
        ...base,
        ...langBase,
        ...patch,
        privacyPoints:
          patch.privacyPoints || langBase.privacyPoints || base.privacyPoints,
        sections: {
          ...base.sections,
          ...(langBase.sections || {}),
          ...(patch.sections || {}),
        },
        questions: {
          ...base.questions,
          ...(langBase.questions || {}),
          ...(patch.questions || {}),
        },
        options: {
          ...base.options,
          ...(langBase.options || {}),
          ...(patch.options || {}),
        },
      },
    ];
  })
);

const QUESTIONS = [
  {
    id: "q1",
    sectionKey: "s1",
    type: "single",
    mandatory: true,
    options: [
      "Andhra Pradesh",
      "Arunachal Pradesh",
      "Assam",
      "Bihar",
      "Chhattisgarh",
      "Goa",
      "Gujarat",
      "Haryana",
      "Himachal Pradesh",
      "Jharkhand",
      "Karnataka",
      "Kerala",
      "Madhya Pradesh",
      "Maharashtra",
      "Manipur",
      "Meghalaya",
      "Mizoram",
      "Nagaland",
      "Odisha",
      "Punjab",
      "Rajasthan",
      "Sikkim",
      "Tamil Nadu",
      "Telangana",
      "Tripura",
      "Uttar Pradesh",
      "Uttarakhand",
      "West Bengal",
      "Andaman and Nicobar Islands",
      "Chandigarh",
      "Dadra and Nagar Haveli and Daman and Diu",
      "Delhi",
      "Jammu and Kashmir",
      "Ladakh",
      "Lakshadweep",
      "Puducherry",
      "Other",
    ],
  },
  { id: "q2", sectionKey: "s1", type: "short_text", mandatory: false },
  {
    id: "q3",
    sectionKey: "s1",
    type: "single",
    mandatory: true,
    options: [
      "Below 18",
      "18–24",
      "25–34",
      "35–44",
      "45–54",
      "55–64",
      "65 or above",
    ],
  },
  {
    id: "q4",
    sectionKey: "s1",
    type: "single",
    mandatory: false,
    options: ["Male", "Female", "Prefer not to say", "Other"],
  },
  {
    id: "q5",
    sectionKey: "s1",
    type: "single",
    mandatory: true,
    options: [
      "Student",
      "Salaried employee",
      "Business owner",
      "Self-employed",
      "Homemaker",
      "Professional",
      "Retired",
      "Other",
    ],
  },
  {
    id: "q6",
    sectionKey: "s1",
    type: "single",
    mandatory: true,
    options: [
      "I am 18 or older",
      "I am under 18 and have parent/guardian permission",
      "I am under 18 and do not have permission",
    ],
  },
  {
    id: "q7",
    sectionKey: "s2",
    type: "multiple",
    mandatory: true,
    exclusiveOption: "I do not currently use eyewear",
    options: [
      "Prescription spectacles",
      "Reading glasses",
      "Computer glasses",
      "Sunglasses",
      "Contact lenses",
      "I do not currently use eyewear",
    ],
  },
  {
    id: "q8",
    sectionKey: "s2",
    type: "single",
    mandatory: true,
    options: [
      "Every 6 months",
      "Once a year",
      "Every 1–2 years",
      "Every 3–5 years",
      "Only when necessary",
      "I have never purchased eyewear",
    ],
  },
  {
    id: "q9",
    sectionKey: "s2",
    type: "single",
    mandatory: true,
    options: ["0", "1", "2", "3", "4–5", "More than 5"],
  },
  {
    id: "q10",
    sectionKey: "s2",
    type: "single",
    mandatory: true,
    options: [
      "Independent local optical store",
      "Branded optical showroom",
      "Shopping mall optical store",
      "Online eyewear website or app",
      "Hospital or eye clinic",
      "Other",
      "I have never purchased eyewear",
    ],
  },
  {
    id: "q11",
    sectionKey: "s2",
    type: "single",
    mandatory: true,
    options: [
      "Change in prescription",
      "Fashion or style",
      "Replacement of damaged glasses",
      "Need for an additional pair",
      "Work or computer use",
      "Sunglasses",
      "Special occasion or gifting",
      "Other",
    ],
  },
  {
    id: "q12",
    sectionKey: "s2",
    type: "single",
    mandatory: true,
    options: [
      "Within the last 3 months",
      "3–6 months ago",
      "6–12 months ago",
      "1–2 years ago",
      "More than 2 years ago",
      "I have never purchased eyewear",
    ],
  },
  {
    id: "q13",
    sectionKey: "s2",
    type: "single",
    mandatory: true,
    options: [
      "Below ₹500",
      "₹500–999",
      "₹1,000–1,999",
      "₹2,000–2,999",
      "₹3,000–4,999",
      "₹5,000–7,499",
      "₹7,500–9,999",
      "₹10,000–14,999",
      "₹15,000 or above",
      "I do not remember",
      "I have never purchased eyewear",
    ],
  },
  {
    id: "q14",
    sectionKey: "s3",
    type: "multiple",
    mandatory: true,
    exclusiveOption: "I do not recognise any of these",
    options: [...BRAND_OPTIONS, "Other", "I do not recognise any of these"],
  },
  {
    id: "q15",
    sectionKey: "s3",
    type: "single",
    mandatory: true,
    options: [...BRAND_OPTIONS, "Other", "No brand preference"],
  },
  {
    id: "q16",
    sectionKey: "s3",
    type: "single",
    mandatory: true,
    options: [
      "Brand reputation",
      "Design and appearance",
      "Quality and durability",
      "Comfort and fit",
      "Price",
      "Latest trends",
      "Celebrity or influencer association",
      "Warranty and after-sales service",
    ],
  },
  {
    id: "q17",
    sectionKey: "s3",
    type: "single",
    mandatory: true,
    options: [
      "Definitely yes",
      "Probably yes",
      "Depends on design and quality",
      "Probably not",
      "Definitely not",
    ],
  },
  {
    id: "q18",
    sectionKey: "s3",
    type: "long_text",
    mandatory: false,
    hintKey: "q18Hint",
  },
  {
    id: "q19",
    sectionKey: "s4",
    type: "single",
    mandatory: true,
    options: [
      "Below ₹500",
      "₹500–999",
      "₹1,000–1,499",
      "₹1,500–1,999",
      "₹2,000–2,999",
      "₹3,000–4,999",
      "₹5,000–7,499",
      "₹7,500–9,999",
      "₹10,000 or above",
      "I do not know",
    ],
  },
  {
    id: "q20",
    sectionKey: "s4",
    type: "single",
    mandatory: true,
    options: [
      "Below ₹1,000",
      "₹1,000–1,999",
      "₹2,000–2,999",
      "₹3,000–4,999",
      "₹5,000–7,499",
      "₹7,500–9,999",
      "₹10,000–14,999",
      "₹15,000 or above",
      "I do not know",
    ],
  },
  {
    id: "q21",
    sectionKey: "s4",
    type: "single",
    mandatory: true,
    options: [
      "Below ₹500",
      "₹500–999",
      "₹1,000–1,999",
      "₹2,000–2,999",
      "₹3,000–4,999",
      "₹5,000–9,999",
      "₹10,000 or above",
      "I do not buy sunglasses",
    ],
  },
  {
    id: "q22",
    sectionKey: "s4",
    type: "single",
    mandatory: true,
    options: [
      "UPI",
      "Cash",
      "Debit or credit card",
      "EMI",
      "Depends on the purchase amount",
    ],
  },
  {
    id: "q23",
    sectionKey: "s5",
    type: "multiple",
    mandatory: true,
    options: [
      "Single-vision lenses",
      "Bifocal lenses",
      "Progressive lenses",
      "Blue-light filter lenses",
      "Photochromic / transition lenses",
      "Anti-glare lenses",
      "High-index thin lenses",
      "Not sure",
    ],
  },
  {
    id: "q24",
    sectionKey: "s5",
    type: "single",
    mandatory: true,
    options: [
      "Clarity of vision",
      "Thin and lightweight lenses",
      "Scratch resistance",
      "Anti-reflective coating",
      "UV protection",
      "Blue-light filtering",
      "Brand reputation",
      "Price",
    ],
  },
  {
    id: "q25",
    sectionKey: "s5",
    type: "multiple",
    mandatory: true,
    exclusiveOption: "I do not know any lens brands",
    options: [
      "Essilor",
      "ZEISS",
      "HOYA",
      "Nikon",
      "Rodenstock",
      "Kodak Lens",
      "Other",
      "I do not know any lens brands",
    ],
  },
  {
    id: "q26",
    sectionKey: "s6",
    type: "multiple",
    mandatory: true,
    options: [
      "Metal",
      "Acetate",
      "TR90",
      "Titanium",
      "Plastic",
      "No preference",
      "Not sure",
    ],
  },
  {
    id: "q27",
    sectionKey: "s6",
    type: "multiple",
    mandatory: true,
    options: [
      "Rectangle",
      "Square",
      "Round",
      "Aviator",
      "Wayfarer",
      "Cat-eye",
      "Oversized",
      "Rimless",
      "Half-rim",
      "Minimal or unconventional designs",
    ],
  },
  {
    id: "q28",
    sectionKey: "s7",
    type: "multiple",
    mandatory: true,
    options: [
      "Better pricing",
      "More brand choices",
      "Genuine branded products",
      "Professional eye testing",
      "Expert recommendations",
      "Good customer service",
      "Warranty and after-sales support",
      "Convenient location",
      "Faster delivery",
    ],
  },
  {
    id: "q29",
    sectionKey: "s7",
    type: "multiple",
    mandatory: true,
    options: [
      "Digital frame selection",
      "Virtual try-on",
      "Home delivery",
      "Home eye testing",
      "Lens comparison and demonstration",
      "Free frame adjustments and repairs",
      "Online appointment booking",
      "Membership and loyalty benefits",
      "More international brands",
    ],
  },
  {
    id: "q30",
    sectionKey: "s7",
    type: "long_text",
    mandatory: false,
  },
  {
    id: "q31",
    sectionKey: "s7",
    type: "long_text",
    mandatory: false,
  },
  {
    id: "q32",
    sectionKey: "s7",
    type: "single",
    mandatory: true,
    options: [
      "Qualified optometrist or ophthalmologist (eye doctor)",
      "Optical store staff or salesperson",
      "General physician or family doctor",
      "I check myself or do not get eye check-ups",
      "Other",
    ],
  },
  {
    id: "q33",
    sectionKey: "s2",
    type: "single",
    mandatory: true,
    options: [
      "Daily (every day)",
      "A few times a week",
      "Occasionally / for special occasions",
      "I used to wear them, not anymore",
      "Never used contact lenses",
    ],
  },
];

function isAnswered(question, value) {
  if (!question) return false;
  if (question.type === "multiple") {
    return Array.isArray(value) && value.length > 0;
  }
  if (question.type === "short_text" || question.type === "long_text") {
    return typeof value === "string" && value.trim().length > 0;
  }
  return typeof value === "string" && value.length > 0;
}

export default function App() {
  const [lang, setLang] = useState("en");
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [screen, setScreen] = useState("intro");
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [errorMsg, setErrorMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const currentLangMeta = useMemo(
    () => LANGUAGES.find((l) => l.code === lang) || LANGUAGES[0],
    [lang]
  );
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;
  const activeQuestion = QUESTIONS[currentIndex];
  const totalQuestions = QUESTIONS.length;
  const progressPercent = Math.round(((currentIndex + 1) / totalQuestions) * 100);

  useEffect(() => {
    document.documentElement.dir = currentLangMeta.dir;
    document.documentElement.lang = currentLangMeta.code;
  }, [currentLangMeta]);

  const handleSelectSingle = (qId, englishOption) => {
    setAnswers((prev) => ({ ...prev, [qId]: englishOption }));
    setErrorMsg("");
  };

  const handleToggleMultiple = (question, englishOption) => {
    setAnswers((prev) => {
      const currentList = Array.isArray(prev[question.id]) ? prev[question.id] : [];
      if (
        question.exclusiveOption &&
        englishOption === question.exclusiveOption
      ) {
        const alreadySelected = currentList.includes(englishOption);
        return {
          ...prev,
          [question.id]: alreadySelected ? [] : [englishOption],
        };
      }

      const withoutExclusive = question.exclusiveOption
        ? currentList.filter((item) => item !== question.exclusiveOption)
        : currentList;

      const exists = withoutExclusive.includes(englishOption);
      const nextList = exists
        ? withoutExclusive.filter((item) => item !== englishOption)
        : [...withoutExclusive, englishOption];

      return { ...prev, [question.id]: nextList };
    });
    setErrorMsg("");
  };

  const handleTextChange = (qId, val) => {
    setAnswers((prev) => ({ ...prev, [qId]: val }));
    setErrorMsg("");
  };

  const isUnderageWithoutPermission =
    answers.q6 === "I am under 18 and do not have permission";

  const validateCurrentQuestion = () => {
    if (!activeQuestion) return true;
    const val = answers[activeQuestion.id];

    if (activeQuestion.mandatory && !isAnswered(activeQuestion, val)) {
      setErrorMsg(t.missingMandatoryError);
      return false;
    }

    if (
      activeQuestion.id === "q6" &&
      val === "I am under 18 and do not have permission"
    ) {
      setErrorMsg(t.underageBlockedError);
      return false;
    }

    setErrorMsg("");
    return true;
  };

  const handleContinue = () => {
    if (!validateCurrentQuestion()) return;
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((idx) => idx + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      handleSubmitSurvey();
    }
  };

  const handleBack = () => {
    setErrorMsg("");
    if (currentIndex > 0) {
      setCurrentIndex((idx) => idx - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setScreen("intro");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleSubmitSurvey = async () => {
    for (let i = 0; i < QUESTIONS.length; i += 1) {
      const q = QUESTIONS[i];
      if (q.mandatory && !isAnswered(q, answers[q.id])) {
        setCurrentIndex(i);
        setErrorMsg(t.missingMandatoryError);
        return;
      }
    }

    if (answers.q6 === "I am under 18 and do not have permission") {
      const q6Idx = QUESTIONS.findIndex((q) => q.id === "q6");
      setCurrentIndex(q6Idx);
      setErrorMsg(t.underageBlockedError);
      return;
    }

    const normalizedAnswers = {};
    QUESTIONS.forEach((q) => {
      const raw = answers[q.id];
      if (q.type === "multiple") {
        normalizedAnswers[q.id] = Array.isArray(raw) ? raw : [];
      } else if (typeof raw === "string") {
        normalizedAnswers[q.id] = raw.trim();
      } else {
        normalizedAnswers[q.id] = "";
      }
    });

    const record = {
      submittedAt: new Date().toISOString(),
      language: lang,
      answers: normalizedAnswers,
    };

    setSubmitting(true);
    setErrorMsg("");

    try {
      await fetch(GOOGLE_SHEETS_WEBHOOK_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(record),
      });
      setSubmitting(false);
      setScreen("thank_you");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (err) {
      setSubmitting(false);
      setErrorMsg(t.submissionFailedError);
    }
  };

  const handleResetSurvey = () => {
    setAnswers({});
    setCurrentIndex(0);
    setErrorMsg("");
    setScreen("intro");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const formatOptionLabel = (opt) => t.options[opt] || opt;

  return (
    <div
      dir={currentLangMeta.dir}
      className="min-h-screen bg-[#FAF8F3] text-[#143628] flex flex-col selection:bg-[#C5A059]/25 selection:text-[#143628]"
    >
      <header className="sticky top-0 z-30 bg-[#143628] text-[#FAF8F3] border-b border-[#C5A059]/35 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setErrorMsg("");
              setScreen("intro");
            }}
            className="flex items-center gap-2.5 text-left group focus:outline-none"
          >
            <span className="w-9 h-9 rounded-full bg-[#1E4A37] border border-[#C5A059]/60 flex items-center justify-center text-[#E5C687] shrink-0">
              <Glasses className="w-4 h-4" />
            </span>
            <span className="font-semibold tracking-tight text-sm sm:text-base text-[#FAF8F3] group-hover:text-[#E5C687] transition-colors">
              {t.surveyTitle}
            </span>
          </button>

          <div className="relative">
            <button
              type="button"
              onClick={() => setLangMenuOpen((open) => !open)}
              aria-expanded={langMenuOpen}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1E4A37] hover:bg-[#265A44] border border-[#C5A059]/55 text-xs sm:text-sm font-medium text-[#FAF8F3] transition-colors"
            >
              <Globe className="w-4 h-4 text-[#E5C687]" />
              <span>{currentLangMeta.nativeName}</span>
            </button>

            {langMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setLangMenuOpen(false)}
                />
                <div className="absolute right-0 mt-2 w-64 max-h-80 overflow-y-auto rounded-2xl bg-[#FAF8F3] text-[#143628] border border-[#C5A059]/60 shadow-xl z-50 py-1.5">
                  <div className="px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#5C6E65] border-b border-[#143628]/10">
                    {t.changeLanguage} (13)
                  </div>
                  {LANGUAGES.map((item, idx) => {
                    const active = item.code === lang;
                    return (
                      <button
                        key={item.code}
                        type="button"
                        onClick={() => {
                          setLang(item.code);
                          setErrorMsg("");
                          setLangMenuOpen(false);
                        }}
                        className={`w-full px-3.5 py-2 text-left flex items-center justify-between text-sm transition-colors ${
                          active
                            ? "bg-[#143628] text-[#FAF8F3] font-semibold"
                            : "hover:bg-[#143628]/8 text-[#143628]"
                        }`}
                      >
                        <span>
                          <span className="opacity-60 mr-2 text-xs">
                            {idx + 1}.
                          </span>
                          <span>{item.nativeName}</span>
                          {item.nativeName !== item.label && (
                            <span className="ml-1.5 text-xs opacity-70">
                              ({item.label})
                            </span>
                          )}
                        </span>
                        {active && <Check className="w-4 h-4 text-[#E5C687]" />}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10">
        {screen === "intro" && (
          <div className="space-y-6 sm:space-y-8">
            <section className="rounded-3xl overflow-hidden bg-[#143628] text-[#FAF8F3] border border-[#C5A059]/45 shadow-md">
              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-7 p-6 sm:p-9 flex flex-col justify-between space-y-6">
                  <div className="space-y-3">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#1E4A37] border border-[#C5A059]/50 text-[#E5C687] text-xs font-medium tracking-wide">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{t.subtitle}</span>
                    </div>
                    <h1 className="text-2xl sm:text-4xl font-bold tracking-tight leading-tight text-[#FAF8F3]">
                      {t.surveyTitle}
                    </h1>
                    <p className="text-base sm:text-lg font-medium text-[#E5C687]">
                      {t.tagline}
                    </p>
                  </div>

                  <div className="space-y-3 text-sm sm:text-base text-[#FAF8F3]/90 leading-relaxed">
                    <p className="font-semibold text-[#FAF8F3] text-lg">
                      {t.welcomeTitle} {t.welcomeLead}
                    </p>
                    <p>{t.welcomeDesc}</p>
                    <p className="text-[#FAF8F3]/80">{t.noRightWrong}</p>
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#C5A059]/25">
                    <div className="text-xs sm:text-sm text-[#E5C687]">
                      <span className="opacity-80">{t.estimatedTimeLabel}: </span>
                      <span className="font-semibold">
                        {t.estimatedTimeValue}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setErrorMsg("");
                        setScreen("survey");
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#C5A059] hover:bg-[#D4B26A] text-[#143628] font-bold text-sm sm:text-base shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-[#E5C687]"
                    >
                      <span>{t.startButton}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                <div className="md:col-span-5 relative min-h-[220px] sm:min-h-[280px] bg-[#0D241A]">
                  <img
                    src={HERO_IMAGE_URL}
                    alt="Editorial optical eyewear frames"
                    className="w-full h-full object-cover object-center opacity-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#143628]/70 via-transparent to-transparent md:bg-gradient-to-r md:from-[#143628]/40 md:to-transparent" />
                </div>
              </div>
            </section>

            <section className="rounded-2xl bg-white border border-[#143628]/15 p-5 sm:p-7 shadow-sm space-y-4">
              <div className="flex items-center gap-2.5 text-[#143628]">
                <span className="w-8 h-8 rounded-lg bg-[#143628] text-[#E5C687] flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <h2 className="text-lg font-bold">{t.privacyHeading}</h2>
              </div>
              <ul className="space-y-2.5 text-sm sm:text-base text-[#243B30]">
                {t.privacyPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[#C5A059] shrink-0" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>
            </section>

            <section className="rounded-2xl bg-white border border-[#143628]/15 p-5 sm:p-7 shadow-sm space-y-3.5">
              <div className="flex items-center justify-between flex-wrap gap-2">
                <span className="text-xs font-bold uppercase tracking-wider text-[#8A6A28]">
                  {t.changeLanguage}
                </span>
                <span className="text-xs text-[#5C6E65]">
                  13 Indian Languages
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {LANGUAGES.map((item) => {
                  const selected = item.code === lang;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => setLang(item.code)}
                      className={`px-3 py-1.5 rounded-full text-xs sm:text-sm font-medium border transition-colors ${
                        selected
                          ? "bg-[#143628] text-[#FAF8F3] border-[#143628]"
                          : "bg-[#FAF8F3] text-[#143628] border-[#143628]/20 hover:border-[#C5A059]"
                      }`}
                    >
                      {item.nativeName}
                    </button>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {screen === "survey" && activeQuestion && (
          <div className="space-y-6">
            <div className="rounded-2xl bg-white border border-[#143628]/15 p-4 sm:p-5 shadow-sm space-y-3">
              <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
                <span className="font-semibold text-[#143628]">
                  {t.sections[activeQuestion.sectionKey]}
                </span>
                <span className="font-bold text-[#8A6A28] shrink-0">
                  {t.questionCounter
                    .replace("{current}", String(currentIndex + 1))
                    .replace("{total}", String(totalQuestions))}
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-[#143628]/10 overflow-hidden">
                <div
                  className="h-full bg-[#143628] transition-all duration-300 rounded-full relative"
                  style={{ width: `${progressPercent}%` }}
                >
                  <span className="absolute right-0 top-0 bottom-0 w-2 bg-[#C5A059]" />
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-[#143628]/15 p-6 sm:p-8 shadow-sm space-y-6">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#8A6A28]">
                    {activeQuestion.type === "multiple"
                      ? t.selectMultipleHint
                      : activeQuestion.type === "single"
                      ? t.selectOneHint
                      : t.sections[activeQuestion.sectionKey]}
                  </span>
                  <span
                    className={`text-xs font-semibold px-2.5 py-0.5 rounded-full ${
                      activeQuestion.mandatory
                        ? "bg-[#143628] text-[#E5C687]"
                        : "bg-[#FAF8F3] text-[#5C6E65] border border-[#143628]/15"
                    }`}
                  >
                    {activeQuestion.mandatory
                      ? t.mandatoryBadge
                      : t.optionalBadge}
                  </span>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold text-[#143628] leading-snug">
                  {t.questions[activeQuestion.id]}
                </h2>

                {activeQuestion.hintKey && t.questions[activeQuestion.hintKey] && (
                  <p className="text-sm text-[#5C6E65]">
                    {t.questions[activeQuestion.hintKey]}
                  </p>
                )}
              </div>

              {activeQuestion.type === "single" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeQuestion.options.map((opt) => {
                    const isSelected = answers[activeQuestion.id] === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleSelectSingle(activeQuestion.id, opt)}
                        className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm sm:text-base font-medium transition-all flex items-center justify-between gap-3 ${
                          isSelected
                            ? "bg-[#143628] text-[#FAF8F3] border-[#143628] shadow-sm"
                            : "bg-[#FAF8F3]/70 hover:bg-[#FAF8F3] text-[#143628] border-[#143628]/15 hover:border-[#C5A059]"
                        }`}
                      >
                        <span>{formatOptionLabel(opt)}</span>
                        <span
                          className={`w-5 h-5 rounded-full border flex items-center justify-center shrink-0 ${
                            isSelected
                              ? "border-[#E5C687] bg-[#C5A059]"
                              : "border-[#143628]/35 bg-white"
                          }`}
                        >
                          {isSelected && (
                            <span className="w-2 h-2 rounded-full bg-[#143628]" />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {activeQuestion.type === "multiple" && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeQuestion.options.map((opt) => {
                    const selectedList = Array.isArray(answers[activeQuestion.id])
                      ? answers[activeQuestion.id]
                      : [];
                    const isSelected = selectedList.includes(opt);
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleToggleMultiple(activeQuestion, opt)}
                        className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm sm:text-base font-medium transition-all flex items-center justify-between gap-3 ${
                          isSelected
                            ? "bg-[#143628] text-[#FAF8F3] border-[#143628] shadow-sm"
                            : "bg-[#FAF8F3]/70 hover:bg-[#FAF8F3] text-[#143628] border-[#143628]/15 hover:border-[#C5A059]"
                        }`}
                      >
                        <span>{formatOptionLabel(opt)}</span>
                        <span
                          className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 ${
                            isSelected
                              ? "border-[#E5C687] bg-[#C5A059] text-[#143628]"
                              : "border-[#143628]/35 bg-white"
                          }`}
                        >
                          {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}

              {activeQuestion.type === "short_text" && (
                <input
                  type="text"
                  value={answers[activeQuestion.id] || ""}
                  onChange={(e) =>
                    handleTextChange(activeQuestion.id, e.target.value)
                  }
                  placeholder={t.shortTextPlaceholder}
                  className="w-full px-4 py-3.5 rounded-xl bg-[#FAF8F3] border border-[#143628]/20 focus:border-[#143628] focus:ring-2 focus:ring-[#C5A059]/40 outline-none text-base text-[#143628]"
                />
              )}

              {activeQuestion.type === "long_text" && (
                <textarea
                  rows={4}
                  value={answers[activeQuestion.id] || ""}
                  onChange={(e) =>
                    handleTextChange(activeQuestion.id, e.target.value)
                  }
                  placeholder={t.longTextPlaceholder}
                  className="w-full px-4 py-3.5 rounded-xl bg-[#FAF8F3] border border-[#143628]/20 focus:border-[#143628] focus:ring-2 focus:ring-[#C5A059]/40 outline-none text-base text-[#143628] resize-y"
                />
              )}

              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm font-medium"
                >
                  <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-red-600" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="pt-4 border-t border-[#143628]/10 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleBack}
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-[#143628]/25 text-[#143628] hover:bg-[#FAF8F3] font-semibold text-sm sm:text-base transition-colors disabled:opacity-50"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{t.backButton}</span>
                </button>

                {currentIndex < totalQuestions - 1 ? (
                  <button
                    type="button"
                    onClick={handleContinue}
                    disabled={submitting}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#143628] hover:bg-[#1E4A37] text-[#FAF8F3] font-semibold text-sm sm:text-base shadow-sm transition-colors disabled:opacity-50"
                  >
                    <span>{t.continueButton}</span>
                    <ChevronRight className="w-4 h-4 text-[#E5C687]" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleContinue}
                    disabled={submitting || isUnderageWithoutPermission}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#C5A059] hover:bg-[#D4B26A] text-[#143628] font-bold text-sm sm:text-base shadow-sm transition-colors disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" />
                    <span>{submitting ? t.submittingText : t.submitButton}</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {screen === "thank_you" && (
          <div className="rounded-3xl bg-white border border-[#C5A059]/50 p-7 sm:p-10 shadow-sm text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-[#143628] text-[#E5C687] mx-auto flex items-center justify-center shadow-sm">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-2 max-w-xl mx-auto">
              <h1 className="text-3xl sm:text-4xl font-bold text-[#143628]">
                {t.thankYouTitle}
              </h1>
              <p className="text-lg font-semibold text-[#8A6A28]">
                {t.thankYouRecorded}
              </p>
              <p className="text-sm sm:text-base text-[#243B30] leading-relaxed pt-1">
                {t.thankYouDesc}
              </p>
              <p className="text-sm text-[#5C6E65]">{t.thankYouAppreciation}</p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleResetSurvey}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#143628] hover:bg-[#1E4A37] text-[#FAF8F3] font-semibold text-sm transition-colors"
              >
                <RotateCcw className="w-4 h-4 text-[#E5C687]" />
                <span>{t.submitAnotherButton}</span>
              </button>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t border-[#143628]/10 bg-[#FAF8F3] py-4 px-4 sm:px-6 text-xs text-[#5C6E65]">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
          <span>{t.surveyTitle}</span>
          <span>{t.privacyPoints[0]}</span>
        </div>
      </footer>
    </div>
  );
}
