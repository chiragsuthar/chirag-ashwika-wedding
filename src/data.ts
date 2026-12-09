// All copy in three languages: [Gujarati, Hindi, English]
export type Lang = "gu" | "hi" | "en";
export type Tri = readonly [string, string, string];
export const LANGS: { code: Lang; label: string }[] = [
  { code: "gu", label: "ગુજરાતી" },
  { code: "hi", label: "हिंदी" },
  { code: "en", label: "English" },
];
export const IX: Record<Lang, 0 | 1 | 2> = { gu: 0, hi: 1, en: 2 };

const DIGITS: Record<Lang, string> = { gu: "૦૧૨૩૪૫૬૭૮૯", hi: "०१२३४५६७८९", en: "0123456789" };
export const toDigits = (v: string | number, l: Lang) =>
  String(v).replace(/[0-9]/g, (c) => DIGITS[l][+c]);

export const PHONE_DISPLAY = "92659 81003";
export const PHONE_WA = "919265981003";
export const HOME_MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Shikhar+Landmark%2C+Tragad%2C+Ahmedabad%2C+Gujarat+382470";
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=Navrang+Party+Plot%2C+Supercity+Road%2C+Bhadaj%2C+Ahmedabad";
// Hasta Melap: 24 Jan 2027, 18:30 IST
export const WEDDING_UTC = Date.UTC(2027, 0, 24, 13, 0);

