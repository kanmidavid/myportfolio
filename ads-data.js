/* ============================================================
   ADS DATA: the new "e-commerce video ads" content.
   Edit numbers and wording here. data.js still holds the videos.
   ============================================================ */
window.ADS = {

  /* The headline proof number. Shown on the home page, the Ad Work page and the AI UGC / UGC / DTC page headers. */
  views: {
    big: "106M+",
    label: "views generated",
    note: "Approximate total across videos I've edited and produced."
  },

  /* A second promise line. Turn it on ONLY if it is true: change on:false to on:true.
     It then shows next to the main number and on the AI UGC page header. */
  thirtyDay: { on: false, big: "10M+", label: "views in 30 days" },

  /* "Trusted by" logos at the top of the AI UGC and Ad Work pages.
     Put the logo file in assets/logos/ with this exact name. If the file is missing, the brand name shows as text instead. */
  trusted: [
    { name: "ElevenLabs", logo: "assets/logos/elevenlabs.png", url: "" }
  ],

  /* The four proof cards under the home page hero */
  stats: [
    { n: "106M+", l: "views generated", hero: true },
    { n: "3-5", l: "hook variations on every video" },
    { n: "2-3s", l: "cut rhythm: always something new" },
    { n: "~7 yrs", l: "editing" }
  ],

  /* Videos shown on the home page under "The ads" (use the exact titles from data.js) */
  featured: [
    "Thinbi NAD+: UGC Ad",
    "Green Powder: AI UGC Ad",
    "BlossomUp: UGC Ad",
    "Skincare: AI UGC Ad",
    "ClickUp: UGC Ad",
    "ClickUp Brain: DTC Ad"
  ],

  /* Why me / How: short version (home page) and long version (workflow page) */
  principles: [
    { n: "01", t: "Cut every 2-3 seconds",
      short: "Something new on screen every 2-3 seconds, so attention never drops.",
      d: "My pacing rule: something changes on screen every 2-3 seconds. A cut, a zoom, a caption beat or new b-roll. Attention never has time to drop, so people watch to the end." },
    { n: "02", t: "3-5 hook variations on every video",
      short: "Every video ships with 3-5 hooks to test, because the first seconds decide the ad.",
      d: "Every video ships with 3-5 different hooks to test. The opening decides whether the ad works, so I never bet on a single hook." },
    { n: "03", t: "Hooks are planned like their own project",
      short: "Hooks are drafted and reviewed on their own, because they MUST convert.",
      d: "Hooks are drafted, planned and reviewed separately from the rest of the edit, like a different project. They must convert, so they get their own time and attention." },
    { n: "04", t: "Realism that earns trust",
      short: "For AI UGC, I generate until the creator looks and feels real.",
      d: "For AI UGC, I generate until the creator is right: lighting and position, a face that can carry the story, and an age range real influencers could credibly sell in. If it doesn't look real, it doesn't sell." },
    /* The next two are suggestions. Edit or delete them. */
    { n: "05", t: "Built for sound-off scrolling",
      short: "Bold captions and clear on-screen text so the ad lands with the sound off.",
      d: "Bold captions and clear on-screen text, so the ad lands even with the sound off on Meta and TikTok.", extra: true },
    { n: "06", t: "Proof before claims",
      short: "Show the product working early, then make the offer.",
      d: "Show the product working early, then make the offer. People trust what they can see.", extra: true }
  ],

  /* How a video gets made, step by step (edit to match your real process) */
  process: [
    { t: "Brief & offer", d: "Product, audience, offer and the one thing the ad has to say." },
    { t: "Hooks", d: "3-5 hooks drafted and planned like a separate project." },
    { t: "Script & plan", d: "Script, shot list and pacing map built around the best hooks." },
    { t: "Creator & footage", d: "A real creator's footage, or an AI creator generated until it's right." },
    { t: "Edit", d: "Cut at a 2-3 second rhythm with captions, sound and proof." },
    { t: "Variations", d: "Hook versions and formats ready to test side by side." },
    { t: "Iterate", d: "Feedback turned into fresh cuts, fast." }
  ],

  /* How an AI creator gets chosen (your four checks) */
  checks: [
    { n: "01", t: "Lighting & position", d: "How the creator is lit and placed in frame when generated. It's what makes the video feel shot on a phone, not generated." },
    { n: "02", t: "The face", d: "Can this face carry the story? This is where a strong, creative storytelling instinct decides." },
    { n: "03", t: "Age range", d: "Could real influencers in this age range credibly advertise this product?" },
    { n: "04", t: "Realism and trust", d: "The goal is sales. Grab attention, then look so real that people trust it." }
  ],
  checksLine: "I generate until I get the best one, and I choose the face with a story in mind."
};
