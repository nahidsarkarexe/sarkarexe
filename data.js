/* This file holds every word on the site. Add an app or a post here, nothing else to touch. */
window.SITE_DATA = {
  profile: {
    name: "SARKAREXE",
    about:
      "I build small, fast tools for Android and Windows. Not a company — one person who " +
      "gets annoyed by bad software and fixes it. Everything here is free, and stays free.",
    links: [
      { label: "Instagram", url: "https://www.instagram.com/elvinvoss12/" },
      { label: "Facebook", url: "https://www.facebook.com/sarkarexe12/" },
      { label: "Telegram", url: "https://t.me/sarkarexe" }
    ]
  },

  /* kind: APK | EXE | ZIP — leave url empty to show "Coming soon" */
  apps: [
    {
      id: "sara-ai",
      name: "Sara AI",
      kind: "APK",
      version: "",
      size: "",
      date: "",
      desc: "An AI assistant for Android — chat, voice and Bengali input, all in your pocket.",
      url: ""
    },
    {
      id: "jara-ai",
      name: "Jara AI",
      kind: "EXE",
      version: "",
      size: "",
      date: "",
      desc: "The same assistant on your desktop. One .exe, double-click, no installer.",
      url: ""
    }
  ],

  /* newest post first — the site sorts by date anyway */
  posts: [
    {
      id: "site-open",
      date: "2026-12-15",
      title: "This site exists now",
      body: "For a long time I sent app files one by one, in private messages. People had to ask me first. " +
            "Now everything lives on one page, open to anyone, no account needed."
    },
    {
      id: "how-i-build",
      date: "2026-12-15",
      title: "How I actually build these",
      body: "I do not write code by hand. I describe what I want, let AI draft it, then spend the real time " +
            "testing — on an emulator, then on an actual phone. Only what survives that gets posted here."
    }
  ]
};