export const T = {
  mantra: ["॥ શ્રી ગણેશાય નમઃ ॥", "॥ श्री गणेशाय नमः ॥", "॥ Shri Ganeshaya Namah ॥"],
  groom: ["ચિરાગ", "चिराग", "Chirag"],
  bride: ["આશ્વિકા", "आश्विका", "Aashvika"],
  chi: ["ચિ.", "चि.", ""],
  gateSub: ["આપને સહપરિવાર ભાવભર્યું આમંત્રણ", "आपको सपरिवार भावभरा आमंत्रण", "You and your family are warmly invited"],
  gateOpen: ["આમંત્રણ ખોલો", "निमंत्रण खोलें", "Open the invitation"],
  gatePick: ["ભાષા પસંદ કરો", "भाषा चुनें", "Choose your language"],
  shubh: ["શુભ વિવાહ", "शुभ विवाह", "Shubh Vivah"],
  heroDate: ["રવિવાર · ૨૪ જાન્યુઆરી ૨૦૨૭", "रविवार · २४ जनवरी २०२७", "Sunday · 24 January 2027"],
  heroPlace: ["નવરંગ પાર્ટી પ્લોટ, ભાડજ, અમદાવાદ", "नवरंग पार्टी प्लॉट, भाडज, अहमदाबाद", "Navrang Party Plot, Bhadaj, Ahmedabad"],
  scroll: ["નીચે સ્ક્રોલ કરો", "नीचे स्क्रॉल करें", "Scroll down"],
  tapNames: ["નામ પર ટૅપ કરો, ફૂલો વરસશે", "नामों पर टैप करें, फूल बरसेंगे", "Tap the names for a flower shower"],
  cDays: ["દિવસ", "दिन", "days"],
  cHours: ["કલાક", "घंटे", "hours"],
  cMins: ["મિનિટ", "मिनट", "min"],
  cSecs: ["સેકન્ડ", "सेकंड", "sec"],
  countDone: ["લગ્ન સંપન્ન! નવદંપતીને આશીર્વાદ આપો", "विवाह संपन्न! नवदंपति को आशीर्वाद दें", "They're married! Send your blessings"],
  navStory: ["જોડી", "जोड़ी", "Us"],
  navInvite: ["આમંત્રણ", "निमंत्रण", "Invite"],
  navEvents: ["પ્રસંગો", "कार्यक्रम", "Events"],
  navFun: ["મસ્તી", "मस्ती", "Fun"],
  navVenue: ["સ્થળ", "स्थल", "Venue"],
  navRsvp: ["હાજરી", "हाज़िरी", "RSVP"],

  letterTitle: ["મંગલ પરિણયોત્સવ", "मंगल परिणयोत्सव", "Mangal Parinayotsav"],
  dear: ["સ્નેહી સ્વજનો,", "प्रिय स्वजनों,", "Dear family and friends,"],
  p1: [
    "સહર્ષ જણાવવાનું કે અમારા કુળદેવી આઈ શ્રી બ્રહ્માણી માતાજી, પીઠડ માતાજી તથા સિકોતર માતાજીની અસીમ કૃપાથી અને વડીલોના આશીર્વાદ તથા વાત્સલ્યભર્યા સાનિધ્યમાં હર્ષોલ્લાસ સાથે જણાવવાનું કે",
    "सहर्ष सूचित करते हैं कि हमारी कुलदेवी आई श्री ब्रह्माणी माताजी, पीठड माताजी एवं सिकोतर माताजी की असीम कृपा से तथा बड़ों के आशीर्वाद और स्नेहपूर्ण सान्निध्य में, हर्षोल्लास के साथ",
    "By the boundless grace of our family goddesses Aai Shri Brahmani Mataji, Pithad Mataji and Sikotar Mataji, and with the blessings and loving presence of our elders, we joyfully announce the wedding of",
  ],
  groomFrom: ["વઘાડા નિવાસી (હાલ ન્યૂ ચાંદખેડા, અમદાવાદ),", "वघाडा निवासी (वर्तमान न्यू चांदखेडा, अहमदाबाद),", "of Vaghada (now New Chandkheda, Ahmedabad),"],
  groomParents: [
    "અ. સૌ. વર્ષાબેન તથા શ્રી વિષ્ણુભાઈ લલ્લુભાઈ સુથાર (પાટડીયા) ના આત્મજ",
    "अ. सौ. वर्षाबेन एवं श्री विष्णुभाई लल्लुभाई सुथार (पाटडीया) के सुपुत्र",
    "son of Smt. Varshaben and Shri Vishnubhai Lallubhai Suthar (Patadiya)",
  ],
  weds: ["ના શુભ લગ્ન", "का शुभ विवाह", "with"],
  brideFrom: ["ઉણ નિવાસી (હાલ ચાંદલોડિયા, અમદાવાદ),", "ऊण निवासी (वर्तमान चांदलोडिया, अहमदाबाद),", "of Un (now Chandlodiya, Ahmedabad),"],
  brideParents: [
    "અ. સૌ. નીતાબેન તથા શ્રી હસમુખભાઈ જયંતિભાઈ દરજી (સોલંકી) ની આત્મજા સાથે",
    "अ. सौ. नीताबेन एवं श्री हसमुखभाई जयंतिभाई दरजी (सोलंकी) की सुपुत्री के साथ",
    "daughter of Smt. Nitaben and Shri Hasmukhbhai Jayantibhai Darji (Solanki).",
  ],
  p2: [
    "સંવત ૨૦૮૩ ના પોષ વદ – ૨, તા. ૨૪-૦૧-૨૦૨૭, રવિવારના શુભ દિવસે લગ્નનાં તોરણ બંધાવાનાં છે. તો આ મંગલ પ્રસંગે પ્રભુતામાં પગલાં પાડતાં નવદંપતીને શુભ આશિષ આપવા આપ સહપરિવાર પધારી પ્રસંગની શોભામાં અભિવૃદ્ધિ કરશો તેવી ભાવભરી વિનંતી.",
    "संवत २०८३ पौष वद २, दिनांक २४-०१-२०२७, रविवार के शुभ दिन विवाह का तोरण बंधेगा। इस मंगल अवसर पर गृहस्थ जीवन में कदम रखने वाले नवदंपति को शुभाशीष देने हेतु आप सपरिवार पधारकर समारोह की शोभा बढ़ाएँ, यही भावभरा निवेदन है।",
    "The wedding toran will be tied on the auspicious day of Sunday, 24 January 2027 (Vikram Samvat 2083, Posh Vad 2). We warmly request you and your family to join us, bless the couple as they step into married life, and add to the joy of the occasion.",
  ],

  eventsKicker: ["બે દિવસ · આઠ પ્રસંગો", "दो दिन · आठ कार्यक्रम", "Two days · Eight ceremonies"],
  eventsTitle: ["માંગલિક પ્રસંગો", "मांगलिक कार्यक्रम", "The Celebrations"],
  addCal: ["કૅલેન્ડરમાં ઉમેરો", "कैलेंडर में जोड़ें", "Add to calendar"],
  next: ["આગામી", "अगला", "Up next"],
  family: ["મોસાળ પક્ષ", "ननिहाल पक्ष", "Maternal family"],

  venueKicker: ["શુભ લગ્ન સ્થળ", "शुभ विवाह स्थल", "The venue"],
  venueName: ["નવરંગ પાર્ટી પ્લોટ", "नवरंग पार्टी प्लॉट", "Navrang Party Plot"],
  venueAddr: ["સુપરસિટી રોડ, ભાડજ, અમદાવાદ", "सुपरसिटी रोड, भाडज, अहमदाबाद", "Supercity Road, Bhadaj, Ahmedabad"],
  openMaps: ["નકશામાં જુઓ", "नक्शे में देखें", "Open in Google Maps"],
  jaanFrom: ["ન્યૂ ચાંદખેડા", "न्यू चांदखेडा", "New Chandkheda"],
  jaanTo: ["ભાડજ", "भाडज", "Bhadaj"],
  jaanNote: [
    "જાન રવિવારે બપોરે ૩:૦૦ કલાકે ન્યૂ ચાંદખેડાથી નીકળી ભાડજ જશે. ઘોડાને ખેંચીને જુઓ!",
    "बारात रविवार दोपहर ३:०० बजे न्यू चांदखेडा से निकलकर भाडज जाएगी। घोड़ी को खींचकर देखें!",
    "The Jaan leaves New Chandkheda for Bhadaj at 3:00 PM on Sunday. Try dragging the horse!",
  ],
  horseDone: ["જાન પહોંચી ગઈ! ઢોલ વગાડો!", "बारात पहुँच गई! ढोल बजाओ!", "The Jaan has arrived! Cue the dhol!"],

  funKicker: ["થોડી મસ્તી", "थोड़ी मस्ती", "Before the big day"],
  funTitle: ["મસ્તીનો ખૂણો", "मस्ती का कोना", "The Fun Corner"],

  shieldTitle: ["માસી-ફોઈ સવાલ શીલ્ડ", "रिश्तेदार शील्ड", "Rishtedaar Shield"],
  shieldDesc: [
    "સગાંઓના સવાલો તમારા સુધી પહોંચે એ પહેલાં ટૅપ કરીને ફોડી નાખો. ૨૦ સેકન્ડ!",
    "रिश्तेदारों के सवाल आप तक पहुँचें, उससे पहले टैप करके फोड़ दें। २० सेकंड!",
    "Tap the relatives' questions before they reach you. You get 20 seconds!",
  ],
  start: ["શરૂ કરો", "शुरू करें", "Start"],
  again: ["ફરી રમો", "फिर खेलें", "Play again"],
  popped: ["ફોડ્યા", "फोड़े", "Popped"],
  time: ["સમય", "समय", "Time"],

  dholTitle: ["ઢોલ વગાડો", "ढोल बजाओ", "Play the Dhol"],
  dholDesc: ["ઢોલ પર ટૅપ કરો. ઝડપથી વગાડશો તો ગરબા ઝડપી થશે!", "ढोल पर टैप करें। तेज़ बजाएँगे तो गरबा तेज़ होगा!", "Tap the dhol. Play faster and the garba gets wilder!"],
  beats: ["થાપ", "थाप", "beats"],
  autoTaal: ["ઓટો તાલ", "ऑटो ताल", "Auto taal"],
  stop: ["બંધ", "बंद", "Stop"],
  soundOn: ["અવાજ ચાલુ છે", "आवाज़ चालू है", "Sound on"],

  guestTitle: ["તમે કેવા મહેમાન છો?", "आप कैसे मेहमान हैं?", "What kind of guest are you?"],
  guestBtn: ["જાણો", "पता करें", "Find out"],
  guestAgain: ["ફરી અજમાવો", "फिर आज़माएँ", "Spin again"],

  modakTitle: ["બાપ્પાને મોદક ધરાવો", "बप्पा को मोदक चढ़ाओ", "Feed Ganpati Bappa"],
  modakDesc: ["બાપ્પા પર ટૅપ કરો અને મોદક ધરાવો.", "बप्पा पर टैप करें और मोदक चढ़ाएँ।", "Tap Bappa to offer modaks."],
  modakCount: ["મોદક ધરાવ્યા", "मोदक चढ़ाए", "modaks offered"],
  modakPleased: ["બાપ્પા પ્રસન્ન! ગણપતિ બાપ્પા મોરયા!", "बप्पा प्रसन्न! गणपति बप्पा मोरया!", "Bappa is pleased! Ganpati Bappa Morya!"],

  kidsTitle: ["ટહુકો", "टहुको", "A note from the little ones"],

  familyKicker: ["અમારો પરિવાર", "हमारा परिवार", "Our family"],
  famA: ["સ્નેહાધીન", "स्नेहाधीन", "With affection"],
  famB: ["દર્શનાભિલાષી", "दर्शनाभिलाषी", "Awaiting your presence"],

  rsvpKicker: ["આપની રાહ જોઈએ છીએ", "आपका इंतज़ार है", "We're saving you a seat"],
  rsvpTitle: ["આપ પધારશો ને?", "आप आएँगे ना?", "Will you join us?"],
  fName: ["આપનું નામ", "आपका नाम", "Your name"],
  fGuests: ["કેટલા સભ્યો?", "कितने सदस्य?", "How many guests?"],
  fDays: ["કયા દિવસે?", "किस दिन?", "Which days?"],
  day1Opt: ["શનિ, ૨૩ જાન્યુ.", "शनि, २३ जन.", "Sat 23 Jan"],
  day2Opt: ["રવિ, ૨૪ જાન્યુ.", "रवि, २४ जन.", "Sun 24 Jan"],
  fMsg: ["નવદંપતી માટે શુભેચ્છા", "नवदंपति के लिए शुभकामना", "A blessing for the couple"],
  yesBtn: ["હા, જરૂર આવીશું!", "हाँ, ज़रूर आएँगे!", "Yes, we'll be there!"],
  sendWa: ["WhatsApp પર મોકલો", "WhatsApp पर भेजें", "Send on WhatsApp"],
  copyMsg: ["સંદેશ કૉપી કરો", "संदेश कॉपी करें", "Copy message"],
  copied: ["કૉપી થઈ ગયું", "कॉपी हो गया", "Copied"],
  copyFail: ["કૉપી ન થયું; લખાણ પસંદ કરીને કૉપી કરો", "कॉपी नहीं हुआ; टेक्स्ट चुनकर कॉपी करें", "Couldn't copy. Select the text and copy it"],
  waNote: [
    "WhatsApp ખૂલશે અને સંદેશ ૯૨૬૫૯ ૮૧૦૦૩ પર મોકલવા તૈયાર હશે.",
    "WhatsApp खुलेगा और संदेश ९२६५९ ८१००३ पर भेजने के लिए तैयार होगा।",
    "WhatsApp opens with your message ready to send to 92659 81003.",
  ],
  preview: ["આપનો સંદેશ", "आपका संदेश", "Your message"],

  hostTitle: ["નિમંત્રક", "निमंत्रक", "Your hosts"],
  host1: ["શ્રી વિષ્ણુભાઈ લલ્લુભાઈ સુથાર", "श्री विष्णुभाई लल्लुभाई सुथार", "Shri Vishnubhai Lallubhai Suthar"],
  host2: ["અ.સૌ. વર્ષાબેન વિષ્ણુભાઈ સુથાર", "अ.सौ. वर्षाबेन विष्णुभाई सुथार", "Smt. Varshaben Vishnubhai Suthar"],
  host3: ["દેવ વિષ્ણુભાઈ સુથાર", "देव विष्णुभाई सुथार", "Dev Vishnubhai Suthar"],
  hostAddr: [
    "બી-૩૦૪, શિખર લેન્ડમાર્ક, નિયર ભગવતી ફાર્મ, બીસાઈડ અપોલો ઈન્ટરનેશનલ સ્કૂલની બાજુમાં, ત્રાગડ, અમદાવાદ, ગુજરાત – ૩૮૨૪૭૦",
    "बी-३०४, शिखर लैंडमार्क, भगवती फार्म के पास, अपोलो इंटरनेशनल स्कूल के बगल में, त्रागड, अहमदाबाद, गुजरात – ३८२४७०",
    "B-304, Shikhar Landmark, near Bhagwati Farm, beside Apollo International School, Tragad, Ahmedabad, Gujarat – 382470",
  ],
  mobile: ["મો.", "मो.", "Mobile"],
  copy: ["કૉપી", "कॉपी", "Copy"],
  loading: ["શુભ ઘડી આવી રહી છે…", "शुभ घड़ी आ रही है…", "The auspicious hour approaches…"],
  mandapKicker: ["હસ્તમેળાપ · ૨૪.૦૧.૨૦૨૭", "हस्त मिलाप · २४.०१.२०२७", "Hasta Melap · 24.01.2027"],
  mandap1: ["બે પરિવાર", "दो परिवार", "Two families"],
  mandap2: ["સાત ફેરા", "सात फेरे", "Seven pheras"],
  mandap3: ["એક સુંદર સફર", "एक सुंदर सफ़र", "One beautiful journey"],
  mandapHint: ["સ્ક્રોલ કરતા રહો, મંડપ સજી રહ્યો છે", "स्क्रॉल करते रहें, मंडप सज रहा है", "Keep scrolling, the mandap is being decorated"],
  kundliTitle: ["કુંડળી મેચ-ઓ-મીટર", "कुंडली मैच-ओ-मीटर", "Kundli Match-o-Meter"],
  kundliDesc: ["ચિરાગ અને આશ્વિકાના ગુણ મેળવો. પંડિતજીનું કૉમ્પ્યુટર તૈયાર છે.", "चिराग और आश्विका के गुण मिलाइए। पंडितजी का कंप्यूटर तैयार है।", "Match Chirag and Aashvika's gunas. Panditji's computer is ready."],
  kundliBtn: ["ગુણ મેળવો", "गुण मिलाओ", "Match the gunas"],
  kundliResult: ["૩૬ માંથી ૩૬ ગુણ! પરફેક્ટ જોડી. (અમે બે વાર ચેક કર્યું.)", "३६ में से ३६ गुण! परफ़ेक्ट जोड़ी। (हमने दो बार जाँचा।)", "36 out of 36 gunas! A perfect match. (We checked twice.)"],
  gunas: ["ગુણ", "गुण", "gunas"],
  baraat: ["બારાત મોડ", "बारात मोड", "Baraat mode"],
  baraatOn: ["બારાત બંધ કરો", "बारात रोको", "Stop the baraat"],
  themeTitle: ["રંગ પસંદ કરો", "रंग चुनें", "Pick a colour"],
  shoeHint: ["પ્સ્સ્… વરરાજાની મોજડી આ પેજ પર ૩ જગ્યાએ છુપાવી છે. બધી શોધી કાઢો!", "पस्स्… दूल्हे की मोजड़ी इस पेज पर ३ जगह छुपाई गई है। सब ढूँढ निकालिए!", "Psst… the groom's mojaris are hidden in 3 places on this page. Find them all!"],
  shoeFound: ["મોજડી મળી", "मोजड़ी मिली", "Shoes found"],
  shoeWin: ["ત્રણેય મળી ગઈ! હવે ચિરાગ પાસેથી ₹૧૧,૦૦૦ નેગ માંગો, પછી જ પાછી આપજો!", "तीनों मिल गईं! अब चिराग से ₹११,००० नेग माँगिए, तभी लौटाइए!", "All 3 found! Now ask Chirag for ₹11,000 before you give them back!"],
  shoeOne: ["એક મોજડી મળી! બાકીની શોધો…", "एक मोजड़ी मिली! बाकी ढूँढिए…", "Found one! Keep hunting…"],
  mehndiTitle: ["મહેંદી સ્ટુડિયો", "मेहंदी स्टूडियो", "Mehndi Studio"],
  mehndiDesc: ["આંગળીથી મહેંદી ડિઝાઇન બનાવો. એમાં ચિરાગનું નામ છુપાવો તો બોનસ!", "उँगली से मेहंदी डिज़ाइन बनाइए। उसमें चिराग का नाम छुपाएँ तो बोनस!", "Draw a mehndi design with your finger. Bonus points for hiding Chirag's name in it!"],
  mehndiAuto: ["ઓટો ડિઝાઇન", "ऑटो डिज़ाइन", "Auto design"],
  mehndiClear: ["ધોઈ નાખો", "धो डालो", "Wash off"],
  saveDate: ["તારીખ યાદ રાખજો · ૨૪.૦૧.૨૦૨૭ · ", "तारीख़ याद रखिए · २४.०१.२०२७ · ", "SAVE THE DATE · 24.01.2027 · "],
  storyKicker: ["અમારી જોડી", "हमारी जोड़ी", "The two of us"],
  storyTitle: ["એકબીજા માટે બનેલા", "एक-दूजे के लिए", "Made for each other"],
  storyHint: ["ફોટા ખેંચીને ફેરવો. બે વાર ટૅપ કરો તો પ્રેમ વરસશે!", "फ़ोटो खींचकर घुमाइए। दो बार टैप करें तो प्यार बरसेगा!", "Drag the photos around. Double-tap one for a shower of love!"],
  cap1: ["અમદાવાદ · રાત્રે ૧૦:૦૭", "अहमदाबाद · रात १०:०७", "Ahmedabad · 10:07 PM"],
  cap2: ["હંમેશાં સાથે", "हमेशा साथ", "Always together"],
  sendLove: ["પ્રેમ મોકલો", "प्यार भेजिए", "Send some love"],
  tabDays: ["{n} દિવસ બાકી · ચિરાગ ♥ આશ્વિકા", "{n} दिन बाकी · चिराग ♥ आश्विका", "{n} days to go · Chirag ♥ Aashvika"],
  tabAway: ["પાછા આવો! ઢોલ રાહ જુએ છે 🥁", "वापस आइए! ढोल इंतज़ार कर रहा है 🥁", "Come back! The dhol is waiting 🥁"],
  musicOn: ["સંગીત બંધ કરો", "संगीत बंद करें", "Turn music off"],
  musicOff: ["સંગીત ચાલુ કરો", "संगीत चालू करें", "Turn music on"],
  navBooth: ["ફોટો બૂથ", "फ़ोटो बूथ", "Photo booth"],
  scratchTitle: ["ઘસો અને જીતો", "घिसो और जीतो", "Scratch & Win"],
  scratchDesc: ["સોનેરી કાર્ડ પર આંગળી ઘસો અને ઇનામ જુઓ.", "सुनहरे कार्ड पर उँगली घिसिए और इनाम देखिए।", "Rub the golden card to reveal your prize."],
  scratchHere: ["અહીં ઘસો ✨", "यहाँ घिसिए ✨", "Scratch here ✨"],
  scratchAgain: ["બીજું કાર્ડ", "दूसरा कार्ड", "Another card"],
  wheelTitle: ["ગરબા ડેર વ્હીલ", "गरबा डेयर व्हील", "Garba Dare Wheel"],
  wheelDesc: ["ચક્ર ફેરવો. જે આવે તે રાસ ગરબામાં કરવું જ પડશે!", "चक्र घुमाइए। जो आए, वो रास गरबा में करना ही पड़ेगा!", "Spin it. Whatever it lands on, you must do at the Raas Garba!"],
  wheelSpin: ["ફેરવો!", "घुमाओ!", "Spin!"],
  quizTitle: ["શાદી ક્વિઝ: તમે કેટલા દેશી?", "शादी क्विज़: आप कितने देसी?", "Shaadi Quiz: how desi are you?"],
  quizDesc: ["ગુજરાતી લગ્નના રિવાજો વિશે ૬ સવાલ.", "गुजराती शादी के रिवाज़ों पर ६ सवाल।", "Six questions about Gujarati wedding customs."],
  quizStart: ["ક્વિઝ શરૂ કરો", "क्विज़ शुरू करें", "Start the quiz"],
  quizNext: ["આગળ", "आगे", "Next"],
  quizAgain: ["ફરી રમો", "फिर खेलें", "Play again"],
  quizRight: ["સાચો જવાબ!", "सही जवाब!", "Correct!"],
  quizWrong: ["અરે! સાચો જવાબ:", "अरे! सही जवाब:", "Oops! The answer is:"],
  quizOf: ["સવાલ", "सवाल", "Question"],
  boothKicker: ["શાદી ફોટો બૂથ", "शादी फ़ोटो बूथ", "The Shaadi Photo Booth"],
  boothTitle: ["સેલ્ફી લો, લગ્નની ફ્રેમમાં", "सेल्फ़ी लीजिए, शादी के फ़्रेम में", "Snap a selfie in our wedding frame"],
  camOpen: ["કૅમેરા ખોલો", "कैमरा खोलिए", "Open camera"],
  camClose: ["કૅમેરા બંધ", "कैमरा बंद", "Close camera"],
  upload: ["ફોટો પસંદ કરો", "फ़ोटो चुनिए", "Choose a photo"],
  snap: ["ક્લિક!", "क्लिक!", "Snap!"],
  download: ["ડાઉનલોડ", "डाउनलोड", "Download"],
  share: ["શેર કરો", "शेयर करें", "Share"],
  frameLabel: ["ફ્રેમ", "फ़्रेम", "Frame"],
  badgeLabel: ["બેજ", "बैज", "Badge"],
  noBadge: ["કોઈ નહીં", "कोई नहीं", "None"],
  stickerLabel: ["સ્ટીકર", "स्टिकर", "Stickers"],
  stickerHint: ["સ્ટીકર પસંદ કરો અને ફોટા પર ટૅપ કરો.", "स्टिकर चुनिए और फ़ोटो पर टैप कीजिए।", "Pick a sticker, then tap the photo to place it."],
  undo: ["પાછું", "वापस", "Undo"],
  boothPrivacy: ["તમારો ફોટો ફક્ત તમારા ફોનમાં રહે છે. ક્યાંય અપલોડ થતો નથી.", "आपकी फ़ोटो सिर्फ़ आपके फ़ोन में रहती है। कहीं अपलोड नहीं होती।", "Your photo stays on your device. Nothing is uploaded."],
  camError: ["કૅમેરા ખૂલ્યો નહીં. તેના બદલે ફોટો પસંદ કરો.", "कैमरा नहीं खुला। इसकी जगह फ़ोटो चुनिए।", "The camera didn't open. Choose a photo instead."],
  sample: ["નમૂનાનો ફોટો", "नमूना फ़ोटो", "Example photo"],
  hashTitle: ["હેશટેગ મશીન", "हैशटैग मशीन", "Hashtag machine"],
  hashNew: ["નવું હેશટેગ", "नया हैशटैग", "New hashtag"],
  passHeading: ["તમારો બોર્ડિંગ પાસ", "आपका बोर्डिंग पास", "Your boarding pass"],
  passBtn: ["🎫 મારો બોર્ડિંગ પાસ બનાવો", "🎫 मेरा बोर्डिंग पास बनाइए", "🎫 Get my boarding pass"],
  passNeedName: ["પહેલાં ઉપર તમારું નામ લખો.", "पहले ऊपर अपना नाम लिखिए।", "Type your name above first."],
  airline: ["શાદી એરલાઇન્સ", "शादी एयरलाइंस", "Shaadi Airlines"],
  boarding: ["બોર્ડિંગ પાસ", "बोर्डिंग पास", "BOARDING PASS"],
  pPassenger: ["મુસાફર", "यात्री", "PASSENGER"],
  pFrom: ["ક્યાંથી", "कहाँ से", "FROM"],
  pFromVal: ["આપનું ઘર", "आपका घर", "Your home"],
  pTo: ["ક્યાં", "कहाँ", "TO"],
  pToVal: ["નવરંગ પાર્ટી પ્લોટ, ભાડજ", "नवरंग पार्टी प्लॉट, भाडज", "Navrang Party Plot, Bhadaj"],
  pDate: ["તારીખ", "तारीख़", "DATE"],
  pDateVal: ["૨૪ જાન્યુ. ૨૦૨૭", "२४ जन. २०२७", "24 Jan 2027"],
  pBoarding: ["બોર્ડિંગ", "बोर्डिंग", "BOARDING"],
  pFlight: ["ફ્લાઇટ", "फ़्लाइट", "FLIGHT"],
  pPax: ["મુસાફરો", "यात्री", "GUESTS"],
  pSeat: ["સીટ", "सीट", "SEAT"],
  pSeatVal: ["ડાન્સ ફ્લોર, પહેલી હરોળ", "डांस फ़्लोर, पहली पंक्ति", "Dance floor, Row 1"],
  pMeal: ["ભોજન", "भोजन", "MEAL"],
  pMealVal: ["અનલિમિટેડ", "अनलिमिटेड", "Unlimited"],
  pBag: ["સામાન", "सामान", "BAGGAGE"],
  pBagVal: ["ફક્ત ડાન્સિંગ શૂઝ", "सिर्फ़ डांसिंग शूज़", "Dancing shoes only"],
  pClass: ["ક્લાસ", "क्लास", "CLASS"],
  pClassVal: ["VIP · ખૂબ જ વહાલા", "VIP · बहुत ही प्यारे", "VIP · Very Important Pariwar"],
  pGate: ["ગેટ", "गेट", "GATE"],
  pGateVal: ["મંડપ", "मंडप", "Mandap"],
  pNote: ["હસ્તમેળાપ સાંજે ૬:૩૦ · મોડા ન પડતા!", "हस्त मिलाप शाम ६:३० · देर मत करना!", "Hasta Melap at 6:30 PM · Don't be late!"],
  lightsKicker: ["રોશનીની રાત", "रोशनी की रात", "A night of lights"],
  lightsTitle: ["આશીર્વાદના ફાનસ", "आशीर्वाद की कंदीलें", "Blessing Lanterns"],
  wishPh: ["નવદંપતી માટે શુભેચ્છા લખો…", "नवदंपति के लिए शुभकामना लिखिए…", "Write a wish for the couple…"],
  wishBtn: ["ફાનસ ઉડાડો 🏮", "कंदील उड़ाइए 🏮", "Release a lantern 🏮"],
  wishNote: ["ફાનસ ફક્ત તમારી સ્ક્રીન પર ઉડે છે.", "कंदील सिर्फ़ आपकी स्क्रीन पर उड़ती है।", "The lantern flies on your screen only."],
  wishSend: ["આ શુભેચ્છા WhatsApp પર મોકલો", "यह शुभकामना WhatsApp पर भेजिए", "Send this wish on WhatsApp"],
  wishPrefix: ["ચિરાગ અને આશ્વિકા માટે શુભેચ્છા:", "चिराग और आश्विका के लिए शुभकामना:", "A wish for Chirag & Aashvika:"],
  diyaTitle: ["દીવા પ્રગટાવો", "दीये जलाइए", "Light the diyas"],
  diyaHint: ["દરેક દીવા પર ટૅપ કરો. બધા પ્રગટશે તો આતશબાજી!", "हर दीये पर टैप कीजिए। सारे जलेंगे तो आतिशबाज़ी!", "Tap each diya. Light them all for fireworks!"],
  diyaDone: ["રોશની જ રોશની! નવદંપતીને અઢળક આશીર્વાદ!", "रोशनी ही रोशनी! नवदंपति को ढेरों आशीर्वाद!", "Lights everywhere! Endless blessings to the couple!"],
  diyaReset: ["ફરી પ્રગટાવો", "फिर से जलाइए", "Light them again"],
  madeWith: ["પ્રેમથી બનાવેલ · ચિરાગ ♥ આશ્વિકા", "प्रेम से बनाया · चिराग ♥ आश्विका", "Made with love · Chirag ♥ Aashvika"],
} as const satisfies Record<string, Tri>;
export type TKey = keyof typeof T;

