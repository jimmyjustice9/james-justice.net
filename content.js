/* =====================================================================
   CONTENT.JS  —  EDIT THIS FILE TO CHANGE YOUR WEBSITE
   =====================================================================
   Everything you see on the site (text, links, projects, images) lives
   here. You normally never need to touch index.html or script.js.

   Quick rules:
   - Text goes between quotes: "like this". If your text needs a
     double quote inside it, write \" (backslash-quote).
   - Every item in a list ends with a comma.
   - Image paths are relative to this folder, e.g. "images/gallery/01.jpg".
   - Paragraphs are lists of strings: one string = one paragraph.
   - You can use simple HTML inside text, e.g. <strong>bold</strong>.
   - Leave a field as "" (empty) to hide it.

   After saving, refresh index.html in your browser to see the change.

   EASIER: EDIT IN YOUR BROWSER
   Double-click "Edit site.cmd", click "Edit text" at the bottom right,
   click any outlined text to change it, then press Save (or Ctrl+S).
   Saving from the browser rewrites this file neatly but drops any
   // comments you added inside it (this header is always kept).

   Project fields:
     id            the page address (#id). Lowercase, no spaces.
     category      "professional" or "indie" (see categories).
     name, role    title, and the line under it on the Work page.
     summary       one-sentence description under the title.
     facts         the details list (empty ones are hidden).
     playUrl       itch.io link; links: extra { label, url } links.
     cover         wide banner image; images: screenshots.
     text          paragraphs about the project.
     contributions the "My contributions" list.
   ===================================================================== */

