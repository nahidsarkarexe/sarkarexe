/* এই ফাইলটাই সাইটের সব কনটেন্ট। নতুন অ্যাপ/পোস্ট যোগ করতে শুধু এখানে লাইন বাড়ান। */
window.SITE_DATA = {
  profile: {
    name: "Saad",
    about:
      "আমি অ্যাপ বানাই — Android আর Windows দুটোরই। কোডিং আমার পেশা না, শখ। যা বানাই, এখানে ফ্রিতে দিই।" +
      " মাঝে মাঝে নিজের কাজ, ভাবনা আর শেখার কথা এখানে লিখি।",
    links: [
      { label: "Instagram", url: "https://www.instagram.com/elvinvoss12/" },
      { label: "Facebook", url: "https://www.facebook.com/sarkarexe12/" },
      { label: "Telegram", url: "https://t.me/sarkarexe" }
    ]
  },

  /* kind: APK | EXE | ZIP — url খালি থাকলে "তারিখ হয়নি" বোতাম দেখাবে */
  apps: [
    {
      id: "sara-ai",
      name: "Sara AI",
      kind: "APK",
      version: "",
      size: "",
      date: "",
      desc: "Android-এর জন্য একটা AI অ্যাসিস্ট্যান্ট অ্যাপ — চ্যাট, ভয়েস আর বাংলা সাপোর্ট।",
      url: ""
    },
    {
      id: "jara-ai",
      name: "Jara AI",
      kind: "EXE",
      version: "",
      size: "",
      date: "",
      desc: "Windows ডেস্কটপের AI অ্যাসিস্ট্যান্ট — ডাবল-ক্লিক করেই চালু, কোনো ইনস্টলার লাগে না।",
      url: ""
    }
  ],

  /* নতুন পোস্ট সবসময় উপরে যোগ করুন — সাইট নিজেই তারিখ অনুযায়ী সাজাবে */
  posts: [
    {
      id: "site-open",
      date: "2026-12-15",
      title: "সাইট চালু হলো",
      body: "এতদিন অ্যাপ পাঠাতাম একে একে, মানুষকে লিংক খুঁজতে হতো। এখন সব এক জায়গায়। ডাউনলোড ফ্রি, কোনো সাইন-আপ লাগবে না।"
    },
    {
      id: "how-i-build",
      date: "2026-12-15",
      title: "কীভাবে বানাই",
      body: "আমি কোড লিখি না — AI-কে দিয়ে লিখিয়ে নেই, তারপর নিজের হাতে টেস্ট করি। emulator-এ, আর আসল ফোনেও। যা ঠিকমতো কাজ করে, শুধু সেটাই এখানে দিই।"
    }
  ]
};
