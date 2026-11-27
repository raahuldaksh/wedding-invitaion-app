export type Language = "en" | "hi";

export interface BilingualText {
  en: string;
  hi: string;
}

export interface WeddingEvent {
  slug: string;
  id: string;
  name: BilingualText;
  subtitle: BilingualText;
  welcomeSentence: BilingualText;
  sher: {
    hi: string;
    en: string;
  };
  description: BilingualText;
  dateIso: string | null;
  printedDate: string;
  weekday: BilingualText | null;
  timeSummary: BilingualText | null;
  scheduleItems: Array<{
    label: BilingualText;
    time: BilingualText;
  }>;
  venue: {
    name: BilingualText;
    address: BilingualText;
    mapUrl: string;
    note?: BilingualText;
  } | null;
  status: "confirmed" | "awaiting_confirmation";
  calendarDurationMinutes: number | null;
  accentMotif: "kalash" | "matkor" | "haldi" | "mandap";
}

export const WEDDING_TIMEZONE = "Asia/Kolkata";
export const WEDDING_MAIN_DATE_ISO = "2026-12-10T00:00:00+05:30";

export const WEDDING_CONTENT = {
  invocation: {
    hi: "श्री गणेशाय नमः",
    en: "Shri Ganeshaya Namah",
  },
  heading: {
    hi: "शुभ विवाह",
    en: "Shubh Vivah",
  },
  salutation: {
    hi: "प्रतिष्ठा में, श्रीमती/श्रीमान",
    en: "To, Smt. / Shri",
  },
  envelopeDate: {
    hi: "10.12.2026 (गुरुवार)",
    en: "10.12.2026 (Thursday)",
  },
  couple: {
    line: {
      hi: "Abhishek संग Divya",
      en: "Abhishek weds Divya",
    },
    groom: {
      name: {
        en: "Abhishek Kumar",
        hi: "आयुष्मान अभिषेक कुमार",
      },
      relation: {
        en: "Second Son",
        hi: "द्वितीय सुपुत्र",
      },
      parents: {
        en: "Satyendra Prasad & Suchita Devi",
        hi: "सत्येन्द्र प्रसाद एवं सुचिता देवी",
      },
      address: {
        en: "Navneet Nagar Colony, Kamaldah Path, Mehdiganj, Patna-7",
        hi: "नवनीत नगर कॉलोनी, कमलदह पथ, मेहदीगंज, पटना-7",
      },
    },
    bride: {
      name: {
        en: "Divya Bharti",
        hi: "आयुष्मती दिव्या भारती",
      },
      relation: {
        en: "First Daughter",
        hi: "प्रथम सुपुत्री",
      },
      parents: {
        en: "Munna Prasad & Pinki Devi",
        hi: "मुन्ना प्रसाद एवं पिंकी देवी",
      },
      address: {
        en: "Mujafara, Islampur, Nalanda, Bihar",
        hi: "मुजफ्फरा, इस्लामपुर, नालंदा, बिहार",
      },
    },
  },
  locations: {
    groomResidence: {
      name: {
        en: "Groom's Residence",
        hi: "वर निवास",
      },
      address: {
        en: "Navneet Nagar Colony, Kamaldah Path, Mehdiganj, Patna, Bihar – 800007, India",
        hi: "नवनीत नगर कॉलोनी, कमलदह पथ, मेहदीगंज, पटना, बिहार – 800007, भारत",
      },
      lat: 25.590695,
      lng: 85.20663,
      coordinates: "25.590695, 85.206630",
      mapUrl: "https://www.google.com/maps?q=25.590695,85.206630",
      note: {
        en: "Confirmed coordinates",
        hi: "पुष्ट मानचित्र निर्देशांक",
      },
    },
    venue: {
      name: {
        en: "Sangeeta Banquet Hall",
        hi: "संगीता बैंक्वेट हॉल",
      },
      address: {
        en: "Near Deepnagar Mor, Akhilesh Nagar Chauraha, Kamaldah Path, Mehdiganj, Patna City, Bihar, India.",
        hi: "दीपनगर मोड़ के पास, अखिलेश नगर चौराहा, कमलदह पथ, मेहदीगंज, पटना सिटी, बिहार, भारत।",
      },
      lat: 25.5942993,
      lng: 85.2039218,
      coordinates: "25.5942993, 85.2039218",
      dms: '25°35\'39.5"N, 85°12\'14.1"E',
      mapUrl: "https://www.google.com/maps/place/25.5942993,85.2039218",
      originalMapUrl: "https://maps.app.goo.gl/fothJmGZ7DZNgQjc6",
      note: {
        en: "Confirmed coordinates",
        hi: "पुष्ट मानचित्र निर्देशांक",
      },
    },
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&origin=25.590695,85.206630&destination=25.5942993,85.2039218&travelmode=driving",
  },
  processionNote: {
    en: "Barat departs the groom's residence at 6:00 PM on 10 December 2026 by private vehicle for Sangeeta Banquet Hall.",
    hi: "बारात 10 दिसम्बर 2026 को सायं 6:00 बजे वर निवास से निजी वाहन द्वारा संगीता बैंक्वेट हॉल के लिए प्रस्थान करेगी।",
  },
  family: {
    sender: {
      name: {
        en: "Satyendra Prasad",
        hi: "सत्येन्द्र प्रसाद",
      },
      address: {
        en: "Navneet Nagar Colony, Kamaldah Path, Mehdiganj, Patna-800007",
        hi: "नवनीत नगर कॉलोनी, कमलदह पथ, मेहदीगंज, पटना-800007",
      },
    },
    wellWishers: [
      { en: "Satyendra Prasad", hi: "सत्येन्द्र प्रसाद" },
      { en: "Upendra Prasad", hi: "उपेन्द्र प्रसाद" },
      { en: "Pammi Devi", hi: "पम्मी देवी" },
    ],
    darshanabhilashi: {
      en: "Jitendra Ku., Karan, Dheeraj, Anil Pr., Jitendra Pr., Sonu Pr., Sanskar, Adarsh, Surya, Piyush, and entire family",
      hi: "जितेन्द्र कु., करण, धीरज, अनिल प्र., जितेन्द्र प्र., सोनू प्र., संस्कार, आदर्श, सूर्य, पीयूष एवं समस्त परिवार",
    },
  },
  events: [
    {
      slug: "dhanbatti",
      id: "dhanbatti",
      name: {
        en: "Dhanbatti",
        hi: "धनबट्टी",
      },
      subtitle: {
        en: "Pre-wedding auspicious ritual",
        hi: "मांगलिक पूर्व-विवाह अनुष्ठान",
      },
      welcomeSentence: {
        en: "We cordially invite you to join us in invoking divine blessings during the sacred Dhanbatti ceremony.",
        hi: "मांगलिक धनबट्टी अनुष्ठान में देवी-देवताओं के पावन आह्वान एवं आशीर्वाद हेतु आप सादर आमंत्रित हैं।",
      },
      sher: {
        hi: "मंगलगान से गूंज रहा हर कोना, खुशियों का आगाज़ है,\nआशीर्वाद से आपके सजता, हमारे घर का हर साज़ है।",
        en: "Every corner resonates with festive chants, marking a joyful start,\nYour blessings bring melody and grace to every beat of our heart.",
      },
      description: {
        en: "Dhanbatti marks the auspicious spiritual commencement of wedding rituals with traditional paddy blessings and ancestral prayers. Specific timings and location will be shared by the family once finalized.",
        hi: "धनबट्टी का पावन अनुष्ठान धान के दानों और मंगल मंत्रों से विवाह उत्सव का आध्यात्मिक शुभारंभ करता है। इसकी निश्चित तिथि, समय एवं स्थल की जानकारी परिवार द्वारा शीघ्र साझा की जाएगी।",
      },
      dateIso: null,
      printedDate: "XX-12-2026",
      weekday: null,
      timeSummary: {
        en: "XX hr XX min (Placeholder — schedule to be confirmed)",
        hi: "XX hr XX min (संकेतक — समय निर्धारण उपरांत साझा किया जाएगा)",
      },
      scheduleItems: [],
      venue: null,
      status: "awaiting_confirmation",
      calendarDurationMinutes: null,
      accentMotif: "kalash",
    },
    {
      slug: "matkor",
      id: "matkor",
      name: {
        en: "Matkor",
        hi: "मटकौर",
      },
      subtitle: {
        en: "Traditional ceremonial earth-blessing ritual",
        hi: "पारंपरिक मटकौर पूजन",
      },
      welcomeSentence: {
        en: "Step into the joy of age-old traditions as we gather for the sacred Matkor earth-worship ritual.",
        hi: "पारंपरिक रीति-रिवाजों और लोकगीतों के बीच पावन मटकौर पूजन में आपकी गरिमामयी उपस्थिति प्रार्थनीय है।",
      },
      sher: {
        hi: "माटी की सौंधी खुशबू में, गीतों का रस घोला है,\nसगे-संबंधियों के संग आज, उत्सव का रंग खोला है।",
        en: "In the sweet fragrance of sacred earth, folk melodies gently blend,\nWith family and cherished loved ones, joyous celebrations ascend.",
      },
      description: {
        en: "Matkor is an affectionate ritual where women worship Mother Earth and collect blessed soil for the wedding hearth. The family will share ceremony timings and venue details in due course.",
        hi: "मटकौर में मातृशक्ति द्वारा मंगल गीतों के साथ धरती पूजन कर पावन मिट्टी लाई जाती है। इस अनुष्ठान के निश्चित समय एवं स्थान की सूचना परिवार द्वारा यथासमय प्रेषित की जाएगी।",
      },
      dateIso: "2026-12-08",
      printedDate: "08-12-2026",
      weekday: {
        en: "Tuesday",
        hi: "मंगलवार",
      },
      timeSummary: {
        en: "Timing will be shared by the family later",
        hi: "समय विवरण परिवार द्वारा बाद में साझा किया जाएगा",
      },
      scheduleItems: [],
      venue: null,
      status: "confirmed",
      calendarDurationMinutes: null,
      accentMotif: "matkor",
    },
    {
      slug: "mandapachhadan-haldi-kalash",
      id: "mandapachhadan-haldi-kalash",
      name: {
        en: "Mandapachhadan & Haldi Kalash",
        hi: "मंडपाच्छादन एवं हल्दी कलश",
      },
      subtitle: {
        en: "Sacred mandap canopy & turmeric blessings",
        hi: "मंडप स्थापना एवं हल्दी कलश अनुष्ठान",
      },
      welcomeSentence: {
        en: "Come celebrate the joyous radiance of Haldi and the consecration of the sacred wedding mandap.",
        hi: "मंडप की पावन छांव और हल्दी की शुभ आभा के साथ प्रेम और आशीर्वाद के इस उत्सव में आपका स्वागत है।",
      },
      sher: {
        hi: "हल्दी का पीला रंग लाया, सुख-सौभाग्य का संदेश,\nप्रेम, उमंग और नेह से महके, वर-वधू का पावन देश।",
        en: "Golden turmeric brings tidings of auspicious grace and peace,\nMay love, joy, and lasting harmony in the couple's life increase.",
      },
      description: {
        en: "A vibrant day of sanctifying the mandap canopy followed by applying auspicious turmeric and holy kalash rituals. Specific timings and location will be communicated by the family.",
        hi: "मंडप की पवित्र स्थापना और हल्दी कलश के सुगंधित लेप का यह मांगलिक दिन नई शुरुआत का प्रतीक है। निश्चित समय एवं स्थल परिवार द्वारा बाद में बताया जाएगा।",
      },
      dateIso: "2026-12-09",
      printedDate: "09-12-2026",
      weekday: {
        en: "Wednesday",
        hi: "बुधवार",
      },
      timeSummary: {
        en: "Timing will be shared by the family later",
        hi: "समय विवरण परिवार द्वारा बाद में साझा किया जाएगा",
      },
      scheduleItems: [],
      venue: null,
      status: "confirmed",
      calendarDurationMinutes: null,
      accentMotif: "haldi",
    },
    {
      slug: "wedding",
      id: "wedding",
      name: {
        en: "Shubh Vivah & Var-Vadhu Swagat",
        hi: "शुभ विवाह एवं वर-वधू स्वागत",
      },
      subtitle: {
        en: "Wedding ceremony, Barat departure & Pratibhoj",
        hi: "पाणिग्रहण संस्कार, बारात प्रस्थान एवं प्रतिभोज",
      },
      welcomeSentence: {
        en: "With heartfelt warmth and affection, we welcome you to witness the sacred union and bestow your blessings.",
        hi: "वर-वधू के सात वचनों और पाणिग्रहण संस्कार के साक्षी बन नवदंपति को शुभाशीष प्रदान करने हेतु आप सादर आमंत्रित हैं।",
      },
      sher: {
        hi: "दो दिलों का पावन संगम, सात फेरों का यह बंधन,\nआपके स्नेहिल आशीष से, महक उठेगा यह जीवन।",
        en: "Two hearts unite in sacred vows, seven steps in devotion bound,\nWith your affectionate presence and blessings, their world with joy is crowned.",
      },
      description: {
        en: "The grand wedding ceremony featuring the joyous Barat procession departing from the groom's residence, followed by Var-Vadhu Swagat, Pratibhoj, and traditional Vedic marriage rites at Sangeeta Banquet Hall.",
        hi: "वर निवास से प्रस्थान करने वाली भव्य बारात, संगीता बैंक्वेट हॉल में वर-वधू स्वागत, प्रीतिभोज एवं वैदिक मन्त्रोच्चार के बीच पाणिग्रहण संस्कार का मुख्य वैवाहिक समारोह।",
      },
      dateIso: "2026-12-10",
      printedDate: "10-12-2026",
      weekday: {
        en: "Thursday",
        hi: "गुरुवार",
      },
      timeSummary: {
        en: "Barat 6:00 PM · Pratibhoj 7:00 PM onwards",
        hi: "बारात प्रस्थान सायं 6:00 बजे · प्रतिभोज सायं 7:00 बजे से",
      },
      scheduleItems: [
        {
          label: {
            en: "Barat Departure (from Groom's Residence by private vehicle to Sangeeta Banquet Hall)",
            hi: "बारात प्रस्थान (वर निवास से निजी वाहन द्वारा संगीता बैंक्वेट हॉल हेतु)",
          },
          time: {
            en: "6:00 PM",
            hi: "सायं 6:00 बजे",
          },
        },
        {
          label: {
            en: "Pratibhoj (Wedding Feast)",
            hi: "प्रतिभोज",
          },
          time: {
            en: "7:00 PM onwards",
            hi: "सायं 7:00 बजे से",
          },
        },
      ],
      venue: {
        name: {
          en: "Sangeeta Banquet Hall",
          hi: "संगीता बैंक्वेट हॉल",
        },
        address: {
          en: "Near Deepnagar Mor, Akhilesh Nagar Chauraha, Kamaldah Path, Mehdiganj, Patna City, Bihar, India.",
          hi: "दीपनगर मोड़ के पास, अखिलेश नगर चौराहा, कमलदह पथ, मेहदीगंज, पटना सिटी, बिहार, भारत।",
        },
        mapUrl: "https://www.google.com/maps/place/25.5942993,85.2039218",
        note: {
          en: "Confirmed coordinates: 25.5942993, 85.2039218",
          hi: "पुष्ट निर्देशांक: 25.5942993, 85.2039218",
        },
      },
      status: "confirmed",
      calendarDurationMinutes: 240,
      accentMotif: "mandap",
    },
  ] satisfies WeddingEvent[],
} as const;

export function getEventBySlug(slug: string): WeddingEvent | undefined {
  return WEDDING_CONTENT.events.find((event) => event.slug === slug);
}