window.SITE = {

  /* ---------- Who you are (used in the header, home page and tab title) ---------- */
  name: "James Justice",
  role: "Game Designer",
  pageTitle: "James Justice — Game Designer",

  /* ---------- Contact links ----------
     Shown in the header, About page and footer.
     icon:  any free Font Awesome icon — browse https://fontawesome.com/icons
     color: the icon's accent color.                                    */
  contacts: [
    { label: "itch.io",   url: "https://jimjimgames.itch.io/",              icon: "fa-brands fa-itch-io",   color: "#FA5C5C" },
    { label: "LinkedIn",  url: "https://www.linkedin.com/in/james-justice-23xr/", icon: "fa-brands fa-linkedin-in", color: "#0A9BFF" },
    { label: "Instagram", url: "https://www.instagram.com/_jimmy_justice_/", icon: "fa-brands fa-instagram", color: "#FF99F5" },
    { label: "Email",     url: "mailto:jamesjgamedesign@gmail.com",         icon: "fa-solid fa-envelope",   color: "#7DFFE8" },
    { label: "Phone",     url: "tel:4254041255",                            icon: "fa-solid fa-phone",      color: "#5BE35B" },
  ],

  /* ---------- Home page ---------- */
  home: {
    // "The Pitch": the short section under the slideshow on the home page
    pitch: {
      title: "The Pitch",
      headline: "Unity game dev for over a decade, professional Game Designer for 4 years.",
      text: "To summarize myself, I am a multi-tool. I specialize in Game Design, however with my indie experience I also am competent with C#, UI/UX, general art, and of course Unity, with over a decade of experience.",
    },
    // The background slideshow cycles through these images.
    slideshowSeconds: 5,
    slideshow: [
      "images/home/slide-01.jpg", "images/home/slide-02.jpg", "images/home/slide-03.jpg",
      "images/home/slide-04.gif", "images/home/slide-05.gif", "images/home/slide-06.gif",
      "images/home/slide-07.gif", "images/home/slide-08.gif", "images/home/slide-09.gif",
      "images/home/slide-10.jpg", "images/home/slide-11.jpg", "images/home/slide-12.jpg",
      "images/home/slide-13.gif",
    ],
  },

  /* ---------- Project categories ----------
     The headings projects are grouped under, in this order.          */
  categories: [
    { id: "professional", title: "Professional work" },
    { id: "indie",        title: "Indie work" },
  ],

  /* ---------- Projects ----------
     Within each category, projects appear in this order.

     To ADD a project: copy one block { ... }, give it a new id, make a
     folder in images/projects/ for its pictures, and fill in the fields.

     id:       short name with no spaces; becomes the page address (#id)
     category: "professional" or "indie" (must match a category id above)
     name:     project title
     role:     your role on the project
     summary:  one sentence shown under the title
     facts:    details listed on the project page ("" hides a row)
     playUrl:  link to the game's itch.io page ("" hides the link)
     cover:    image on the project card (wide images look best)
     text:     paragraphs for the project page
     images:   screenshots on the project page (click to enlarge)        */
  projects: [
    {
      id: "rift-wars",
      category: "professional",
      name: "Rift Wars",
      role: "Reflection Games",   // TODO: replace with your job title, e.g. "Level Designer"
      summary: "A free-to-play PvP auto-battler for mobile where players draft a squad, merge units and battle other players.",
      facts: { Studio: "Reflection Games (Seattle)", Role: "", Timeframe: "2025 – present", Platforms: "iOS, Android", Engine: "", Tools: "" },
      playUrl: "",
      // Extra links shown under the details (store pages, trailers, press...)
      links: [
        { label: "App Store", url: "https://apps.apple.com/us/app/rift-wars-merge-arena/id6753829850" },
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.reflectiongames.auto.android" },
        { label: "Reflection Games", url: "https://www.reflection.games/home" },
      ],
      cover: "images/projects/rift-wars/cover.png",
      text: [
        "Since 2025 I've worked on Rift Wars at Reflection Games, a Seattle studio. Rift Wars: Merge Arena is a fast PvP strategy battler: each match, players draft a squad, merge identical units to power them up, and build synergies to outplay their opponent.",
        // TODO: add paragraphs about what YOU did on Rift Wars, for example:
        // the systems or features you designed, levels/arenas you built,
        // content you shipped (units, Leaders, seasons), tools you used, and results.
      ],
      contributions: [
        // List what you worked on, one item per line, e.g. "Designed the campaign's first 10 levels",
      ],
      images: [
        // TODO: add screenshots, e.g. "images/projects/rift-wars/1.jpg",
      ],
    },
    {
      id: "mutant-forge",
      category: "professional",
      name: "Mutant Forge",
      role: "Reflection Games",   // TODO: replace with your job title on Mutant Forge
      summary: "A free-to-play real-time strategy battler from Reflection Games where players forge, clone and mutate their units.",
      facts: { Studio: "Reflection Games (Seattle)", Role: "", Timeframe: "2022 – 2025", Platforms: "", Engine: "", Tools: "" },   // TODO: fill in
      playUrl: "",
      links: [
        { label: "Archived Mutant Forge site", url: "https://web.archive.org/web/20240321071342/https://www.mutantforge.com/" },
      ],
      cover: "images/projects/mutant-forge/cover.webp",
      text: [
        "From 2022 to 2025 I worked at Reflection Games on Mutant Forge, a free-to-play, real-time strategy battler. Players forge, clone and mutate their units across a campaign, ranked multiplayer PvP and limited-time events, and can build their own content with an in-game user-generated-content (UGC) tool.",
        // TODO: add paragraphs about what YOU did on Mutant Forge, for example:
        // levels or campaign missions you designed, systems you owned,
        // your work on the UGC tool, events you ran, and what you learned.
      ],
      contributions: [
        // List what you worked on, one item per line, e.g. "Designed the campaign's first 10 levels",
      ],
      images: [
        // TODO: add screenshots, e.g. "images/projects/mutant-forge/1.jpg",
      ],
    },
    {
      id: "revaria",
      category: "indie",
      name: "Project: Revaria",
      role: "Solo Developer",
      summary: "A hand-crafted VR roguelite built with Unity's OpenXR plugin and XR Interaction Toolkit.",
      facts: { Role: "Solo developer", Team: "Solo", Timeframe: "In development", Engine: "Unity (OpenXR, XR Interaction Toolkit)", Tools: "" },
      playUrl: "https://jimjimgames.itch.io/project-revaria",
      cover: "images/projects/revaria/cover.jpg",
      text: [
        "Project Revaria is a passion project I started working on after becoming comfortable with Unity's OpenXR Plugin and XR Interaction Toolkit. Currently in it's early stages of development, I have created everything for the game so far besides most of the artwork.",
        "This game will play like a RogueLite with some adventuring aspects in it. Being a RogueLite, I want to keep the areas hand-crafted so for the dungeons, I will be making multiple floors and layouts which will allow me to do a lot of fun experiments with the level design in the game.",
        "Throughout making this game, I have learned more and more about Unity's OpenXR, Unity's XR Interaction Toolkit, VR interactions with things such as grabbing, UI, hitboxes, sockets, and more. The more I add to this project, the more I find out about how much VR can really do.",
      ],
      contributions: [
        // List what you worked on, one item per line, e.g. "Designed the campaign's first 10 levels",
      ],
      images: [
        "images/projects/revaria/1.jpg",
        "images/projects/revaria/2.jpg",
        "images/projects/revaria/3.gif",
        "images/projects/revaria/4.jpg",
      ],
    },
    {
      id: "chronicles",
      category: "indie",
      name: "Chronicles: Yamato Takeru",
      role: "Solo Developer",
      summary: "A 3D adventure faithful to the Japanese Chronicles, with every model, texture and level made by me.",
      facts: { Role: "Solo developer", Team: "Solo", Timeframe: "~7 months", Engine: "Unity 3D", Tools: "Maya, Adobe Photoshop" },
      playUrl: "https://jimjimgames.itch.io/chronicles-yamato-takeru",
      cover: "images/projects/chronicles/cover.jpg",
      text: [
        "Chronicles is a game made within the time span of roughly 7 months. Everything in the game aside from the audio and text font was all made by me. This game follows the Japanese Chronicles accurately according to what was written. Chronicles gave me the ability to create multiple different levels with a ton of different lighting and post-processing effects, allowing for a variety of environments. This game was built in Unity 3D and all the textures were made with Adobe Photoshop. All models were made in Autodesk Maya.",
        "Throughout making this game, it had shown me things such as all documentation (LDD, GDD, Asset Lists, etc.) as well as simple sketches and just how far they can take you if done correctly. This game has helped my ability to incorporate story and narrative within a playable game, making it something that the player is able to immerse themselves in. Everything from the main theme, to the footsteps, and even the dirt textures and leaf shapes were all taken into consideration not just for visuals, but also when it came to how this would all help improve the gameplay experience for the player.",
      ],
      contributions: [
        // List what you worked on, one item per line, e.g. "Designed the campaign's first 10 levels",
      ],
      images: [
        "images/projects/chronicles/1.png",
        "images/projects/chronicles/2.gif",
        "images/projects/chronicles/3.jpg",
      ],
    },
    {
      id: "vestige",
      category: "indie",
      name: "Vestige",
      role: "Lead Level Designer",
      summary: "A psychological thriller where each environment is sculpted to reflect the grief of the monster that rules it.",
      facts: { Role: "Lead level designer", Team: "Producer, artists & programmers", Timeframe: "9 weeks", Engine: "", Tools: "" },
      playUrl: "https://aieusa.itch.io/vestige",
      cover: "images/projects/vestige/cover.jpg",
      text: [
        "Vestige is a project that took place during my school's minor production. During this 9 week development process, I worked with the producer, artists, and programmers to ensure that this game had the looks, functionality, and immersion I was looking to give the player.",
        "Throughout the development of the game, I had taken inspiration not only from popular games such as red dead redemption but from real-life nature as well. Given that this was a psychological thriller game, I shaped each environment to fit the scenery and the mental state of the player or monster inhabiting the domain. The Maturnal for example lives in a mountainous region, however, the maternal also represents grief.",
        "To show this, I sculpted the mountain based on numerous references and then played into the theme by making the soul (object player needs to beat domain) held within a cradle surrounded by a picket fence. This is to represent the ideal life that the main character was hoping to have, but was never able to achieve.",
      ],
      contributions: [
        // List what you worked on, one item per line, e.g. "Designed the campaign's first 10 levels",
      ],
      images: [
        "images/projects/vestige/1.jpg",
        "images/projects/vestige/2.jpg",
        "images/projects/vestige/3.jpg",
      ],
    },
    {
      id: "cosmender",
      category: "indie",
      name: "Cosmender",
      role: "Level & Content Designer",
      summary: "A 48-hour game jam entry on the theme \"Sparkle\": I designed the map, greyboxed it and assembled the whole project.",
      facts: { Role: "Level & content designer", Team: "8 students", Timeframe: "2-day game jam", Engine: "Unity 3D", Tools: "Maya, Adobe Photoshop" },
      playUrl: "https://peterthe-geek.itch.io/cosmender",
      cover: "images/projects/cosmender/cover.jpg",
      text: [
        "Cosmender was a game that I, along with 7 other students made in our school's game jam. We had 2 days to create a game with the theme of \"Sparkle\". First and foremost, the other game designer and I both were in complete agreement when it came to the team getting to know each other before even touching on the game's idea. And so we had a group meeting where we were able to understand each other's strengths and weaknesses.",
        "This is undoubtedly what helped us make something so great in such a short amount of time. Once getting a solid idea for the game, I then took to pencil and paper and began structuring the layout of the map while getting input from the other designer every little bit.",
        "After taking into account the game's loop, core pillars, and how the player would initially react to getting tossed in the game, I was able to get a solid map sketched out and sent to the artists. I then proceeded to grey box, import models and textures, build materials in Unity, apply code to the player, interactables, make particle systems, and overall assemble the whole project.",
        "Once the project was done, this game got almost unanimous 10's across the board from the other students, and also impressed the class a year above us. This game was made in the Unity3D engine. All models provided by art students were made in Maya, along with texturing in Adobe Photoshop.",
      ],
      contributions: [
        // List what you worked on, one item per line, e.g. "Designed the campaign's first 10 levels",
      ],
      images: [
        "images/projects/cosmender/1.jpg",
        "images/projects/cosmender/2.gif",
        "images/projects/cosmender/3.jpg",
      ],
    },
    {
      id: "curse-of-fafnir",
      category: "indie",
      name: "The Curse of Fafnir",
      role: "Solo Developer",
      summary: "A Norse-mythology dungeon crawler with hand-animated sprites and all-original code.",
      facts: { Role: "Solo developer", Team: "Solo", Timeframe: "", Engine: "Unity 2D", Tools: "Aseprite" },
      playUrl: "",
      cover: "images/projects/curse-of-fafnir/cover.jpg",
      text: [
        "The Curse of Fafnir is a game based on Norse Mythology. I heard about the curse of Fafnir and it really piqued my interest, so I began to create a game about it. At the time I had been playing a lot of Binding of Isaac, so I decided to go with a dungeon crawler-type game. In this game, I went to the Unity asset store and purchased the dungeon tileset, along with 2d sprites.",
        "Although I purchased the sprites, I had to manually go in and create 4 frame loopable animations for each one I chose to use. This took some time and effort to get it all to match and look indifferent to the other animations, however, once the animations were done, it had looked amazing.",
        "In this game, I hand-animated sprites, wrote all of the code (health bars, combat, UI, etc.), worked with post-processing, and assembled the game in Unity2D. The art assets were animated through a steam app called Aseprite.",
      ],
      contributions: [
        // List what you worked on, one item per line, e.g. "Designed the campaign's first 10 levels",
      ],
      images: [
        "images/projects/curse-of-fafnir/1.gif",
        "images/projects/curse-of-fafnir/2.gif",
        "images/projects/curse-of-fafnir/3.png",
        "images/projects/curse-of-fafnir/4.png",
      ],
    },
    {
      id: "deciquest",
      category: "indie",
      name: "DeciQuest Remastered",
      role: "Producer & Lead Designer",
      summary: "A retro-inspired 2D adventure where I led a team of first-time artists and handled design, code and implementation.",
      facts: { Role: "Producer & lead designer", Team: "4 people", Timeframe: "~1 month (+ remaster)", Engine: "Unity 2D", Tools: "Pixilart" },
      playUrl: "",
      cover: "images/projects/deciquest/cover.jpg",
      text: [
        "DeciQuest Remastered is a passion project inspired by games I had grown up with. This game was made in about a month with a team of 3. In this game, I was the developer, level designer, artist, and programmer. In my team of 4, the other 3 were just starting out and because of that, they were only comfortable working on art for the game.",
        "That being said, I gave them tasks of certain art that had to be done by a certain time frame and as they worked those out, I began the coding and implementation into Unity. After the initial game was finished, I then touched it up about 6 months later with a few friends who had made some new art assets for the game, and now look visually more pleasing. The game was made in Unity2D and all art was done on an online website called Pixilart.",
      ],
      contributions: [
        // List what you worked on, one item per line, e.g. "Designed the campaign's first 10 levels",
      ],
      images: [
        "images/projects/deciquest/1.gif",
        "images/projects/deciquest/2.gif",
        "images/projects/deciquest/3.jpg",
      ],
    },
    {
      id: "shy-turtle",
      category: "indie",
      name: "The Shy Turtle",
      role: "Solo Developer",
      summary: "A 2.5-day music jam game about a self-conscious turtle, left open for players to interpret.",
      facts: { Role: "Solo developer", Team: "Solo", Timeframe: "~2.5-day game jam", Engine: "Unity 2D", Tools: "Pixilart" },
      playUrl: "https://jimjimgames.itch.io/the-shy-turtle",
      cover: "images/projects/shy-turtle/cover.jpg",
      text: [
        "This game was made for a game jam that lasted roughly 2 and a half days. I, along with the other contestants were all given the task of making a game that fits best with the given music. And so when I got the music, I listened to it over and over again until I just about had it memorized. I then made multiple prototypes throughout the first 70% of the game jam, however, I wasn't fond of any. It was then when I made a bunny image, that my friend teased me about it looking like a turtle.",
        "We then joked around for a bit about it and then it popped into my head, a game about a self-conscious turtle. This game in my head would be cute but also have a deeper meaning. And so I began to create it in the few hours I had left. I recolored some assets from the earlier prototypes and slapped them into the game and soon enough the game was finished.",
        "Throughout this game the player may view it however they would like to. Is this a shy turtle? Is this turtle playing hide and seek with me? Is this my pet turtle? All these questions allow for the player to form their own mental image of what the games narrative is like, allowing for a more personal experience during gameplay. The game was made in Unity2D and the assets were made online using Pixilart.",
      ],
      contributions: [
        // List what you worked on, one item per line, e.g. "Designed the campaign's first 10 levels",
      ],
      images: [
        "images/projects/shy-turtle/1.gif",
        "images/projects/shy-turtle/2.jpg",
        "images/projects/shy-turtle/3.png",
        "images/projects/shy-turtle/4.png",
        "images/projects/shy-turtle/5.png",
        "images/projects/shy-turtle/6.png",
      ],
    },
  ],

  /* ---------- About page ---------- */
  about: {
    title: "About me",
    text: [
      "My name is James Justice and I am a Game Designer/Developer. I specialize in anything Unity whether it be Unity2D, Unity 3D, and Unity OpenXR. I love making levels in games that draws the player in and keeps them engaged, whether it be by immersion in the level, or engagement in the story.",
      "Throughout my design experiences, I've found that What I love most when sculpting the game and the levels that reside within, is making it visually pleasing. I am passionate when it comes to making a good, memorable aesthetic that draws the player in and keeps them engaged, all while fitting in with the games theme and core pillars.",
      "Having been in Unity for the past 6 years, I have been able to experiment with particle systems, post-processing, lighting, animations, visual scripting, and more! I'm all about creating beautiful, immersive environments while keeping things optimized for the player's full enjoyment.",
    ],
    // Tools, grouped. Rename groups or move tools between them freely.
    toolGroups: [
      { title: "Engines & code",   tools: ["Unity 2D", "Unity 3D", "Unity OpenXR", "Bolt (Visual Scripting)", "Visual Studio (C#)"] },
      { title: "Art & design",     tools: ["Maya", "Aseprite", "Adobe Photoshop", "Figma"] },
      { title: "Production",       tools: ["Perforce (P4V)", "HacknPlan", "Trello", "Slack", "Microsoft Teams", "Itch.io"] },
      { title: "Docs & office",    tools: ["Microsoft Word", "Microsoft Excel", "Microsoft PowerPoint", "Microsoft Outlook", "Google Docs", "Google Sheets", "Google Forms"] },
    ],
    images: [
      "images/about/about-1.jpg",
      "images/about/about-2.gif",
      "images/about/about-3.gif",
      "images/about/about-4.jpg",
    ],
  },

  /* ---------- Image Gallery ----------
     link: the project id the picture belongs to (or leave it out). */
  gallery: {
    title: "Gallery",
    subtitle: "Screenshots from games I developed or helped develop. Click any image to enlarge it.",
    images: [
      { src: "images/gallery/01.gif", link: "curse-of-fafnir" },
      { src: "images/gallery/02.gif", link: "chronicles" },
      { src: "images/gallery/03.jpg" },
      { src: "images/gallery/04.jpg", link: "chronicles" },
      { src: "images/gallery/05.jpg", link: "chronicles" },
      { src: "images/gallery/06.gif", link: "revaria" },
      { src: "images/gallery/07.gif", link: "revaria" },
      { src: "images/gallery/08.jpg", link: "chronicles" },
      { src: "images/gallery/09.jpg", link: "deciquest" },
      { src: "images/gallery/10.gif", link: "cosmender" },
      { src: "images/gallery/11.jpg", link: "vestige" },
      { src: "images/gallery/12.jpg", link: "chronicles" },
      { src: "images/gallery/13.jpg", link: "vestige" },
      { src: "images/gallery/14.gif" },
      { src: "images/gallery/15.jpg" },
      { src: "images/gallery/16.jpg", link: "cosmender" },
      { src: "images/gallery/17.jpg", link: "chronicles" },
      { src: "images/gallery/18.jpg" },
      { src: "images/gallery/19.gif", link: "curse-of-fafnir" },
      { src: "images/gallery/20.jpg", link: "vestige" },
      { src: "images/gallery/21.jpg" },
      { src: "images/gallery/22.gif", link: "revaria" },
      { src: "images/gallery/23.jpg" },
      { src: "images/gallery/24.jpg", link: "cosmender" },
      { src: "images/gallery/25.jpg", link: "deciquest" },
      { src: "images/gallery/26.jpg", link: "deciquest" },
      { src: "images/gallery/27.jpg", link: "revaria" },
      { src: "images/gallery/28.jpg", link: "revaria" },
      { src: "images/gallery/29.jpg", link: "vestige" },
      { src: "images/gallery/30.jpg", link: "deciquest" },
      { src: "images/gallery/31.gif", link: "curse-of-fafnir" },
      { src: "images/gallery/32.jpg", link: "cosmender" },
      { src: "images/gallery/33.jpg", link: "chronicles" },
      { src: "images/gallery/34.jpg", link: "vestige" },
      { src: "images/gallery/35.jpg", link: "revaria" },
    ],
  },

  /* ---------- Footer ----------  {year} becomes the current year. */
  footer: "© {year} James Justice",
};
