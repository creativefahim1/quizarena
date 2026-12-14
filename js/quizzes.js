// ============================================================================
// QuizArena Bilingual Question Bank (Bangla & English)
// Categories: job-gk, islamic, tech-english, fun-brain
// ============================================================================

window.QUIZ_CATEGORIES = [
  {
    id: "job-gk",
    icon: "🎓",
    color: "#6366f1",
    name: { bn: "চাকরি ও সাধারণ জ্ঞান", en: "Job Prep & GK" },
    desc: { bn: "বিসিএস, ব্যাংক ও আন্তর্জাতিক সাধারণ জ্ঞান", en: "BCS, Bank Prep & World GK" }
  },
  {
    id: "islamic",
    icon: "🌙",
    color: "#10b981",
    name: { bn: "ইসলামিক কুইজ", en: "Islamic Quiz" },
    desc: { bn: "কুরআন, সিরাত ও ইসলামের ইতিহাস", en: "Quran, Seerah & Islamic History" }
  },
  {
    id: "tech-english",
    icon: "💻",
    color: "#0ea5e9",
    name: { bn: "প্রোগ্রামিং ও ইংরেজি", en: "Tech & English" },
    desc: { bn: "কোডিং, কম্পিউটার ও ইংরেজি গ্রামার", en: "Coding, Tech & English Grammar" }
  },
  {
    id: "fun-brain",
    icon: "🧠",
    color: "#f59e0b",
    name: { bn: "মজার ও ব্রেন টিজার", en: "Fun & Brain IQ" },
    desc: { bn: "বুদ্ধির খেলা, খেলাধুলা ও ট্রেন্ডিং ট্রিভিয়া", en: "Logic Puzzles, Sports & Trivia" }
  }
];