export const COUNT_JOKES: Tri[] = [
  ["ચિરાગના કુંવારા દિવસો પૂરા થવામાં બાકી", "चिराग के कुंवारे दिन ख़त्म होने में बाकी", "left of Chirag's bachelor days"],
  ["ઢોલ ધમાકેદાર વાગવામાં બાકી", "ढोल धमाकेदार बजने में बाकी", "until the dhol gets loud"],
  ["વર્ષના સૌથી સ્વાદિષ્ટ જમણમાં બાકી", "साल के सबसे स्वादिष्ट भोजन में बाकी", "until the best dinner of the year"],
  ["હસ્તમેળાપની શુભ ઘડીને બાકી", "हस्त मिलाप की शुभ घड़ी में बाकी", "until the Hasta Melap"],
];

export const KUNDLI_STEPS: Tri[] = [
  ["ગ્રહો ગણાય છે…", "ग्रह गिने जा रहे हैं…", "Counting the planets…"],
  ["મંગળ દોષ શોધાય છે… મળ્યો નહીં!", "मंगल दोष ढूँढ रहे हैं… नहीं मिला!", "Looking for Mangal dosh… none found!"],
  ["મમ્મીની મંજૂરી લેવાય છે…", "मम्मी की मंज़ूरी ली जा रही है…", "Getting Mummy's approval…"],
  ["મામાની સહી લેવાય છે…", "मामा के दस्तख़त लिए जा रहे हैं…", "Getting Mama's signature…"],
];

