// ============================================================================
// QuizArena Configuration
// ============================================================================
// 1. Free Global Leaderboard & Login (Optional - works locally out of the box):
//    Create a free project at https://supabase.com, run supabase-setup.sql,
//    and paste your Project URL & Anon Public Key below.
// 2. Google AdSense:
//    Set adsEnabled: true and paste your ca-pub-XXXXXXXXXXXXXXXX ID & slot IDs
//    after your site gets approved.
// ============================================================================

window.APP_CONFIG = {
  siteName: {
    bn: "কুইজ অ্যারেনা",
    en: "QuizArena"
  },
  siteUrl: window.location.origin,
  contactEmail: "contact@yourdomain.com",

  // Optional Supabase config for real multi-user cloud login & leaderboard
  supabase: {
    url: "",       // Example: "https://xyzcompany.supabase.co"
    anonKey: ""    // Example: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  },

  // Google AdSense configuration (set adsEnabled: true after approval)
  adsense: {
    adsEnabled: false,
    publisherId: "ca-pub-0000000000000000",
    slots: {
      topBanner: "1111111111",
      inContent: "2222222222",
      resultBanner: "3333333333"
    }
  },

  // Gameplay defaults
  defaultTimePerQuestion: 30, // seconds
  pointsPerCorrect: 100,
  maxSpeedBonus: 50,
  streakBonusPerStep: 15
};
