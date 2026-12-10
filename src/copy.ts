// Extra copy for the simple site: [Gujarati, Hindi, English]
import type { Tri } from "./data";

export const C = {
  countLabel: ["શુભ ઘડીને બાકી", "शुभ घड़ी में बाकी", "Until the big day"],
  photosTitle: ["અમારી યાદો", "हमारी यादें", "Our moments"],
  attendYes: ["હા, જરૂર આવીશું", "हाँ, ज़रूर आएँगे", "Yes, we'll be there"],
  attendNo: ["આવી નહીં શકીએ", "नहीं आ पाएँगे", "Sorry, can't make it"],
  fAttend: ["આપ પધારશો?", "क्या आप पधारेंगे?", "Will you attend?"],
  jaanLine: ["જાન રવિવારે બપોરે ૩:૦૦ કલાકે ન્યૂ ચાંદખેડાથી નીકળશે.", "बारात रविवार दोपहर ३:०० बजे न्यू चांदखेडा से निकलेगी।", "The Jaan sets off from New Chandkheda at 3:00 PM on Sunday."],
  music: ["સંગીત", "संगीत", "Music"],
  welcome: ["", "स्वागत है", "Welcome"],
  galleryKicker: ["અમારી ઝલક", "हमारी झलक", "A little glimpse"],
  galleryTitle: ["સાથે સાથે", "साथ साथ", "Together"],
  galleryHint: ["ફોટા પર ટૅપ કરી મોટો જુઓ", "फ़ोटो पर टैप करके बड़ा देखिए", "Tap a photo to see it larger"],
  tapNames: ["નામ પર ટૅપ કરો", "नाम पर टैप कीजिए", "Tap the names"],
  month: ["જાન્યુઆરી ૨૦૨૭", "जनवरी २०२७", "January 2027"],
  sat: ["શનિવાર", "शनिवार", "Saturday"],
  sun: ["રવિવાર", "रविवार", "Sunday"],
  day1Note: ["મામેરૂ · હલ્દી · રાસ ગરબા", "मामेरा · हल्दी · रास गरबा", "Mameru · Haldi · Raas Garba"],
  day2Note: ["જાન · હસ્તમેળાપ", "बारात · हस्त मिलाप", "Jaan · Hasta Melap"],
  addrKicker: ["સરનામાં", "पते", "Addresses"],
  addrTitle: ["રસ્તો શોધો", "रास्ता खोजिए", "Find your way"],
  venueLabel: ["લગ્ન સ્થળ", "विवाह स्थल", "Wedding venue"],
  homeLabel: ["નિવાસસ્થાન", "निवास स्थान", "Our home"],
  scanHint: ["ફોનથી QR સ્કેન કરો અને રસ્તો મેળવો", "फ़ोन से QR स्कैन कीजिए और रास्ता पाइए", "Scan the QR with your phone for directions"],
} as const satisfies Record<string, Tri>;