export const THEMES: { id: string; name: Tri; swatch: [string, string] }[] = [
  { id: "gulab", name: ["ગુલાબી સવાર", "गुलाबी सुबह", "Ivory & rose"], swatch: ["#fff6ee", "#e0457b"] },
  { id: "panna", name: ["પન્ના", "पन्ना", "Emerald"], swatch: ["#0e4a3f", "#d4a24c"] },
  { id: "rani", name: ["રાણી ગુલાબી", "रानी गुलाबी", "Rani pink"], swatch: ["#7d1a4c", "#ffb347"] },
  { id: "haldi", name: ["હલ્દી", "हल्दी", "Haldi"], swatch: ["#a85a0b", "#ffd166"] },
  { id: "neelam", name: ["નીલમ", "नीलम", "Sapphire"], swatch: ["#24438f", "#f3d488"] },
];

export const TIPS: Tri[] = [
  ["ટિપ: ભૂખ્યા પેટે આવજો, જમણ જોરદાર છે.", "टिप: भूखे पेट आइए, खाना ज़बरदस्त है।", "Tip: come hungry, the food is legendary."],
  ["ટિપ: ગરબા માટે આરામદાયક ચંપલ પહેરજો.", "टिप: गरबा के लिए आरामदायक जूते पहनिए।", "Tip: wear comfy shoes for the garba."],
  ["ટિપ: માસીના સવાલોના જવાબ પહેલેથી તૈયાર રાખો.", "टिप: मौसी के सवालों के जवाब पहले से तैयार रखिए।", "Tip: prepare answers for Masi's questions in advance."],
  ["ટિપ: જૂતા છુપાઈ માટે ટીમ દુલ્હન તૈયાર છે.", "टिप: जूता छुपाई के लिए टीम दुल्हन तैयार है।", "Tip: Team Bride is ready for Joota Chupai."],
  ["ટિપ: ઢોલ વાગે ત્યારે ન નાચવું ગેરકાયદે છે.", "टिप: ढोल बजे तो न नाचना ग़ैरक़ानूनी है।", "Tip: not dancing when the dhol plays is illegal."],
];

