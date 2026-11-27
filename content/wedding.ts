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
      { en: "Pami / Pammi Devi", hi: "पम्मी देवी" },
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
      dateIso: null,
      printedDate: "......-12-2026",
      weekday: null,
      timeSummary: null,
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
      dateIso: "2026-12-08",
      printedDate: "08-12-2026",
      weekday: {
        en: "Tuesday",
        hi: "मंगलवार",
      },
      timeSummary: null,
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
      dateIso: "2026-12-09",
      printedDate: "09-12-2026",
      weekday: {
        en: "Wednesday",
        hi: "बुधवार",
      },
      timeSummary: null,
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
        en: "Wedding ceremony, Barat departure & Preeti Bhoj",
        hi: "पाणिग्रहण संस्कार, बारात प्रस्थान एवं प्रीतिभोज",
      },
      dateIso: "2026-12-10",
      printedDate: "10-12-2026",
      weekday: {
        en: "Thursday",
        hi: "गुरुवार",
      },
      timeSummary: {
        en: "Barat 6:00 PM · Preeti Bhoj 7:00 PM onwards",
        hi: "बारात प्रस्थान सायं 6:00 बजे · प्रीतिभोज सायं 7:00 बजे से",
      },
      scheduleItems: [
        {
          label: {
            en: "Barat Departure (from Groom's Residence by private vehicle)",
            hi: "बारात प्रस्थान (वर निवास से निजी वाहन द्वारा)",
          },
          time: {
            en: "6:00 PM",
            hi: "सायं 6:00 बजे",
          },
        },
        {
          label: {
            en: "Preeti Bhoj (Wedding Feast)",
            hi: "प्रीतिभोज",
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
