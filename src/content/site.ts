// Site copy. Wording follows the institution's brief; anything not yet confirmed by
// management is left out here and shown in the UI as a "to be confirmed" placeholder.

export const HERO = {
  headline: "Learn, Grow and Strengthen Your Deen",
  support:
    "Lover of Deen Institution Online aims to make Islamic learning more accessible through educational programmes, practical guidance and useful learning resources. Explore our programmes or get in touch to learn more.",
  footer:
    "Lover of Deen Institution Online — supporting accessible Islamic learning through programmes, resources and community service.",
};

export const VALUES = [
  {
    title: "Sincerity",
    text: "Teaching and learning for the sake of Allah, with honesty in everything we share.",
  },
  {
    title: "Knowledge",
    text: "Careful, structured Islamic learning guided by teachers and scholars.",
  },
  { title: "Service", text: "Supporting learners, families and the wider community." },
  { title: "Respect", text: "A welcoming, dignified environment for every learner." },
  { title: "Accessibility", text: "Making learning easy to reach, online and in plain language." },
  { title: "Trust", text: "Accurate information, privacy and care in how we work." },
];

export type Programme = {
  slug: string;
  title: string;
  category: string;
  summary: string;
  learn: string[];
  history: string;
  note?: string;
};

export const PROGRAMMES: Programme[] = [
  {
    slug: "tajweed-and-nazirah",
    title: "Tajweed and Nazirah Course",
    category: "Qur’an and Islamic Learning",
    summary: "Qur’an recitation and Tajweed learning, with guided Nazirah (reading) practice.",
    learn: [
      "Reading the Qur’an with attention to correct pronunciation",
      "Core Tajweed rules introduced step by step",
      "Guided Nazirah practice with a teacher",
    ],
    history: "Previously delivered as online batches running for 30 days, with 30+ students.",
  },
  {
    slug: "quran-with-translation",
    title: "Qur’an Learning with Translation",
    category: "Qur’an and Islamic Learning",
    summary: "Reading the Qur’an alongside its translation to build understanding of its meaning.",
    learn: [
      "Reading selected portions with translation",
      "Building familiarity with meaning alongside recitation",
    ],
    history: "Previously delivered as a two-month programme with 15+ students.",
  },
  {
    slug: "juz-30-memorisation",
    title: "Juz 30 Memorisation Programme",
    category: "Qur’an and Islamic Learning",
    summary:
      "A structured programme supporting learners in memorising the thirtieth Juz of the Qur’an.",
    learn: ["Steady, paced memorisation of Juz 30", "Regular revision with teacher support"],
    history: "Previously delivered as a six-month programme with 20+ students.",
  },
  {
    slug: "namaz-training",
    title: "Namaz Training Programme",
    category: "Salah and Practical Islamic Education",
    summary: "Practical learning about prayer, including daily Salah guidance sessions.",
    learn: [
      "Practical guidance on performing Salah",
      "Support with building a daily prayer routine",
    ],
    history:
      "Delivered over a one-year period, alongside one-month Daily Salah Guidance Sessions and school-based training conducted in schools over two years.",
  },
  {
    slug: "lover-of-deen-course",
    title: "Lover of Deen Course",
    category: "Qur’an and Islamic Learning",
    summary: "The institution’s own foundational Islamic learning course.",
    learn: [],
    history: "Previously delivered as a four-month course with 10+ students.",
  },
  {
    slug: "seerat-un-nabi-workshop",
    title: "Seerat-un-Nabi ﷺ Workshop",
    category: "Workshops and Special Programmes",
    summary: "A workshop exploring the life of the Prophet ﷺ.",
    learn: [],
    history: "Previously delivered as a three-day programme.",
  },
  {
    slug: "nikah-course",
    title: "Nikah Course",
    category: "Workshops and Special Programmes",
    summary: "Educational guidance about Nikah and related learning.",
    learn: [],
    history: "",
    note: "This course is educational. It does not provide legal advice, counselling or religious rulings.",
  },
];

export const ACTIVITIES = [
  {
    title: "Qur’an and Islamic Learning",
    items: [
      ["Tajweed and Nazirah Courses", "Online batches running for 30 days, with 30+ students."],
      ["Qur’an Learning with Translation", "A two-month programme with 15+ students."],
      ["Juz 30 Memorisation Programme", "A six-month programme with 20+ students."],
      ["Lover of Deen Course", "A four-month course with 10+ students."],
    ],
  },
  {
    title: "Salah and Practical Islamic Education",
    items: [
      [
        "Daily Salah Guidance Sessions",
        "A one-month programme supporting learners with practical guidance.",
      ],
      ["Namaz Training Programme", "Delivered over a one-year period."],
      ["School-Based Namaz Training", "Training courses conducted in schools over two years."],
    ],
  },
  {
    title: "Workshops and Special Programmes",
    items: [
      ["Seerat-un-Nabi ﷺ Workshop", "A three-day programme."],
      ["Basic Islamic Workshops", "Sessions delivered with teachers and Islamic scholars."],
      ["Ramadan Programmes", "Special programmes conducted with respected Ulama."],
      [
        "Lifestyle Workshops",
        "Sessions exploring everyday life through guidance from Islamic scholars.",
      ],
      ["Online Workshops", "Regular educational workshops delivered online."],
      ["Dars Programmes", "Islamic lessons shared through Instagram."],
    ],
  },
  {
    title: "Community Engagement and Digital Dawah",
    items: [
      ["Daily Islamic Awareness Posts", "Content shared on social media over a two-year period."],
      [
        "Islamic Questions and Answers Groups",
        "Community learning and discussion groups active for approximately one to one-and-a-half years, with 100+ participants.",
      ],
    ],
  },
] as const;

export type Post = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  body: string[];
};

// Draft posts built only from the brief; dates and authors are added once approved.
export const POSTS: Post[] = [
  {
    slug: "five-years-of-service",
    title: "Five years of service, Alhamdulillah",
    category: "Announcements",
    excerpt: "A look back at five years of courses, workshops and online awareness programmes.",
    body: [
      "Lover of Deen Institution Online has been serving the community for five years, Alhamdulillah.",
      "During this time, the institution has delivered Islamic courses, workshops, educational activities and online awareness programmes. The institution reports that it has reached and educated more than 1,000 students through its activities.",
      "These have included Tajweed and Nazirah courses, Qur’an learning with translation, a Juz 30 memorisation programme, Namaz training, the Seerat-un-Nabi ﷺ workshop, Ramadan programmes and regular online workshops.",
    ],
  },
  {
    slug: "enquire-about-upcoming-courses",
    title: "Enquire about upcoming courses",
    category: "Programmes",
    excerpt: "New batches are announced once confirmed. Here is how to ask about the next one.",
    body: [
      "Many of the programmes listed on this website have been delivered in earlier batches. New dates are published only once a batch has been confirmed.",
      "If you would like to join a future course, send us a message through the Contact page and choose “Programme enquiry”. Tell us which course you are interested in and we will share details when they are available.",
    ],
  },
  {
    slug: "our-new-online-home",
    title: "Welcome to our new online home",
    category: "News",
    excerpt: "This website brings our programmes, resources and updates together in one place.",
    body: [
      "This website is the institution’s main online home: a clear, respectful and welcoming place for learners, parents, families, supporters, volunteers and community members.",
      "Here you can read about who we are, explore our programmes and activities, find learning resources as they are published, and get in touch with the team.",
    ],
  },
];

export const RESOURCES = [
  { title: "Tajweed learning materials", category: "Qur’an" },
  { title: "Salah guidance notes", category: "Salah" },
  { title: "Workshop notes and summaries", category: "Workshops" },
];