export const PRIZES: Tri[] = [
  ["ઇનામ: બુફેમાં પહેલી પ્લેટ તમારી!", "इनाम: बुफ़े में पहली प्लेट आपकी!", "You won: the first plate at the buffet!"],
  ["ઇનામ: જાનમાં સૌથી આગળ નાચવાની જગ્યા!", "इनाम: बारात में सबसे आगे नाचने की जगह!", "You won: a front-row spot to dance in the Jaan!"],
  ["ઇનામ: ફઈબાના ખાસ આશીર્વાદ (અને ગાલે ચીંટિયો)!", "इनाम: बुआ का ख़ास आशीर्वाद (और गाल पर चुटकी)!", "You won: Aunty's special blessing (plus a cheek pinch)!"],
  ["ઇનામ: જૂતા છુપાઈની વાટાઘાટમાં VIP પાસ!", "इनाम: जूता छुपाई की बातचीत में VIP पास!", "You won: a VIP pass to the Joota Chupai negotiations!"],
  ["ઇનામ: ગરબામાં અનલિમિટેડ ચક્કર!", "इनाम: गरबा में अनलिमिटेड चक्कर!", "You won: unlimited rounds at the garba!"],
  ["ઇનામ: મીઠાઈનું વધારાનું બોક્સ (જો માસી પહેલાં ન લઈ જાય તો)!", "इनाम: मिठाई का एक्स्ट्रा डिब्बा (अगर मौसी पहले न ले जाएँ)!", "You won: an extra sweet box (if Masi doesn't grab it first)!"],
];

export const DARES: { e: string; t: Tri }[] = [
  { e: "🐍", t: ["મામા સાથે નાગિન ડાન્સ કરો!", "मामा के साथ नागिन डांस कीजिए!", "Do the naagin dance with Mama!"] },
  { e: "💃", t: ["ચિરાગને ત્રણ તાળીના ગરબા શીખવાડો!", "चिराग को तीन ताली वाला गरबा सिखाइए!", "Teach Chirag the three-clap garba!"] },
  { e: "🤳", t: ["દુલ્હન સાથે સેલ્ફી લો!", "दुल्हन के साथ सेल्फ़ी लीजिए!", "Take a selfie with the bride!"] },
  { e: "⏱️", t: ["૧૦ મિનિટ નોન-સ્ટોપ ડાંડિયા!", "१० मिनट नॉन-स्टॉप डांडिया!", "10 minutes of non-stop dandiya!"] },
  { e: "🎤", t: ["કપલ માટે એક ગીત ગાઓ!", "कपल के लिए एक गाना गाइए!", "Sing a song for the couple!"] },
  { e: "🥁", t: ["ઢોલીને ફરમાઈશ કરો અને સૌથી આગળ નાચો!", "ढोली से फ़रमाइश कीजिए और सबसे आगे नाचिए!", "Request a song from the dholi and dance up front!"] },
  { e: "📜", t: ["કપલને સૌથી રમૂજી સલાહ આપો!", "कपल को सबसे मज़ेदार सलाह दीजिए!", "Give the couple your funniest marriage advice!"] },
  { e: "🎟️", t: ["બચી ગયા! ફ્રી પાસ… પણ ગરબા તો કરવા જ પડશે!", "बच गए! फ़्री पास… पर गरबा तो करना ही पड़ेगा!", "Lucky you! A free pass… but you still have to do garba!"] },
];