window.QUIZZES = [
  {
    id: "bcs-bangladesh-gk",
    category: "job-gk",
    difficulty: "medium",
    featured: true,
    timePerQuestion: 30,
    title: {
      bn: "বিসিএস ও বাংলাদেশ বিষয়াবলি স্পেশাল",
      en: "BCS & Bangladesh Affairs Special"
    },
    description: {
      bn: "বাংলাদেশের সংবিধান, মুক্তিযুদ্ধ, ভৌগোলিক ও অর্থনৈতিক গুরুত্বপূর্ণ প্রশ্ন।",
      en: "Essential questions on Bangladesh Constitution, Liberation War, geography, and economy."
    },
    questions: [
      {
        q: {
          bn: "বাংলাদেশের সংবিধান কত তারিখে কার্যকর হয়?",
          en: "On which date did the Constitution of Bangladesh come into effect?"
        },
        options: {
          bn: ["৪ নভেম্বর ১৯৭২", "১৬ ডিসেম্বর ১৯৭২", "২৬ মার্চ ১৯৭২", "১০ জানুয়ারি ১৯৭৩"],
          en: ["4 November 1972", "16 December 1972", "26 March 1972", "10 January 1973"]
        },
        answer: 1,
        explanation: {
          bn: "১৯৭২ সালের ৪ নভেম্বর গণপরিষদে সংবিধান গৃহীত হয় এবং ১৬ ডিসেম্বর ১৯৭২ থেকে কার্যকর হয়।",
          en: "The Constitution was adopted on 4 November 1972 and came into effect on 16 December 1972."
        }
      },
      {
        q: {
          bn: "মুক্তিযুদ্ধে বাংলাদেশকে কয়টি সেক্টরে বিভক্ত করা হয়েছিল?",
          en: "Into how many sectors was Bangladesh divided during the 1971 Liberation War?"
        },
        options: {
          bn: ["৯টি", "১০টি", "১১টি", "১২টি"],
          en: ["9 sectors", "10 sectors", "11 sectors", "12 sectors"]
        },
        answer: 2,
        explanation: {
          bn: "মুক্তিযুদ্ধ পরিচালনার জন্য বাংলাদেশকে মোট ১১টি সেক্টরে ভাগ করা হয়েছিল; ১০ নম্বর সেক্টর ছিল নৌ-সেক্টর।",
          en: "Bangladesh was divided into 11 sectors during the Liberation War; Sector 10 was the naval sector."
        }
      },
      {
        q: {
          bn: "বাংলাদেশের দীর্ঘতম নদ বা নদী কোনটি?",
          en: "Which is the longest river in Bangladesh?"
        },
        options: {
          bn: ["পদ্মা", "যমুনা", "মেঘনা", "সুরমা"],
          en: ["Padma", "Jamuna", "Meghna", "Surma"]
        },
        answer: 2,
        explanation: {
          bn: "বাংলাদেশের অভ্যন্তরে প্রবাহিত নদীর মধ্যে সুরমা-মেঘনা নদীপ্রণালী দীর্ঘতম।",
          en: "The Surma-Meghna river system is the longest river system flowing through Bangladesh."
        }
      },
      {
        q: {
          bn: "বাংলাদেশের জাতীয় সংসদ ভবনের স্থপতি কে?",
          en: "Who was the architect of the National Parliament Building of Bangladesh?"
        },
        options: {
          bn: ["মাজহারুল ইসলাম", "লুই আই কান", "এফ আর খান", "হামিদুর রহমান"],
          en: ["Muzharul Islam", "Louis I. Kahn", "F. R. Khan", "Hamidur Rahman"]
        },
        answer: 1,
        explanation: {
          bn: "বিশ্ববিখ্যাত স্থপতি লুই আই কান (Louis Isadore Kahn) জাতীয় সংসদ ভবনের নকশা করেন।",
          en: "Renowned architect Louis I. Kahn designed the Jatiya Sangsad Bhaban in Dhaka."
        }
      },
      {
        q: {
          bn: "বাংলাদেশের কোন জেলায় সবচেয়ে বেশি চা বাগান রয়েছে?",
          en: "Which district in Bangladesh has the highest number of tea gardens?"
        },
        options: {
          bn: ["সিলেট", "হবিগঞ্জ", "মৌলভীবাজার", "পঞ্চগড়"],
          en: ["Sylhet", "Habiganj", "Moulvibazar", "Panchagarh"]
        },
        answer: 2,
        explanation: {
          bn: "মৌলভীবাজার জেলায় বাংলাদেশের সর্বাধিক (৯০টিরও বেশি) চা বাগান অবস্থিত।",
          en: "Moulvibazar district hosts the largest number of tea gardens in Bangladesh."
        }
      },
      {
        q: {
          bn: "পদ্মা সেতুর মূল দৈর্ঘ্য কত কিলোমিটার?",
          en: "What is the length of the main Padma Bridge?"
        },
        options: {
          bn: ["৫.১৫ কিমি", "৬.১৫ কিমি", "৬.৫০ কিমি", "৭.১৫ কিমি"],
          en: ["5.15 km", "6.15 km", "6.50 km", "7.15 km"]
        },
        answer: 1,
        explanation: {
          bn: "পদ্মা বহুমুখী সেতুর মূল দৈর্ঘ্য ৬.১৫ কিলোমিটার এবং প্রস্থ ১৮.১০ মিটার।",
          en: "The main structure of the Padma Multipurpose Bridge is 6.15 kilometers long."
        }
      },
      {
        q: {
          bn: "আয়তনে বাংলাদেশের বৃহত্তম জেলা কোনটি?",
          en: "Which is the largest district of Bangladesh by area?"
        },
        options: {
          bn: ["চট্টগ্রাম", "রাঙ্গামাটি", "বান্দরবান", "ময়মনসিংহ"],
          en: ["Chattogram", "Rangamati", "Bandarban", "Mymensingh"]
        },
        answer: 1,
        explanation: {
          bn: "আয়তনে বাংলাদেশের সবচেয়ে বড় জেলা রাঙ্গামাটি (প্রায় ৬,১১৬ বর্গকিলোমিটার)।",
          en: "Rangamati is the largest district in Bangladesh by land area (around 6,116 sq km)."
        }
      }
    ]
  },
  {
    id: "international-science-gk",
    category: "job-gk",
    difficulty: "medium",
    featured: false,
    timePerQuestion: 30,
    title: {
      bn: "আন্তর্জাতিক ও সাধারণ বিজ্ঞান কুইজ",
      en: "International & General Science GK"
    },
    description: {
      bn: "বিশ্ব সংস্থা, মহাকাশ, পদার্থবিজ্ঞান ও ভূগোলের বাছাইকৃত গুরুত্বপূর্ণ প্রশ্ন।",
      en: "Curated questions on global organizations, space, physics, and world geography."
    },
    questions: [
      {
        q: {
          bn: "জাতিসংঘের সদর দপ্তর কোথায় অবস্থিত?",
          en: "Where is the headquarters of the United Nations located?"
        },
        options: {
          bn: ["জেনেভা", "প্যারিস", "নিউ ইয়র্ক", "ভিয়েনা"],
          en: ["Geneva", "Paris", "New York", "Vienna"]
        },
        answer: 2,
        explanation: {
          bn: "জাতিসংঘের মূল সদর দপ্তর যুক্তরাষ্ট্রের নিউ ইয়র্ক শহরে অবস্থিত।",
          en: "The United Nations headquarters is located in New York City, USA."
        }
      },
      {
        q: {
          bn: "সৌরজগতের কোন গ্রহের উপগ্রহ সংখ্যা সবচেয়ে বেশি?",
          en: "Which planet in our solar system currently has the most known moons?"
        },
        options: {
          bn: ["বৃহস্পতি", "শনি", "ইউরেনাস", "নেপচুন"],
          en: ["Jupiter", "Saturn", "Uranus", "Neptune"]
        },
        answer: 1,
        explanation: {
          bn: "সাম্প্রতিক জ্যোতির্বিজ্ঞান পর্যবেক্ষণ অনুযায়ী শনি (Saturn) গ্রহের উপগ্রহ সংখ্যা সবচেয়ে বেশি।",
          en: "According to astronomical observations, Saturn holds the record for the most known moons."
        }
      },
      {
        q: {
          bn: "বায়ুমণ্ডলে কোন গ্যাসের পরিমাণ সবচেয়ে বেশি?",
          en: "Which gas makes up the largest percentage of Earth's atmosphere?"
        },
        options: {
          bn: ["অক্সিজেন", "কার্বন ডাই-অক্সাইড", "নাইট্রোজেন", "আর্গন"],
          en: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Argon"]
        },
        answer: 2,
        explanation: {
          bn: "পৃথিবীর বায়ুমণ্ডলের প্রায় ৭৮% হলো নাইট্রোজেন এবং প্রায় ২১% অক্সিজেন।",
          en: "Earth's atmosphere consists of about 78% nitrogen and 21% oxygen."
        }
      },
      {
        q: {
          bn: "মানবদেহের সবচেয়ে বড় অভ্যন্তরীণ অঙ্গ (গ্রন্থি) কোনটি?",
          en: "Which is the largest internal organ (and gland) in the human body?"
        },
        options: {
          bn: ["হৃৎপিণ্ড", "যকৃত (Liver)", "বৃক্ক (Kidney)", "অগ্ন্যাশয়"],
          en: ["Heart", "Liver", "Kidney", "Pancreas"]
        },
        answer: 1,
        explanation: {
          bn: "যকৃত বা লিভার মানবদেহের সবচেয়ে বড় অভ্যন্তরীণ অঙ্গ এবং সবচেয়ে বড় গ্রন্থি।",
          en: "The liver is both the largest internal organ and the largest gland in the human body."
        }
      },
      {
        q: {
          bn: "বিশ্বের গভীরতম মহাসাগরীয় খাত 'মারিয়ানা ট্রেঞ্চ' কোন মহাসাগরে অবস্থিত?",
          en: "In which ocean is the Mariana Trench, the deepest oceanic trench on Earth, located?"
        },
        options: {
          bn: ["আটলান্টিক মহাসাগর", "ভারত মহাসাগর", "প্রশান্ত মহাসাগর", "আর্কটিক মহাসাগর"],
          en: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"]
        },
        answer: 2,
        explanation: {
          bn: "মারিয়ানা ট্রেঞ্চ পশ্চিম প্রশান্ত মহাসাগরে অবস্থিত; এর গভীরতা প্রায় ১১ কিলোমিটার।",
          en: "The Mariana Trench lies in the western Pacific Ocean, reaching nearly 11 km deep."
        }
      },
      {
        q: {
          bn: "রক্ত জমাট বাঁধতে কোন ভিটামিন সাহায্য করে?",
          en: "Which vitamin is essential for blood clotting?"
        },
        options: {
          bn: ["ভিটামিন এ", "ভিটামিন সি", "ভিটামিন ডি", "ভিটামিন কে"],
          en: ["Vitamin A", "Vitamin C", "Vitamin D", "Vitamin K"]
        },
        answer: 3,
        explanation: {
          bn: "রক্ত তঞ্চন বা জমাট বাঁধার প্রক্রিয়ায় ভিটামিন কে (Vitamin K) গুরুত্বপূর্ণ ভূমিকা রাখে।",
          en: "Vitamin K plays a crucial role in synthesizing proteins needed for blood clotting."
        }
      }
    ]
  },
  {
    id: "islamic-quran-knowledge",
    category: "islamic",
    difficulty: "easy",
    featured: false,
    timePerQuestion: 30,
    title: {
      bn: "পবিত্র কুরআন ও নবী-রাসূল পরিচিতি",
      en: "Holy Quran & Prophets Knowledge"
    },
    description: {
      bn: "পবিত্র কুরআনের সূরা, নবী-রাসূলদের জীবনী এবং মৌলিক ইসলামিক জ্ঞানের কুইজ।",
      en: "Quiz on Surahs of the Holy Quran, stories of Prophets, and foundational Islamic knowledge."
    },
    questions: [
      {
        q: {
          bn: "পবিত্র কুরআনে মোট কয়টি সূরা রয়েছে?",
          en: "How many Surahs are there in the Holy Quran?"
        },
        options: {
          bn: ["১১০টি", "১১৪টি", "১২০টি", "১২৪টি"],
          en: ["110", "114", "120", "124"]
        },
        answer: 1,
        explanation: {
          bn: "পবিত্র কুরআনে ৩০টি পারা এবং মোট ১১৪টি সূরা রয়েছে।",
          en: "The Holy Quran contains 114 Surahs divided across 30 Juz (parts)."
        }
      },
      {
        q: {
          bn: "পবিত্র কুরআনের সবচেয়ে বড় সূরা কোনটি?",
          en: "Which is the longest Surah in the Holy Quran?"
        },
        options: {
          bn: ["সূরা ফাতিহা", "সূরা বাকারা", "সূরা আল-ইমরান", "সূরা ইয়াসিন"],
          en: ["Surah Al-Fatiha", "Surah Al-Baqarah", "Surah Aal-E-Imran", "Surah Yaseen"]
        },
        answer: 1,
        explanation: {
          bn: "সূরা আল-বাকারা কুরআনের সবচেয়ে দীর্ঘ সূরা, এতে ২৮৬টি আয়াত রয়েছে।",
          en: "Surah Al-Baqarah is the longest Surah in the Quran, consisting of 286 verses."
        }
      },
      {
        q: {
          bn: "কোন সূরাকে 'কুরআনের হৃদয়' বা কলব বলা হয়?",
          en: "Which Surah is commonly referred to as the 'Heart of the Quran'?"
        },
        options: {
          bn: ["সূরা আর-রহমান", "সূরা ইখলাস", "সূরা ইয়াসিন", "সূরা মুলক"],
          en: ["Surah Ar-Rahman", "Surah Al-Ikhlas", "Surah Yaseen", "Surah Al-Mulk"]
        },
        answer: 2,
        explanation: {
          bn: "সূরা ইয়াসিনকে পবিত্র কুরআনের হৃদয় হিসেবে অভিহিত করা হয়।",
          en: "Surah Yaseen is widely known in Islamic tradition as the Heart of the Quran."
        }
      },
      {
        q: {
          bn: "প্রথম নবী ও মানবজাতির আদি পিতা কে ছিলেন?",
          en: "Who was the first Prophet and first human being created by Allah?"
        },
        options: {
          bn: ["হযরত নূহ (আ.)", "হযরত আদম (আ.)", "হযরত ইব্রাহিম (আ.)", "হযরত ইদ্রিস (আ.)"],
          en: ["Prophet Nuh (AS)", "Prophet Adam (AS)", "Prophet Ibrahim (AS)", "Prophet Idris (AS)"]
        },
        answer: 1,
        explanation: {
          bn: "হযরত আদম (আ.) ছিলেন প্রথম মানুষ এবং পৃথিবীর প্রথম নবী।",
          en: "Prophet Adam (AS) was the first human being and the first Prophet."
        }
      },
      {
        q: {
          bn: "কুরআনের কোন সূরাটি 'বিসমিল্লাহ' ছাড়া শুরু হয়েছে?",
          en: "Which Surah in the Quran begins without 'Bismillah'?"
        },
        options: {
          bn: ["সূরা আনফাল", "সূরা আত-তাওবা", "সূরা ইউনুস", "সূরা নামল"],
          en: ["Surah Al-Anfal", "Surah At-Tawbah", "Surah Yunus", "Surah An-Naml"]
        },
        answer: 1,
        explanation: {
          bn: "সূরা আত-তাওবা (নবম সূরা) 'বিসমিল্লাহির রাহমানির রাহিম' ছাড়াই শুরু হয়েছে।",
          en: "Surah At-Tawbah (Chapter 9) is the only Surah that does not start with Bismillah."
        }
      },
      {
        q: {
          bn: "কোন ফেরেশতা নবী-রাসূলদের কাছে ওহী পৌঁছে দিতেন?",
          en: "Which angel was responsible for delivering revelations (Wahy) to the Prophets?"
        },
        options: {
          bn: ["হযরত মিকাইল (আ.)", "হযরত জিব্রাইল (আ.)", "হযরত ইসরাফিল (আ.)", "হযরত আজরাইল (আ.)"],
          en: ["Angel Mikail (AS)", "Angel Jibril (AS)", "Angel Israfil (AS)", "Angel Azrael (AS)"]
        },
        answer: 1,
        explanation: {
          bn: "হযরত জিব্রাইল (আ.) আল্লাহর পক্ষ থেকে ওহী বা প্রত্যাদেশ নবী-রাসূলদের কাছে নিয়ে আসতেন।",
          en: "Angel Jibril (Gabriel) delivered divine revelations from Allah to the Prophets."
        }
      }
    ]
  },
  {
    id: "islamic-seerah-history",
    category: "islamic",
    difficulty: "medium",
    featured: false,
    timePerQuestion: 30,
    title: {
      bn: "সিরাতুন নবী (সা.) ও ইসলামের ইতিহাস",
      en: "Seerah & Islamic History Quiz"
    },
    description: {
      bn: "মহানবী (সা.)-এর জীবনচরিত, সাহাবায়ে কেরাম ও ইসলামের সোনালি ইতিহাসের প্রশ্ন।",
      en: "Questions on the life of Prophet Muhammad (PBUH), the Companions, and early Islamic history."
    },
    questions: [
      {
        q: {
          bn: "মহানবী হযরত মুহাম্মদ (সা.) কোথায় জন্মগ্রহণ করেন?",
          en: "In which city was Prophet Muhammad (PBUH) born?"
        },
        options: {
          bn: ["মদিনা", "মক্কা", "তায়েফ", "জেরুজালেম"],
          en: ["Madinah", "Makkah", "Taif", "Jerusalem"]
        },
        answer: 1,
        explanation: {
          bn: "মহানবী হযরত মুহাম্মদ (সা.) ৫৭০ খ্রিস্টাব্দে মক্কা নগরীতে জন্মগ্রহণ করেন।",
          en: "Prophet Muhammad (PBUH) was born in Makkah in 570 CE."
        }
      },
      {
        q: {
          bn: "কোন গুহায় প্রথম পবিত্র কুরআনের ওহী নাযিল হয়েছিল?",
          en: "In which cave was the first revelation of the Quran received?"
        },
        options: {
          bn: ["সাওর গুহা", "হেরা গুহা", "উহুদ পাহাড়", "আরাফাত"],
          en: ["Cave of Thawr", "Cave of Hira", "Mount Uhud", "Mount Arafat"]
        },
        answer: 1,
        explanation: {
          bn: "জাবালে নূর পর্বতের হেরা গুহায় সূরা আলাকের প্রথম ৫টি আয়াত নাযিল হয়।",
          en: "The first five verses of Surah Al-Alaq were revealed in the Cave of Hira on Jabal al-Nour."
        }
      },
      {
        q: {
          bn: "ইসলামের প্রথম খলিফা কে ছিলেন?",
          en: "Who was the first Caliph (Khalifa) of Islam?"
        },
        options: {
          bn: ["হযরত ওমর (রা.)", "হযরত আবু বকর সিদ্দিক (রা.)", "হযরত ওসমান (রা.)", "হযরত আলী (রা.)"],
          en: ["Umar ibn al-Khattab (RA)", "Abu Bakr al-Siddiq (RA)", "Uthman ibn Affan (RA)", "Ali ibn Abi Talib (RA)"]
        },
        answer: 1,
        explanation: {
          bn: "মহানবী (সা.)-এর ইন্তেকালের পর হযরত আবু বকর সিদ্দিক (রা.) ইসলামের প্রথম খলিফা নির্বাচিত হন।",
          en: "Abu Bakr al-Siddiq (RA) became the first Caliph after the passing of Prophet Muhammad (PBUH)."
        }
      },
      {
        q: {
          bn: "বদরের যুদ্ধ কত হিজরিতে সংঘটিত হয়েছিল?",
          en: "In which Hijri year did the Battle of Badr take place?"
        },
        options: {
          bn: ["১ম হিজরি", "২য় হিজরি", "৩য় হিজরি", "৫ম হিজরি"],
          en: ["1 AH", "2 AH", "3 AH", "5 AH"]
        },
        answer: 1,
        explanation: {
          bn: "২য় হিজরির ১৭ই রমজান (৬২৪ খ্রিস্টাব্দ) ঐতিহাসিক বদরের যুদ্ধ সংঘটিত হয়।",
          en: "The Battle of Badr occurred on the 17th of Ramadan in 2 AH (624 CE)."
        }
      },
      {
        q: {
          bn: "মক্কা থেকে মদিনায় হিজরতের বছর থেকে কোন বর্ষপঞ্জি গণনা শুরু হয়?",
          en: "Which calendar started from the migration (Hijrah) from Makkah to Madinah?"
        },
        options: {
          bn: ["সৌর বর্ষ", "হিজরি সন", "খ্রিস্টাব্দ", "বঙ্গাব্দ"],
          en: ["Solar Calendar", "Hijri Calendar", "Gregorian Calendar", "Bangla Calendar"]
        },
        answer: 1,
        explanation: {
          bn: "৬২২ খ্রিস্টাব্দে মহানবী (সা.)-এর হিজরতের ঘটনা থেকে হিজরি সনের সূচনা হয়।",
          en: "The Islamic Hijri calendar begins from the year of the Hijrah in 622 CE."
        }
      },
      {
        q: {
          bn: "কুরআন সংকলন ও প্রচারের ক্ষেত্রে বিশেষ অবদানের জন্য 'জামিউল কুরআন' কাকে বলা হয়?",
          en: "Which Caliph is famously known for standardizing the written compilation of the Quran?"
        },
        options: {
          bn: ["হযরত আলী (রা.)", "হযরত ওসমান (রা.)", "হযরত মুয়াজ (রা.)", "হযরত বেলাল (রা.)"],
          en: ["Ali (RA)", "Uthman ibn Affan (RA)", "Mu'adh (RA)", "Bilal (RA)"]
        },
        answer: 1,
        explanation: {
          bn: "হযরত ওসমান (রা.)-এর খেলাফতকালে কুরআনের প্রমিত কপি তৈরি করে মুসলিম বিশ্বে পাঠানো হয়।",
          en: "During the caliphate of Uthman ibn Affan (RA), standardized copies of the Quran were compiled and distributed."
        }
      }
    ]
  },
  {
    id: "coding-web-python",
    category: "tech-english",
    difficulty: "medium",
    featured: false,
    timePerQuestion: 30,
    title: {
      bn: "ওয়েব ডেভেলপমেন্ট ও Python প্রোগ্রামিং",
      en: "Web Development & Python Coding"
    },
    description: {
      bn: "HTML, CSS, JavaScript এবং Python-এর মূল কনসেপ্ট যাচাইয়ের টেকনিক্যাল কুইজ।",
      en: "Test your core concepts in HTML, CSS, JavaScript, and Python programming."
    },
    questions: [
      {
        q: {
          bn: "HTML-এর পূর্ণরূপ কী?",
          en: "What does HTML stand for?"
        },
        options: {
          bn: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyper Transfer Machine Language",
            "Home Tool Markup Language"
          ],
          en: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyper Transfer Machine Language",
            "Home Tool Markup Language"
          ]
        },
        answer: 0,
        explanation: {
          bn: "HTML-এর পূর্ণরূপ Hyper Text Markup Language, যা ওয়েবপেজের মূল কাঠামো তৈরি করে।",
          en: "HTML stands for Hyper Text Markup Language, the standard markup language for web pages."
        }
      },
      {
        q: {
          bn: "Python-এ কোন কীওয়ার্ড ব্যবহার করে ফাংশন তৈরি করা হয়?",
          en: "Which keyword is used to define a function in Python?"
        },
        options: {
          bn: ["function", "func", "def", "define"],
          en: ["function", "func", "def", "define"]
        },
        answer: 2,
        explanation: {
          bn: "Python-এ `def` কীওয়ার্ড ব্যবহার করে ফাংশন ডিফাইন করা হয় (যেমন: `def my_func():`)।",
          en: "In Python, the `def` keyword is used to define a function (e.g., `def my_func():`)."
        }
      },
      {
        q: {
          bn: "JavaScript-এ `typeof []` এর আউটপুট কী হবে?",
          en: "What does `typeof []` return in JavaScript?"
        },
        options: {
          bn: ["'array'", "'object'", "'list'", "'undefined'"],
          en: ["'array'", "'object'", "'list'", "'undefined'"]
        },
        answer: 1,
        explanation: {
          bn: "JavaScript-এ অ্যারে মূলত এক ধরনের অবজেক্ট, তাই `typeof []` এর ফলাফল `'object'` হয়। অ্যারে চিনতে `Array.isArray()` ব্যবহার করা হয়।",
          en: "In JavaScript, arrays are specialized objects, so `typeof []` evaluates to `'object'`. Use `Array.isArray()` to check for arrays."
        }
      },
      {
        q: {
          bn: "CSS-এ রেসপন্সিভ লেআউট তৈরির জন্য কোন রুলটি স্ক্রিন সাইজ চেক করে?",
          en: "Which CSS rule is used to apply styles based on device screen size?"
        },
        options: {
          bn: ["@keyframes", "@import", "@media", "@font-face"],
          en: ["@keyframes", "@import", "@media", "@font-face"]
        },
        answer: 2,
        explanation: {
          bn: "CSS-এ `@media` (Media Query) ব্যবহার করে মোবাইল, ট্যাব ও ডেস্কটপের জন্য আলাদা স্টাইল দেওয়া হয়।",
          en: "`@media` queries allow applying responsive styles for different viewport widths."
        }
      },
      {
        q: {
          bn: "HTTP স্ট্যাটাস কোড `404` বলতে কী বোঝায়?",
          en: "What does HTTP status code `404` mean?"
        },
        options: {
          bn: ["সফল রিকোয়েস্ট", "সার্ভার এরর", "পেজ পাওয়া যায়নি (Not Found)", "অনুমতি নেই (Unauthorized)"],
          en: ["Success (OK)", "Internal Server Error", "Not Found", "Unauthorized"]
        },
        answer: 2,
        explanation: {
          bn: "৪০৪ (404 Not Found) মানে সার্ভারটি খুঁজে পাওয়া গেলেও কাঙ্ক্ষিত রিসোর্স বা পেজটি নেই।",
          en: "HTTP 404 Not Found indicates the server could not find the requested resource."
        }
      },
      {
        q: {
          bn: "Git-এ নতুন ব্রাঞ্চ তৈরি করে সাথে সাথে সেই ব্রাঞ্চে যাওয়ার কমান্ড কোনটি?",
          en: "Which Git command creates a new branch and immediately switches to it?"
        },
        options: {
          bn: ["git commit -m", "git checkout -b", "git merge", "git init"],
          en: ["git commit -m", "git checkout -b", "git merge", "git init"]
        },
        answer: 1,
        explanation: {
          bn: "`git checkout -b <branch-name>` (অথবা আধুনিক গিটে `git switch -c <branch-name>`) নতুন ব্রাঞ্চ তৈরি করে ও সুইচ করে।",
          en: "`git checkout -b <branch>` (or `git switch -c <branch>`) creates a new branch and switches to it."
        }
      }
    ]
  },
  {
    id: "english-grammar-vocab",
    category: "tech-english",
    difficulty: "easy",
    featured: false,
    timePerQuestion: 25,
    title: {
      bn: "ইংরেজি গ্রামার ও ভোকাবুলারি বুস্টার",
      en: "English Grammar & Vocabulary Booster"
    },
    description: {
      bn: "চাকরি ও IELTS-এর জন্য গুরুত্বপূর্ণ Preposition, Tense ও Synonym কুইজ।",
      en: "Essential Prepositions, Tenses, and Synonyms quiz for IELTS and job exams."
    },
    questions: [
      {
        q: {
          bn: "সঠিক বাক্যটি বেছে নিন: 'He is good ___ mathematics.'",
          en: "Choose the correct preposition: 'He is good ___ mathematics.'"
        },
        options: {
          bn: ["in", "at", "on", "with"],
          en: ["in", "at", "on", "with"]
        },
        answer: 1,
        explanation: {
          bn: "কোনো বিষয়ে দক্ষতা বোঝাতে 'good'-এর পরে সাধারণত 'at' বসে (good at something)।",
          en: "We use 'good at' to talk about someone's skill or ability in a subject or activity."
        }
      },
      {
        q: {
          bn: "'Benevolent' শব্দের সঠিক সমার্থক শব্দ (Synonym) কোনটি?",
          en: "Which word is a synonym for 'Benevolent'?"
        },
        options: {
          bn: ["Cruel", "Kind", "Lazy", "Angry"],
          en: ["Cruel", "Kind", "Lazy", "Angry"]
        },
        answer: 1,
        explanation: {
          bn: "'Benevolent' অর্থ দয়ালু বা পরোপকারী, যার সঠিক সমার্থক শব্দ হলো 'Kind'।",
          en: "'Benevolent' means well-meaning and kindly, so 'Kind' is the closest synonym."
        }
      },
      {
        q: {
          bn: "শূন্যস্থান পূরণ করুন: 'Neither Rina nor her friends ___ present yesterday.'",
          en: "Fill in the blank: 'Neither Rina nor her friends ___ present yesterday.'"
        },
        options: {
          bn: ["was", "were", "is", "has"],
          en: ["was", "were", "is", "has"]
        },
        answer: 1,
        explanation: {
          bn: "'Neither...nor' যুক্ত বাক্যে verb তার নিকটতম subject অনুযায়ী হয়। এখানে 'friends' plural এবং 'yesterday' past tense হওয়ায় 'were' বসবে।",
          en: "With 'neither...nor', the verb agrees with the nearest subject ('friends', plural) and 'yesterday' calls for past tense 'were'."
        }
      },
      {
        q: {
          bn: "'Once in a blue moon' বাগধারাটির অর্থ কী?",
          en: "What does the idiom 'Once in a blue moon' mean?"
        },
        options: {
          bn: ["প্রতিদিন", "খুবই কদাচিৎ / কালেভদ্রে", "সবসময়", "রাতের বেলায়"],
          en: ["Every day", "Very rarely", "All the time", "At midnight"]
        },
        answer: 1,
        explanation: {
          bn: "'Once in a blue moon' অর্থ যা খুবই কম বা কালেভদ্রে ঘটে (Very rarely)।",
          en: "'Once in a blue moon' is an idiom meaning something that happens very rarely."
        }
      },
      {
        q: {
          bn: "'Ephemeral' শব্দের বিপরীত শব্দ (Antonym) কোনটি?",
          en: "What is the antonym of 'Ephemeral'?"
        },
        options: {
          bn: ["Short-lived", "Permanent", "Fragile", "Quick"],
          en: ["Short-lived", "Permanent", "Fragile", "Quick"]
        },
        answer: 1,
        explanation: {
          bn: "'Ephemeral' অর্থ ক্ষণস্থায়ী; তাই এর বিপরীত শব্দ হলো 'Permanent' (স্থায়ী)।",
          en: "'Ephemeral' means lasting for a very short time, so its antonym is 'Permanent'."
        }
      },
      {
        q: {
          bn: "সঠিক বানান (Spelling) কোনটি?",
          en: "Which is the correctly spelled English word?"
        },
        options: {
          bn: ["Accomodation", "Acommodation", "Accommodation", "Acomodation"],
          en: ["Accomodation", "Acommodation", "Accommodation", "Acomodation"]
        },
        answer: 2,
        explanation: {
          bn: "সঠিক বানান হলো 'Accommodation'—এতে দুটি 'c' এবং দুটি 'm' থাকে।",
          en: "The correct spelling is 'Accommodation' with double 'c' and double 'm'."
        }
      }
    ]
  },
  {
    id: "brain-teaser-iq",
    category: "fun-brain",
    difficulty: "hard",
    featured: false,
    timePerQuestion: 30,
    title: {
      bn: "মজার ব্রেন টিজার ও লজিক্যাল IQ",
      en: "Fun Brain Teasers & Logic IQ"
    },
    description: {
      bn: "ধাঁধা, গাণিতিক যুক্তি ও মজার কমন সেন্স যাচাইয়ের চ্যালেঞ্জিং কুইজ।",
      en: "Challenge your mind with riddles, number patterns, and tricky common-sense logic."
    },
    questions: [
      {
        q: {
          bn: "এই ধারাটির পরের সংখ্যা কত? ২, ৬, ১২, ২০, ৩০, ?",
          en: "What is the next number in this sequence? 2, 6, 12, 20, 30, ?"
        },
        options: {
          bn: ["৩৮", "৪০", "৪২", "৪৪"],
          en: ["38", "40", "42", "44"]
        },
        answer: 2,
        explanation: {
          bn: "পার্থক্যগুলো হলো +৪, +৬, +৮, +১০, তাই পরের পার্থক্য +১২ হবে: ৩০ + ১২ = ৪২।",
          en: "The differences increase by 2 each step (+4, +6, +8, +10, +12), so 30 + 12 = 42."
        }
      },
      {
        q: {
          bn: "একটি দৌড় প্রতিযোগিতায় আপনি যদি ২য় স্থানে থাকা ব্যক্তিকে অতিক্রম করেন, তবে আপনি এখন কততম স্থানে আছেন?",
          en: "In a race, if you overtake the person in 2nd place, what place are you in now?"
        },
        options: {
          bn: ["১ম স্থানে", "২য় স্থানে", "৩য় স্থানে", "৪র্থ স্থানে"],
          en: ["1st place", "2nd place", "3rd place", "4th place"]
        },
        answer: 1,
        explanation: {
          bn: "আপনি ২য় স্থানে থাকা ব্যক্তিকে অতিক্রম করে তার জায়গা নিয়েছেন, অর্থাৎ আপনি এখন ২য় স্থানে আছেন—১ম স্থানে নয়!",
          en: "If you overtake the person in 2nd place, you take their spot—so you are now in 2nd place!"
        }
      },
      {
        q: {
          bn: "যদি ৫টি মেশিন ৫ মিনিটে ৫টি জিনিস তৈরি করে, তবে ১০০টি মেশিন ১০০টি জিনিস তৈরি করতে কত মিনিট সময় নেবে?",
          en: "If 5 machines take 5 minutes to make 5 widgets, how long would 100 machines take to make 100 widgets?"
        },
        options: {
          bn: ["১০০ মিনিট", "২০ মিনিট", "৫ মিনিট", "১ মিনিট"],
          en: ["100 minutes", "20 minutes", "5 minutes", "1 minute"]
        },
        answer: 2,
        explanation: {
          bn: "প্রতিটি মেশিন ৫ মিনিটে ১টি করে জিনিস বানায়। তাই ১০০টি মেশিন একসাথে কাজ করলে মাত্র ৫ মিনিটেই ১০০টি জিনিস বানাবে।",
          en: "Each machine makes 1 widget in 5 minutes. Working in parallel, 100 machines make 100 widgets in 5 minutes."
        }
      },
      {
        q: {
          bn: "বছরের কোন কোন মাসে ২৮ দিন থাকে?",
          en: "Which months of the year have 28 days?"
        },
        options: {
          bn: ["শুধু ফেব্রুয়ারি", "ফেব্রুয়ারি ও এপ্রিল", "১২টি মাসেই", "কোনোটিই নয়"],
          en: ["Only February", "February and April", "All 12 months", "None of them"]
        },
        answer: 2,
        explanation: {
          bn: "বছরের ১২টি মাসেই কমপক্ষে ২৮ দিন থাকে!",
          en: "Every single one of the 12 months has at least 28 days!"
        }
      },
      {
        q: {
          bn: "একটি ঘড়িতে ৩টা ১৫ মিনিট বাজলে ঘণ্টা ও মিনিটের কাঁটার মধ্যবর্তী কোণ কত ডিগ্রি হয়?",
          en: "What is the angle between the hour and minute hands of a clock at 3:15?"
        },
        options: {
          bn: ["০°", "৭.৫°", "১৫°", "৩০°"],
          en: ["0°", "7.5°", "15°", "30°"]
        },
        answer: 1,
        explanation: {
          bn: "৩টা ১৫ মিনিটে মিনিটের কাঁটা ৩-এ থাকে, কিন্তু ঘণ্টার কাঁটা ১৫ মিনিটে (১৫ × ০.৫° = ৭.৫°) সামনে এগিয়ে যায়। তাই কোণ হবে ৭.৫°।",
          en: "At 3:15, the minute hand is at 3 (90°), while the hour hand moves 15 × 0.5° = 7.5° past 3, leaving a 7.5° angle."
        }
      },
      {
        q: {
          bn: "রহিমের বাবার ৫ জন ছেলে: চচা, চিচি, চুচু, চেচে এবং — ৫ম ছেলের নাম কী?",
          en: "Rahim's father has five sons: Chacha, Chichi, Chuchu, Cheche, and — what is the 5th son's name?"
        },
        options: {
          bn: ["চোচো", "রহিম", "করিম", "বলা সম্ভব নয়"],
          en: ["Chocho", "Rahim", "Karim", "Cannot be determined"]
        },
        answer: 1,
        explanation: {
          bn: "প্রশ্নের শুরুতেই বলা হয়েছে 'রহিমের বাবার' ৫ জন ছেলে—তাই ৫ম ছেলেটি অবশ্যই রহিম নিজেই!",
          en: "The riddle starts with 'Rahim's father'—so the 5th son is Rahim himself!"
        }
      }
    ]
  },
  {
    id: "sports-world-trivia",
    category: "fun-brain",
    difficulty: "easy",
    featured: false,
    timePerQuestion: 25,
    title: {
      bn: "ক্রিকেট, ফুটবল ও বিশ্ব ট্রিভিয়া",
      en: "Cricket, Football & World Trivia"
    },
    description: {
      bn: "ক্রিকেট, ফিফা বিশ্বকাপ এবং বিশ্বখ্যাত রেকর্ড নিয়ে দারুণ মজার কুইজ।",
      en: "Fun trivia covering Cricket, FIFA World Cup, and famous world records."
    },
    questions: [
      {
        q: {
          bn: "বাংলাদেশ জাতীয় ক্রিকেট দল কত সালে টেস্ট স্ট্যাটাস লাভ করে?",
          en: "In which year did the Bangladesh National Cricket Team receive Test status?"
        },
        options: {
          bn: ["১৯৯৭", "১৯৯৯", "২০০০", "২০০১"],
          en: ["1997", "1999", "2000", "2001"]
        },
        answer: 2,
        explanation: {
          bn: "২০০০ সালের ২৬ জুন বাংলাদেশ আইসিসির পূর্ণ সদস্য ও টেস্ট মর্যাদা লাভ করে।",
          en: "Bangladesh was granted Full Member and Test cricket status by the ICC on 26 June 2000."
        }
      },
      {
        q: {
          bn: "কোন দেশ সবচেয়ে বেশি বার ফিফা (পুরুষ) বিশ্বকাপ জিতেছে?",
          en: "Which country has won the most FIFA Men's World Cup titles?"
        },
        options: {
          bn: ["জার্মানি", "আর্জেন্টিনা", "ব্রাজিল", "ইতালি"],
          en: ["Germany", "Argentina", "Brazil", "Italy"]
        },
        answer: 2,
        explanation: {
          bn: "ব্রাজিল রেকর্ড ৫ বার (১৯৫৮, ১৯৬২, ১৯৭০, ১৯৯৪, ২০০২) ফিফা বিশ্বকাপ জিতেছে।",
          en: "Brazil holds the record with 5 FIFA World Cup titles (1958, 1962, 1970, 1994, 2002)."
        }
      },
      {
        q: {
          bn: "অলিম্পিক পতাকায় মোট কয়টি বৃত্ত (Ring) থাকে?",
          en: "How many interlocking rings are there on the Olympic flag?"
        },
        options: {
          bn: ["৪টি", "৫টি", "৬টি", "৭টি"],
          en: ["4", "5", "6", "7"]
        },
        answer: 1,
        explanation: {
          bn: "অলিম্পিক পতাকায় ৫টি রঙের ৫টি বৃত্ত থাকে, যা বিশ্বের ৫টি মহাদেশের প্রতীক।",
          en: "The Olympic flag features 5 interlocking rings representing the five inhabited continents."
        }
      },
      {
        q: {
          bn: "ওয়ানডে ক্রিকেটে প্রথম দ্বিশতক (২০০ রান) করেছিলেন কে?",
          en: "Who scored the first double century (200 runs) in Men's ODI cricket?"
        },
        options: {
          bn: ["রোহিত শর্মা", "ক্রিস গেইল", "শচীন টেন্ডুলকার", "বীরেন্দ্র শেবাগ"],
          en: ["Rohit Sharma", "Chris Gayle", "Sachin Tendulkar", "Virender Sehwag"]
        },
        answer: 2,
        explanation: {
          bn: "২০১০ সালে দক্ষিণ আফ্রিকার বিপক্ষে শচীন টেন্ডুলকার পুরুষদের ওয়ানডেতে প্রথম অপরাজিত ২০০ রান করেন।",
          en: "Sachin Tendulkar scored the first Men's ODI double century (200*) against South Africa in 2010."
        }
      },
      {
        q: {
          bn: "কোন দেশকে 'হাজার হ্রদের দেশ' (Land of a Thousand Lakes) বলা হয়?",
          en: "Which country is famously nicknamed the 'Land of a Thousand Lakes'?"
        },
        options: {
          bn: ["নরওয়ে", "ফিনল্যান্ড", "সুইজারল্যান্ড", "কানাডা"],
          en: ["Norway", "Finland", "Switzerland", "Canada"]
        },
        answer: 1,
        explanation: {
          bn: "ফিনল্যান্ডে প্রায় ১ লক্ষ ৮৮ হাজারের বেশি হ্রদ রয়েছে, তাই একে 'হাজার হ্রদের দেশ' বলা হয়।",
          en: "Finland is called the Land of a Thousand Lakes, having around 188,000 lakes."
        }
      },
      {
        q: {
          bn: "দাবা খেলায় একটি বোর্ডে মোট কয়টি বর্গাকার ঘর থাকে?",
          en: "How many squares are there in total on a standard chessboard?"
        },
        options: {
          bn: ["৩২টি", "৪৮টি", "৬৪টি", "৭২টি"],
          en: ["32", "48", "64", "72"]
        },
        answer: 2,
        explanation: {
          bn: "স্ট্যান্ডার্ড দাবা বোর্ড ৮×৮ গ্রিডের হয়ে থাকে, অর্থাৎ এতে মোট ৬৪টি ঘর থাকে।",
          en: "A standard chessboard is an 8×8 grid containing 64 alternating light and dark squares."
        }
      }
    ]
  }
];
