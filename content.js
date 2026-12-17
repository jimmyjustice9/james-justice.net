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

  /* ---------- Contact links (footer icons and the About page). Icons: https://fontawesome.com/icons ---------- */
  contacts: [
    { label: "itch.io", url: "https://jimjimgames.itch.io/", icon: "fa-brands fa-itch-io", color: "#FA5C5C" },
    {
      label: "LinkedIn",
      url: "https://www.linkedin.com/in/james-justice-23xr/",
      icon: "fa-brands fa-linkedin-in",
      color: "#0A9BFF",
    },
    {
      label: "Instagram",
      url: "https://www.instagram.com/_jimmy_justice_/",
      icon: "fa-brands fa-instagram",
      color: "#FF99F5",
    },
    { label: "Email", url: "mailto:jamesjgamedesign@gmail.com", icon: "fa-solid fa-envelope", color: "#7DFFE8" },
    { label: "Phone", url: "tel:4254041255", icon: "fa-solid fa-phone", color: "#5BE35B" },
  ],

  /* ---------- Home page: slideshow images and The Pitch ---------- */
  home: {
    pitch: {
      title: "",
      headline: "OVER A DECADE OF GAME DEVELOPMENT",
      text: "I'm a Game Designer first, multi-tool second. I specialize in Game Design, however with my indie experience I also am competent with C#, UI/UX, general art, and of course Unity, with over a decade of experience.",
    },
    slideshowSeconds: 5,
    slideshow: [
      "images/home/slide-01.jpg",
      "images/home/slide-02.jpg",
      "images/home/slide-03.jpg",
      "images/home/slide-04.gif",
      "images/home/slide-05.gif",
      "images/home/slide-06.gif",
      "images/home/slide-07.gif",
      "images/home/slide-08.gif",
      "images/home/slide-09.gif",
      "images/home/slide-10.jpg",
      "images/home/slide-11.jpg",
      "images/home/slide-12.jpg",
      "images/home/slide-13.gif",
    ],
  },

  /* ---------- Work categories, in the order they appear ---------- */
  categories: [
    { id: "professional", title: "Professional work" },
    { id: "indie", title: "Indie work" },
  ],

  /* ---------- Projects: one block per project, in the order they appear ---------- */
  projects: [
    {
      id: "rift-wars",
      category: "professional",
      name: "Rift Wars",
      role: "Reflection Games",
      summary: "A free-to-play PvP auto-battler for mobile where players draft a squad, merge units and battle other players.",
      facts: {
        Studio: "Reflection Games (Seattle)",
        Role: "Game Designer II",
        Timeframe: "2025 – present",
        Platforms: "iOS, Android",
        Engine: "Unity 3D",
        Tools: "Unity | GitHub | Visual Studios | Google Suite | Trello | Mixpanel | Custom Dashboards | Claude Code",
      },
      playUrl: "",
      links: [
        { label: "App Store", url: "https://apps.apple.com/us/app/rift-wars-merge-arena/id6753829850" },
        { label: "Google Play", url: "https://play.google.com/store/apps/details?id=com.reflectiongames.auto.android" },
        { label: "Reflection Games", url: "https://www.reflection.games/home" },
      ],
      cover: "images/projects/rift-wars/cover.png",
      text: [
        "Rift Wars was a spinoff idea formed from Mutant Forge, built with our in-game node-based scripting tools. After a few months of design iteration, and a few more months of development, Rift Wars went Worldwide halfway through 2025.",
        "Around Q2 of 2026, we started using Claude to help with the more tedious parts of the job. During this, I used Claude Code to debug, prop up feature tests, automate certain processes, and more.",
      ],
      contributions: [
        "Designed various game features (Boss design, F2P ad systems, Live-Ops events, and more)",
        "Live-Ops design & support",
        "Created features with node-based scripting",
        "Led in-person playtest sessions",
        "UI/UX design",
        "Art implementation",
        "Feature implementation & adjustments (C#)",
        "Created & managed socials (Squarespace, Discord, Twitch)",
        "Unity engine development (Wiring up animations, scripting, prefab work, etc.)",
      ],
      images: [
        "images/projects/rift-wars/1.jpg",
        "images/projects/rift-wars/2.webp",
        "images/projects/rift-wars/3.webp",
        "images/projects/rift-wars/4.webp",
      ],
    },
    {
      id: "mutant-forge",
      category: "professional",
      name: "Mutant Forge",
      role: "Reflection Games",
      summary: "A free-to-play real-time strategy battler from Reflection Games where players forge, clone and mutate their units.",
      facts: {
        Studio: "Reflection Games (Seattle)",
        Role: "Level Designer | Game Designer",
        Timeframe: "2022 – 2025",
        Platforms: "iOS, Android",
        Engine: "Unity 3D",
        Tools: "Unity | GitHub | Visual Studios | Google Suite | Trello | Mixpanel | Custom Dashboards",
      },
      playUrl: "",
      links: [
        {
          label: "Archived Mutant Forge site",
          url: "https://web.archive.org/web/20240321071342/https://www.mutantforge.com/",
        },
      ],
      cover: "images/projects/mutant-forge/cover.webp",
      text: [
        "I started working on Mutant Forge as a Level Designer. As time went on, I began to utilize my many other skills  to help progress the game's development. During this project I was promoted to Game Designer, and was able to fully branch out to other disciplines when they needed help.",
      ],
      contributions: [
        "Designed hundreds of custom levels",
        "Helped create our design directions",
        "Implemented various art assets",
        "Developed minor game features in C#",
        "Created features with node-based scripting",
        "Led in-person playtest sessions",
        "Unity development (UI, Prefabs, Scripting)",
        "Created and managed socials (Squarespace website, Discord)",
      ],
      images: [
        "images/projects/mutant-forge/1.webp",
        "images/projects/mutant-forge/2.webp",
        "images/projects/mutant-forge/3.webp",
        "images/projects/mutant-forge/4.webp",
      ],
    },
    {
      id: "revaria",
      category: "indie",
      name: "Project: Revaria",
      role: "Solo Developer",
      summary: "A hand-crafted VR roguelite built with Unity's OpenXR plugin and XR Interaction Toolkit.",
      facts: {
        Role: "Solo developer",
        Team: "Solo",
        Timeframe: "In development",
        Engine: "Unity (OpenXR, XR Interaction Toolkit)",
        Tools: "",
      },
      playUrl: "https://jimjimgames.itch.io/project-revaria",
      cover: "images/projects/revaria/cover.jpg",
      text: [
        "Project Revaria is a passion project I started working on after becoming comfortable with Unity's OpenXR Plugin and XR Interaction Toolkit. Currently in it's early stages of development, I have created everything for the game so far besides most of the artwork.",
        "This game will play like a RogueLite with some adventuring aspects in it. Being a RogueLite, I want to keep the areas hand-crafted so for the dungeons, I will be making multiple floors and layouts which will allow me to do a lot of fun experiments with the level design in the game.",
        "Throughout making this game, I have learned more and more about Unity's OpenXR, Unity's XR Interaction Toolkit, VR interactions with things such as grabbing, UI, hitboxes, sockets, and more. The more I add to this project, the more I find out about how much VR can really do.",
      ],
      contributions: [],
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
      facts: {
        Role: "Solo developer",
        Team: "Solo",
        Timeframe: "~7 months",
        Engine: "Unity 3D",
        Tools: "Maya, Adobe Photoshop",
      },
      playUrl: "https://jimjimgames.itch.io/chronicles-yamato-takeru",
      cover: "images/projects/chronicles/cover.jpg",
      text: [
        "Chronicles is a game made within the time span of roughly 7 months. Everything in the game aside from the audio and text font was all made by me. This game follows the Japanese Chronicles accurately according to what was written. Chronicles gave me the ability to create multiple different levels with a ton of different lighting and post-processing effects, allowing for a variety of environments. This game was built in Unity 3D and all the textures were made with Adobe Photoshop. All models were made in Autodesk Maya.",
        "Throughout making this game, it had shown me things such as all documentation (LDD, GDD, Asset Lists, etc.) as well as simple sketches and just how far they can take you if done correctly. This game has helped my ability to incorporate story and narrative within a playable game, making it something that the player is able to immerse themselves in. Everything from the main theme, to the footsteps, and even the dirt textures and leaf shapes were all taken into consideration not just for visuals, but also when it came to how this would all help improve the gameplay experience for the player.",
      ],
      contributions: [],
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
      facts: {
        Role: "Lead level designer",
        Team: "Producer, artists & programmers",
        Timeframe: "9 weeks",
        Engine: "",
        Tools: "",
      },
      playUrl: "https://aieusa.itch.io/vestige",
      cover: "images/projects/vestige/cover.jpg",
      text: [
        "Vestige is a project that took place during my school's minor production. During this 9 week development process, I worked with the producer, artists, and programmers to ensure that this game had the looks, functionality, and immersion I was looking to give the player.",
        "Throughout the development of the game, I had taken inspiration not only from popular games such as red dead redemption but from real-life nature as well. Given that this was a psychological thriller game, I shaped each environment to fit the scenery and the mental state of the player or monster inhabiting the domain. The Maturnal for example lives in a mountainous region, however, the maternal also represents grief.",
        "To show this, I sculpted the mountain based on numerous references and then played into the theme by making the soul (object player needs to beat domain) held within a cradle surrounded by a picket fence. This is to represent the ideal life that the main character was hoping to have, but was never able to achieve.",
      ],
      contributions: [],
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
      facts: {
        Role: "Level & content designer",
        Team: "8 students",
        Timeframe: "2-day game jam",
        Engine: "Unity 3D",
        Tools: "Maya, Adobe Photoshop",
      },
      playUrl: "https://peterthe-geek.itch.io/cosmender",
      cover: "images/projects/cosmender/cover.jpg",
      text: [
        "Cosmender was a game that I, along with 7 other students made in our school's game jam. We had 2 days to create a game with the theme of \"Sparkle\". First and foremost, the other game designer and I both were in complete agreement when it came to the team getting to know each other before even touching on the game's idea. And so we had a group meeting where we were able to understand each other's strengths and weaknesses.",
        "This is undoubtedly what helped us make something so great in such a short amount of time. Once getting a solid idea for the game, I then took to pencil and paper and began structuring the layout of the map while getting input from the other designer every little bit.",
        "After taking into account the game's loop, core pillars, and how the player would initially react to getting tossed in the game, I was able to get a solid map sketched out and sent to the artists. I then proceeded to grey box, import models and textures, build materials in Unity, apply code to the player, interactables, make particle systems, and overall assemble the whole project.",
        "Once the project was done, this game got almost unanimous 10's across the board from the other students, and also impressed the class a year above us. This game was made in the Unity3D engine. All models provided by art students were made in Maya, along with texturing in Adobe Photoshop.",
      ],
      contributions: [],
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
      facts: {
        Role: "Solo developer",
        Team: "Solo",
        Timeframe: "",
        Engine: "Unity 2D",
        Tools: "Aseprite",
      },
      playUrl: "",
      cover: "images/projects/curse-of-fafnir/cover.jpg",
      text: [
        "The Curse of Fafnir is a game based on Norse Mythology. I heard about the curse of Fafnir and it really piqued my interest, so I began to create a game about it. At the time I had been playing a lot of Binding of Isaac, so I decided to go with a dungeon crawler-type game. In this game, I went to the Unity asset store and purchased the dungeon tileset, along with 2d sprites.",
        "Although I purchased the sprites, I had to manually go in and create 4 frame loopable animations for each one I chose to use. This took some time and effort to get it all to match and look indifferent to the other animations, however, once the animations were done, it had looked amazing.",
        "In this game, I hand-animated sprites, wrote all of the code (health bars, combat, UI, etc.), worked with post-processing, and assembled the game in Unity2D. The art assets were animated through a steam app called Aseprite.",
      ],
      contributions: [],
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
      facts: {
        Role: "Producer & lead designer",
        Team: "4 people",
        Timeframe: "~1 month (+ remaster)",
        Engine: "Unity 2D",
        Tools: "Pixilart",
      },
      playUrl: "",
      cover: "images/projects/deciquest/cover.jpg",
      text: [
        "DeciQuest Remastered is a passion project inspired by games I had grown up with. This game was made in about a month with a team of 3. In this game, I was the developer, level designer, artist, and programmer. In my team of 4, the other 3 were just starting out and because of that, they were only comfortable working on art for the game.",
        "That being said, I gave them tasks of certain art that had to be done by a certain time frame and as they worked those out, I began the coding and implementation into Unity. After the initial game was finished, I then touched it up about 6 months later with a few friends who had made some new art assets for the game, and now look visually more pleasing. The game was made in Unity2D and all art was done on an online website called Pixilart.",
      ],
      contributions: [],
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
      facts: {
        Role: "Solo developer",
        Team: "Solo",
        Timeframe: "~2.5-day game jam",
        Engine: "Unity 2D",
        Tools: "Pixilart",
      },
      playUrl: "https://jimjimgames.itch.io/the-shy-turtle",
      cover: "images/projects/shy-turtle/cover.jpg",
      text: [
        "This game was made for a game jam that lasted roughly 2 and a half days. I, along with the other contestants were all given the task of making a game that fits best with the given music. And so when I got the music, I listened to it over and over again until I just about had it memorized. I then made multiple prototypes throughout the first 70% of the game jam, however, I wasn't fond of any. It was then when I made a bunny image, that my friend teased me about it looking like a turtle.",
        "We then joked around for a bit about it and then it popped into my head, a game about a self-conscious turtle. This game in my head would be cute but also have a deeper meaning. And so I began to create it in the few hours I had left. I recolored some assets from the earlier prototypes and slapped them into the game and soon enough the game was finished.",
        "Throughout this game the player may view it however they would like to. Is this a shy turtle? Is this turtle playing hide and seek with me? Is this my pet turtle? All these questions allow for the player to form their own mental image of what the games narrative is like, allowing for a more personal experience during gameplay. The game was made in Unity2D and the assets were made online using Pixilart.",
      ],
      contributions: [],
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
    sections: [
      {
        title: "Game Dev",
        text: [
          "Hey! I'm James Justice, and I am a Game Designer/Developer. I have over a decade of experience making video games. My game development obsession started when I was a kid, and I never grew out of it!",
          "My skills specialize in Game Design. However, I like to make it known that I am a multi-tool. In my indie dev experience, I have learned 3D/2D art & animation, C#, UI/UX, and just about everything else under the sun. A more specific breakdown of my skills are listed at the bottom of this page.",
        ],
      },
      {
        title: "Personal",
        text: [
          "Aside from Game Design & Development, here's a quick summary of me!",
          "Similar my game development skills, I also have many hobbies. I love cars, and currently own a 2012 Golf R, which I'm continuously modifying.  I also enjoy cooking, sewing, Lego's, and my current obsession Magic the Gathering.",
          "And on top of game development, I'm of course an avid gamer and collector! I own 2 N64's, 3 Wii's, a Gameboy Advanced SP, and an original Gameboy. I also own all Pokemon games for the Gameboy -> Gameboy Advanced, although I still don't have my hands on Crystal.",
          "The last thing I'd say about me, is that I am very big on socialization and branching out of my comfort zone. Nothing has been too daunting for me, and I'm always excited to learn when I'm unfamiliar.",
        ],
      },
    ],
    toolGroups: [
      {
        title: "Engines & code",
        tools: ["Unity 2D", "Unity 3D", "Unity OpenXR", "Visual Studio (C#)", "Claude Code"],
      },
      {
        title: "Art & design",
        tools: ["Maya", "Aseprite", "Adobe Photoshop", "Figma", "Mirva"],
      },
      {
        title: "Production",
        tools: [
          "Perforce (P4V)",
          "HacknPlan",
          "Trello",
          "Slack",
          "Microsoft Teams",
          "Itch.io",
          "Mixpanel",
          "Squarespace",
        ],
      },
      {
        title: "Docs & office",
        tools: [
          "Microsoft Word",
          "Microsoft Excel",
          "Microsoft PowerPoint",
          "Microsoft Outlook",
          "Google Docs",
          "Google Sheets",
          "Google Forms",
        ],
      },
    ],
    images: [],
  },

  /* ---------- Gallery page (link = the project id an image opens) ---------- */
  gallery: {
    title: "Gallery",
    subtitle: "Screenshots from games I developed or helped develop. Click any image to enlarge it.",
    images: [
      { src: "images/projects/rift-wars/1.jpg", link: "rift-wars" },
      { src: "images/projects/rift-wars/2.webp", link: "rift-wars" },
      { src: "images/projects/rift-wars/3.webp", link: "rift-wars" },
      { src: "images/projects/rift-wars/4.webp", link: "rift-wars" },
      { src: "images/projects/mutant-forge/1.webp", link: "mutant-forge" },
      { src: "images/projects/mutant-forge/2.webp", link: "mutant-forge" },
      { src: "images/projects/mutant-forge/3.webp", link: "mutant-forge" },
      { src: "images/projects/mutant-forge/4.webp", link: "mutant-forge" },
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

  /* ---------- Footer text ({year} becomes the current year) ---------- */
  footer: "© {year} James Justice",
};