export const QUIZ: { q: Tri; a: Tri[] }[] = [
  { q: ["ગુજરાતી લગ્નમાં 'જાન' એટલે શું?", "गुजराती शादी में 'जान' का मतलब क्या है?", "In a Gujarati wedding, what is the 'Jaan'?"],
    a: [["વરરાજાની જાન (બારાત)", "दूल्हे की बारात", "The groom's wedding procession"], ["મીઠાઈનો ડબ્બો", "मिठाई का डिब्बा", "A box of sweets"], ["જીવ, પ્રાણ", "जान, प्राण", "Someone's life"]] },
  { q: ["'હસ્તમેળાપ'માં શું થાય?", "'हस्त मिलाप' में क्या होता है?", "What happens at the 'Hasta Melap'?"],
    a: [["વર-કન્યાના હાથ જોડાય છે", "वर-वधू के हाथ जोड़े जाते हैं", "The bride's and groom's hands are joined"], ["બધા ૧૦ મિનિટ તાળી પાડે", "सब १० मिनट तालियाँ बजाते हैं", "Everyone claps for 10 minutes"], ["મહેંદી મુકાય", "मेहंदी लगती है", "Mehndi is applied"]] },
  { q: ["જૂતા છુપાઈમાં વરરાજાના જૂતા કોણ છુપાવે?", "जूता छुपाई में दूल्हे के जूते कौन छुपाता है?", "In Joota Chupai, who hides the groom's shoes?"],
    a: [["કન્યાની બહેનો અને સખીઓ", "दुल्हन की बहनें और सहेलियाँ", "The bride's sisters and friends"], ["વરરાજાના મિત્રો", "दूल्हे के दोस्त", "The groom's friends"], ["પંડિતજી", "पंडितजी", "The panditji"]] },
  { q: ["'મામેરૂ' કોના તરફથી આવે?", "'मामेरा' किसकी ओर से आता है?", "Who brings the 'Mameru'?"],
    a: [["મોસાળ પક્ષ (મામાનો પરિવાર)", "ननिहाल पक्ष (मामा का परिवार)", "The maternal family (Mama's side)"], ["પડોશીઓ", "पड़ोसी", "The neighbours"], ["કેટરર", "कैटरर", "The caterer"]] },
  { q: ["'ગ્રહશાંતિ'માં કોની પૂજા થાય?", "'ग्रहशांति' में किसकी पूजा होती है?", "At 'Grah Shanti', what is worshipped?"],
    a: [["નવગ્રહ", "नवग्रह", "The nine planets (Navagraha)"], ["ઢોલ", "ढोल", "The dhol"], ["વરરાજાની ગાડી", "दूल्हे की गाड़ी", "The groom's car"]] },
  { q: ["હલ્દી (પીઠી)ની રસમ ક્યારે થાય?", "हल्दी की रस्म कब होती है?", "When does the Haldi ceremony happen?"],
    a: [["લગ્ન પહેલાં", "शादी से पहले", "Before the wedding"], ["લગ્નના એક વર્ષ પછી", "शादी के एक साल बाद", "A year after the wedding"], ["ફક્ત રવિવારે", "सिर्फ़ रविवार को", "Only on Sundays"]] },
];
export const QUIZ_RESULT: Tri[] = [
  ["તમે NRI કઝીન છો! ગરબામાં બધું શીખી જશો.", "आप NRI कज़िन हैं! गरबा में सब सीख जाएँगे।", "You're the NRI cousin! You'll learn it all at the garba."],
  ["સરસ! તમે અડધા સગા તો બની ગયા.", "बढ़िया! आप आधे रिश्तेदार तो बन गए।", "Not bad! You're officially half a rishtedaar."],
  ["વાહ! તમે તો પંડિતજી કરતાં પણ વધુ જાણો છો!", "वाह! आप तो पंडितजी से भी ज़्यादा जानते हैं!", "Wow! You know more than the panditji!"],
];

export const HASHTAGS = ["#ChiragWedsAashvika", "#ChirAash2027", "#ShubhChirAash", "#ChirAashKiShaadi", "#SutharShaadi2027", "#DholBajaChirAash", "#AashChiForever", "#BaraatToBhadaj", "#ChirAashGarbaNight", "#MadeForChirAash"];
export const BADGES: Tri[] = [
  ["ટીમ દુલ્હન", "टीम दुल्हन", "Team Bride"],
  ["ટીમ વરરાજા", "टीम दूल्हा", "Team Groom"],
  ["જાનૈયા", "बाराती", "Baraati"],
  ["ડાન્સ ચેમ્પિયન", "डांस चैंपियन", "Dance Champion"],
  ["જમણ માટે આવ્યા", "खाने के लिए आए", "Here for the food"],
];
export const FRAME_NAMES: Tri[] = [["ગુલાબી", "गुलाबी", "Rose"], ["શાહી", "शाही", "Royal"], ["ગલગોટા", "गेंदा", "Marigold"]];
export const STICKERS = ["👑", "🕶️", "💃", "🕺", "🥁", "🌼", "💖", "🪔", "😂", "🎉"];

export const MANTRAS: Tri[] = [
  ["શ્રી બ્રહ્માણી માતાય નમઃ", "श्री ब्रह्माणी माताय नमः", "Shri Brahmani Mataye Namah"],
  ["શ્રી પીઠડ માતાય નમઃ", "श्री पीठड माताय नमः", "Shri Pithad Mataye Namah"],
  ["શ્રી સિકોતર માતાય નમઃ", "श्री सिकोतर माताय नमः", "Shri Sikotar Mataye Namah"],
  ["શ્રી મેલડી માતાય નમઃ", "श्री मेलडी माताय नमः", "Shri Meldi Mataye Namah"],
  ["જય શ્રી ગોગા મહારાજ", "जय श्री गोगा महाराज", "Jai Shri Goga Maharaj"],
];

export type IconKey = "ganesh" | "gift" | "haldi" | "food" | "dhol" | "diya" | "horse" | "hands";
export type Ev = {
  day: 1 | 2; h: number; m: number; dur: number; icon: IconKey; color: string;
  t: Tri; x: Tri; loc?: string; more?: Tri[];
};
export const EVENTS: Ev[] = [
  { day: 1, h: 13, m: 0, dur: 60, icon: "ganesh", color: "#e07b24",
    t: ["ગણેશ સ્થાપના", "गणेश स्थापना", "Ganesh Sthapana"],
    x: ["વિઘ્નહર્તા ગણપતિજીની સ્થાપના સાથે પ્રસંગોનો શુભારંભ.", "विघ्नहर्ता गणपति जी की स्थापना से मंगल कार्यों का शुभारंभ।", "The celebrations begin by inviting Lord Ganesha, remover of obstacles."] },
  { day: 1, h: 14, m: 30, dur: 90, icon: "gift", color: "#a3123f",
    t: ["રૂડું મામેરૂ", "मामेरा रस्म", "Mameru"],
    x: ["મોસાળ પક્ષ તરફથી પ્રેમભર્યું મામેરૂ શોભાવશે.", "ननिहाल पक्ष की ओर से स्नेह भरा मामेरा।", "The maternal family arrives with gifts and blessings."],
    more: [
      ["નાની : જસીબેન દયારામભાઈ દરજી", "नानी : जसीबेन दयारामभाई दरजी", "Nani: Jasiben Dayarambhai Darji"],
      ["મામા : શૈલેષભાઈ દયારામભાઈ દરજી", "मामा : शैलेषभाई दयारामभाई दरजी", "Mama: Shaileshbhai Dayarambhai Darji"],
      ["મામા : કમલેશભાઈ દયારામભાઈ દરજી", "मामा : कमलेशभाई दयारामभाई दरजी", "Mama: Kamleshbhai Dayarambhai Darji"],
      ["(ઝીંઝુવાડા, હાલ ભાડજ - કલોલ)", "(झींझुवाडा, वर्तमान भाडज - कलोल)", "(Jhinjhuvada, now Bhadaj – Kalol)"],
    ] },
  { day: 1, h: 16, m: 30, dur: 90, icon: "haldi", color: "#e0a800",
    t: ["હલ્દી રસમ", "हल्दी रस्म", "Haldi"],
    x: ["પીઠીની પવિત્ર રસમ, હાસ્ય અને ઉમંગ સાથે.", "हल्दी की पावन रस्म, हँसी और उमंग के साथ।", "Turmeric, laughter and the first glow of the wedding."] },
  { day: 1, h: 19, m: 0, dur: 120, icon: "food", color: "#12805f",
    t: ["ભોજન સમારંભ", "भोजन समारोह", "Dinner"],
    x: ["સૌ સાથે મળીને પ્રેમભર્યું ભોજન.", "सब मिलकर प्रेम भरा भोजन।", "Dinner together with family and friends."] },
  { day: 1, h: 21, m: 30, dur: 150, icon: "dhol", color: "#d6336c",
    t: ["રાસ ગરબા", "रास गरबा", "Raas Garba"],
    x: ["ઢોલના તાલે રાસ-ગરબાની રમઝટ.", "ढोल की ताल पर रास-गरबा की धूम।", "Dandiya and garba to the beat of the dhol."] },
  { day: 2, h: 8, m: 30, dur: 120, icon: "diya", color: "#e07b24",
    t: ["ગ્રહશાંતિ", "ग्रहशांति", "Grah Shanti"],
    x: ["નવગ્રહ પૂજન સાથે લગ્નદિનની શુભ શરૂઆત.", "नवग्रह पूजन से विवाह दिवस की शुभ शुरुआत।", "Prayers to the nine planets for a blessed start to the wedding day."] },
  { day: 2, h: 15, m: 0, dur: 120, icon: "horse", color: "#6f42c1", loc: "New Chandkheda, Ahmedabad",
    t: ["જાન પ્રસ્થાન", "बारात प्रस्थान", "Jaan Prasthan"],
    x: ["ન્યૂ ચાંદખેડાથી નીકળી ભાડજ જશે.", "न्यू चांदखेडा से निकलकर भाडज जाएगी।", "The baraat leaves New Chandkheda for Bhadaj."] },
  { day: 2, h: 18, m: 30, dur: 150, icon: "hands", color: "#a3123f", loc: "Navrang Party Plot, Supercity Road, Bhadaj, Ahmedabad",
    t: ["હસ્ત મેળાપ", "हस्त मिलाप", "Hasta Melap"],
    x: ["નવરંગ પાર્ટી પ્લોટ ખાતે વર-કન્યાના હસ્તમેળાપની પાવન ઘડી.", "नवरंग पार्टी प्लॉट में वर-वधू के हस्त मिलाप की पावन घड़ी।", "The sacred joining of hands at Navrang Party Plot."] },
];
export const evStart = (e: Ev) => new Date(Date.UTC(2027, 0, 22 + e.day, e.h, e.m) - 330 * 60000);

