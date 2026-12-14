# QuizArena — ১০০% ফ্রি লাইভ করার গাইড (Free Deployment & Monetization Guide)

এই ওয়েবসাইটটি সম্পূর্ণ Static HTML/CSS/JS দিয়ে তৈরি, তাই **কোনো মাসিক সার্ভার খরচ ছাড়াই** আজীবন ফ্রিতে লাইভ করতে পারবেন।

---

## ১. ফ্রিতে লাইভ করার ৩টি সহজ উপায়

### উপায় ক: Netlify Drop (সবচেয়ে সহজ — মাত্র ১ মিনিট, কোনো কোড বা Git লাগে না!)
1. ব্রাউজারে যান: `https://app.netlify.com/drop` (ফ্রি অ্যাকাউন্ট খুলুন)
2. আপনার `quizarena` ফোল্ডারটি ড্র্যাগ করে ব্রাউজারে ছেড়ে দিন।
3. সাথে সাথে একটি ফ্রি লাইভ লিংক পাবেন (যেমন: `https://your-quiz.netlify.app`)।

### উপায় খ: GitHub Pages (১০০% ফ্রি এবং AdSense-এর জন্য দারুণ)
1. `https://github.com`-এ একটি ফ্রি অ্যাকাউন্ট খুলুন এবং নতুন Public Repository তৈরি করুন (যেমন: `quizarena`)।
2. আপনার `quizarena` ফোল্ডারের সব ফাইল সেখানে আপলোড (অথবা `git push`) করুন।
3. Repository-এর **Settings → Pages → Branch: `main` (`/root`) → Save** সিলেক্ট করুন।
4. ১-২ মিনিটের মধ্যে সাইট লাইভ হবে: `https://your-username.github.io/quizarena/`

### উপায় গ: Vercel বা Cloudflare Pages
1. GitHub-এ কোড রাখার পর `https://vercel.com` বা `https://pages.cloudflare.com`-এ গিয়ে ওই Repository ইমপোর্ট করুন।
2. Build command ফাঁকা রাখুন এবং Output directory `.` দিন — ফ্রি HTTPS ডোমেইনসহ লাইভ হয়ে যাবে।

---

## ২. ফ্রি গ্লোবাল ক্লাউড লিডারবোর্ড ও লগইন চালু করা (Supabase Free Tier)
এখন সাইটটি আপনার ব্রাউজারে লোকালি সাথে সাথেই কাজ করে। সবার জন্য রিয়েল-টাইম গ্লোবাল লিডারবোর্ড চাইলে:
1. `https://supabase.com`-এ ফ্রি প্রজেক্ট খুলুন।
2. **SQL Editor**-এ গিয়ে `supabase-setup.sql` ফাইলের কোড পেস্ট করে Run করুন।
3. **Project Settings → API** থেকে `Project URL` এবং `anon public key` কপি করে `js/config.js` ফাইলের `supabase.url` এবং `supabase.anonKey`-তে বসান।

---

## ৩. Google AdSense যুক্ত করা
1. সাইটটি লাইভ করে নিজের ডোমেইন (বা `.github.io`/`.netlify.app` এর বদলে কাস্টম `.com` / `.xyz` ডোমেইন) যুক্ত করুন এবং নিয়মিত নতুন কুইজ যোগ করুন (`js/quizzes.js` ফাইল এডিট করে সহজেই নতুন প্রশ্ন যোগ করা যায়)।
2. `about.html`, `privacy.html`, `terms.html`, এবং `contact.html` পেজগুলো আগে থেকেই তৈরি আছে। শুধু `js/config.js`-এ আপনার আসল `contactEmail` এবং `robots.txt` / `sitemap.xml`-এ আপনার ডোমেইন আপডেট করুন।
3. AdSense অনুমোদন পেলে:
   - `ads.txt` ফাইলে আপনার আসল `pub-...` আইডি বসান।
   - `js/config.js` ফাইলে `adsEnabled: true` করুন এবং `publisherId` ও `slots` আইডি দিন।
