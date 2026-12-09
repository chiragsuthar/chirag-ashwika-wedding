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
} as const satisfies Record<string, Tri>;