export const DAYS: Record<1 | 2, { tab: Tri; full: Tri }> = {
  1: { tab: ["શનિવાર · ૨૩", "शनिवार · २३", "Sat · 23 Jan"],
       full: ["સંવત ૨૦૮૩, પોષ વદ ૧ · શનિવાર, ૨૩-૦૧-૨૦૨૭", "संवत २०८३, पौष वद १ · शनिवार, २३-०१-२०२७", "Vikram Samvat 2083, Posh Vad 1 · Saturday, 23 January 2027"] },
  2: { tab: ["રવિવાર · ૨૪", "रविवार · २४", "Sun · 24 Jan"],
       full: ["સંવત ૨૦૮૩, પોષ વદ ૨ · રવિવાર, ૨૪-૦૧-૨૦૨૭", "संवत २०८३, पौष वद २ · रविवार, २४-०१-२०२७", "Vikram Samvat 2083, Posh Vad 2 · Sunday, 24 January 2027"] },
};

export function fmtTime(h: number, m: number, l: Lang) {
  const h12 = h % 12 || 12, mm = String(m).padStart(2, "0");
  if (l === "en") return `${h12}:${mm} ${h < 12 ? "AM" : "PM"}`;
  const per = h < 12 ? 0 : h < 16 ? 1 : h < 21 ? 2 : 3;
  const P = { gu: ["સવારે", "બપોરે", "સાંજે", "રાત્રે"], hi: ["सुबह", "दोपहर", "शाम", "रात"] }[l][per];
  return `${P} ${toDigits(h12, l)}:${toDigits(mm, l)} ${l === "gu" ? "કલાકે" : "बजे"}`;
}

export function gcalUrl(title: string, start: Date, mins: number, loc = "", details = "") {
  const f = (t: Date) => t.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const end = new Date(start.getTime() + mins * 60000);
  const p = new URLSearchParams({ action: "TEMPLATE", text: title, dates: `${f(start)}/${f(end)}`, details, location: loc, ctz: "Asia/Kolkata" });
  return "https://calendar.google.com/calendar/render?" + p.toString();
}

const SUR: Tri = [" સુથાર", " सुथार", " Suthar"];
const withSur = (r: Tri): Tri => [r[0] + SUR[0], r[1] + SUR[1], r[2] + SUR[2]];
export const FAMILY_A: Tri[] = ([
  ["સ્વ. લલ્લુભાઈ જેઠાભાઈ", "स्व. लल्लुभाई जेठाभाई", "Late Lallubhai Jethabhai"],
  ["મહેશભાઈ લલ્લુભાઈ", "महेशभाई लल्लुभाई", "Maheshbhai Lallubhai"],
  ["અનિલભાઈ જેસંગભાઈ", "अनिलभाई जेसंगभाई", "Anilbhai Jesangbhai"],
  ["સુરેશભાઈ જેસંગભાઈ", "सुरेशभाई जेसंगभाई", "Sureshbhai Jesangbhai"],
  ["મુકેશભાઈ રામભાઈ", "मुकेशभाई रामभाई", "Mukeshbhai Ramabhai"],
  ["અલ્પેશભાઈ ગણપતભાઈ", "अल्पेशभाई गणपतभाई", "Alpeshbhai Ganpatbhai"],
  ["બીપીનભાઈ ગણપતભાઈ", "बिपिनभाई गणपतभाई", "Bipinbhai Ganpatbhai"],
  ["અરવિંદભાઈ ગણપતભાઈ", "अरविंदभाई गणपतभाई", "Arvindbhai Ganpatbhai"],
  ["રોનક સુરેશભાઈ", "रौनक सुरेशभाई", "Ronak Sureshbhai"],
  ["વિશાલ મુકેશભાઈ", "विशाल मुकेशभाई", "Vishal Mukeshbhai"],
  ["અભિ મહેશભાઈ", "अभि महेशभाई", "Abhi Maheshbhai"],
  ["દેવ વિષ્ણુભાઈ", "देव विष्णुभाई", "Dev Vishnubhai"],
  ["ઓમ મુકેશભાઈ", "ओम मुकेशभाई", "Om Mukeshbhai"],
  ["હિમેશ સુરેશભાઈ", "हिमेश सुरेशभाई", "Himesh Sureshbhai"],
  ["જય અનિલભાઈ", "जय अनिलभाई", "Jay Anilbhai"],
] as Tri[]).map(withSur);
export const FAMILY_B: Tri[] = ([
  ["સ્વ. મંગુબેન લલ્લુભાઈ", "स्व. मंगुबेन लल्लुभाई", "Late Manguben Lallubhai"],
  ["ગં.સ્વ. ઝબુબેન લલ્લુભાઈ", "गं.स्व. झबुबेन लल्लुभाई", "G.S. Jhabuben Lallubhai"],
  ["ગં.સ્વ. તારાબેન જેસંગભાઈ", "गं.स्व. ताराबेन जेसंगभाई", "G.S. Taraben Jesangbhai"],
  ["ગં.સ્વ. ગોદાવરીબેન રામભાઈ", "गं.स्व. गोदावरीबेन रामभाई", "G.S. Godavariben Ramabhai"],
  ["ગં.સ્વ. તારાબેન ગણપતભાઈ", "गं.स्व. ताराबेन गणपतभाई", "G.S. Taraben Ganpatbhai"],
  ["અ.સૌ. ભાવનાબેન રીટાબેન", "अ.सौ. भावनाबेन रीटाबेन", "Smt. Bhavnaben Ritaben"],
  ["અ.સૌ. રીટાબેન અનિલકુમાર", "अ.सौ. रीटाबेन अनिलकुमार", "Smt. Ritaben Anilkumar"],
  ["અ.સૌ. દક્ષાબેન સુરેશભાઈ", "अ.सौ. दक्षाबेन सुरेशभाई", "Smt. Dakshaben Sureshbhai"],
  ["અ.સૌ. ગીરજાબેન મુકેશભાઈ", "अ.सौ. गीरजाबेन मुकेशभाई", "Smt. Girjaben Mukeshbhai"],
  ["અ.સૌ. પારુલબેન બીપીનભાઈ", "अ.सौ. पारुलबेन बिपिनभाई", "Smt. Parulben Bipinbhai"],
  ["અ.સૌ. નિકીતાબેન અરવિંદભાઈ", "अ.सौ. निकीताबेन अरविंदभाई", "Smt. Nikitaben Arvindbhai"],
  ["કુમારી પલક અનિલભાઈ", "कुमारी पलक अनिलभाई", "Kum. Palak Anilbhai"],
  ["કુમારી રીયા મહેશભાઈ", "कुमारी रिया महेशभाई", "Kum. Riya Maheshbhai"],
] as Tri[]).map(withSur);

export const VERSE: Tri[] = [
  ["સમયની ઘડી છે ન્યારી, કુદરતની કૃપા છે પ્યારી;", "समय की घड़ी है न्यारी, कुदरत की कृपा है प्यारी;", "The hour has come, by nature's loving grace;"],
  ["અતિ આનંદ છે અમોને, રાહ જોઈ રહ્યા છીએ તમારી;", "बहुत आनंद है हमें, राह देख रहे हैं तुम्हारी;", "we're overjoyed, and can't wait to see your face;"],
  ["તો કરો મારા ભાઈના લગ્નમાં આવવાની તૈયારી!", "तो कर लो मेरे भाई की शादी में आने की तैयारी!", "so get ready for my brother's wedding day!"],
];
export const KIDS: Tri[] = [
  ["ધ્રુવ", "ध्रुव", "Dhruv"], ["ચકુ", "चकु", "Chaku"], ["ક્રિશ", "क्रिश", "Krish"],
  ["કૃપા", "कृपा", "Krupa"], ["રુદ્ર", "रुद्र", "Rudra"], ["દિયા", "दिया", "Diya"],
];

export const QUESTIONS: Tri[] = [
  ["બેટા, પગાર કેટલો?", "बेटा, सैलरी कितनी है?", "Beta, what's your salary?"],
  ["સારા સમાચાર ક્યારે?", "खुशखबरी कब दे रहे हो?", "When's the good news?"],
  ["તું તો જાડો થઈ ગયો!", "तुम तो मोटे हो गए!", "You've put on weight!"],
  ["સગાઈમાં કેમ ના બોલાવ્યા?", "सगाई में क्यों नहीं बुलाया?", "Why weren't we at the engagement?"],
  ["અમારા જમાનામાં તો…", "हमारे ज़माने में तो…", "In our time, weddings were…"],
  ["હવે તારો વારો!", "अब तुम्हारी बारी!", "Your turn next!"],
  ["છોકરો IT માં છે?", "लड़का IT में है?", "Is the boy in IT?"],
  ["મીઠાઈનું બોક્સ ક્યાં?", "मिठाई का डिब्बा कहाँ?", "Where's our sweet box?"],
  ["ફોટામાં અમે કેમ નથી?", "फ़ोटो में हम क्यों नहीं?", "Why aren't we in the photo?"],
  ["જમવાનું ક્યારે છે?", "खाना कब लगेगा?", "When is dinner served?"],
];
export const SHIELD_RESULT: Tri[] = [
  ["આ વખતે માસી જીતી ગયાં. લગ્ન પહેલાં પ્રેક્ટિસ કરો!", "इस बार मौसी जीत गईं। शादी से पहले प्रैक्टिस कीजिए!", "Aunty wins this round. Practise before the wedding!"],
  ["સારું બચ્યા! રિસેપ્શનમાં ટકી જશો.", "बढ़िया बचाव! रिसेप्शन में टिक जाएँगे।", "Nice dodging. You'll survive the reception."],
  ["લેજન્ડ! એક પણ 'બેટા, હવે શું?' પહોંચ્યો નહીં!", "लेजेंड! एक भी 'बेटा, आगे क्या?' नहीं पहुँचा!", "Legend! Not one 'beta, what next?' got through."],
];

export const GUEST_TYPES: Tri[] = [
  ["ડાન્સ ફ્લોરના ચેમ્પિયન: રાસ ગરબામાં પહેલા આવો, છેલ્લે જાઓ.", "डांस फ़्लोर चैंपियन: रास गरबा में सबसे पहले, सबसे आख़िर तक।", "The Dance-Floor Champion: first in, last out at Raas Garba."],
  ["ભોજન નિરીક્ષક: દરેક કાઉન્ટર બે વાર ચાખ્યું છે.", "भोजन निरीक्षक: हर काउंटर दो बार चखा है।", "The Food Inspector: every counter, tasted twice."],
  ["ફોટો ડિરેક્ટર: 'એક વધુ, આ વખતે કેન્ડિડ!'", "फ़ोटो डायरेक्टर: 'एक और, इस बार कैंडिड!'", "The Photo Director: 'One more, this time candid!'"],
  ["સલાહ નિષ્ણાત: બધા માટે લગ્નની ટિપ્સ તૈયાર.", "सलाह विशेषज्ञ: सबके लिए शादी के टिप्स तैयार।", "The Advice Expert: has marriage tips for everyone."],
  ["જૂતા ચોર: જૂતા છુપાઈના મુખ્ય આયોજક.", "जूता चोर: जूता छुपाई के मुख्य योजनाकार।", "The Shoe Snatcher: chief planner of Joota Chupai."],
  ["ભાવુક મહેમાન: વિદાયમાં, હલ્દીમાં ને જમણમાં પણ રડે.", "भावुक मेहमान: विदाई में, हल्दी में और खाने पर भी रो पड़ें।", "The Emotional One: cries at the vidaai, the Haldi and the dessert."],
  ["સમયના પાક્કા: કંકોત્રીમાં લખેલા સમયે જ પહોંચે. દુર્લભ પ્રજાતિ!", "समय के पक्के: कार्ड पर लिखे समय पर पहुँचने वाली दुर्लभ प्रजाति!", "The Punctual One: arrives at the printed time. A rare species!"],
  ["જાનના ડાન્સર: ઘોડા આગળ ૩ કિમી નાચશે.", "बारात डांसर: घोड़ी के आगे ३ किमी नाचेंगे।", "The Baraat Dancer: will dance 3 km in front of the horse."],
];

export const NO_LINES: Tri[] = [
  ["આવી નહીં શકીએ", "नहीं आ पाएँगे", "Sorry, can't make it"],
  ["પાક્કું?", "पक्का?", "Are you sure?"],
  ["રાસ ગરબા છે હોં!", "रास गरबा है!", "There's Raas Garba!"],
  ["અને જમણ પણ!", "और खाना भी!", "And dinner!"],
  ["મમ્મી નારાજ થશે…", "मम्मी नाराज़ होंगी…", "Mummy will be upset…"],
  ["સારું, અમે સમજીએ છીએ", "ठीक है, हम समझते हैं", "OK fine, we understand"],
];

export const BLESSINGS: Tri[] = [
  ["સુખી દાંપત્ય જીવનની હાર્દિક શુભકામના!", "सुखी दांपत्य जीवन की हार्दिक शुभकामनाएँ!", "Wishing you a lifetime of love and happiness!"],
  ["ભગવાન આપની જોડી સદા સલામત રાખે.", "भगवान आपकी जोड़ी सदा सलामत रखे।", "May God keep your pair blessed forever."],
  ["સાત ફેરા, સાત જનમનો સાથ.", "सात फेरे, सात जन्मों का साथ।", "Seven vows, a bond for seven lifetimes."],
];

export function rsvpMessage(l: Lang, name: string, n: number, d1: boolean, d2: boolean, msg: string, yes: boolean) {
  const who = name.trim() || "…";
  const days = { gu: ["૨૩ જાન્યુ. (શનિ)", "૨૪ જાન્યુ. (રવિ)", " અને ", "ના રોજ"], hi: ["२३ जनवरी (शनि)", "२४ जनवरी (रवि)", " और ", "को"], en: ["on Sat 23 Jan", "on Sun 24 Jan", " and ", ""] }[l];
  const sel = [d1 && days[0], d2 && days[1]].filter(Boolean).join(days[2]);
  const dayText = sel ? (days[3] ? `${sel} ${days[3]}` : sel) : "";
  const b = msg.trim();
  const tail = { gu: b ? `\n\nશુભેચ્છા: ${b}` : "", hi: b ? `\n\nशुभकामना: ${b}` : "", en: b ? `\n\nBlessing: ${b}` : "" }[l];
  if (!yes) {
    return {
      gu: `નમસ્તે! હું ${who}.\nક્ષમા કરશો, અમે લગ્નમાં હાજર રહી શકીશું નહીં, પણ ચિરાગ અને આશ્વિકાને હૃદયપૂર્વક આશીર્વાદ.`,
      hi: `नमस्ते! मैं ${who}.\nक्षमा करें, हम विवाह में उपस्थित नहीं रह पाएँगे, पर चिराग और आश्विका को हार्दिक आशीर्वाद।`,
      en: `Namaste! This is ${who}.\nSorry, we won't be able to attend, but our heartfelt blessings to Chirag & Aashvika.`,
    }[l] + tail;
  }
  return {
    gu: `નમસ્તે! હું ${who}.\nચિરાગ અને આશ્વિકાના લગ્નમાં અમે ${toDigits(n, l)} સભ્યો ${dayText} હાજર રહીશું.`,
    hi: `नमस्ते! मैं ${who}.\nचिराग और आश्विका के विवाह में हम ${toDigits(n, l)} सदस्य ${dayText} उपस्थित रहेंगे।`,
    en: `Namaste! This is ${who}.\n${n} of us will attend Chirag & Aashvika's wedding ${dayText}.`,
  }[l].replace(/  +/g, " ") + tail;
}
