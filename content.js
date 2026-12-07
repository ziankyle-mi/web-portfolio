// Edit this single file to replace placeholders with your real info, links, and photos.
window.PORTFOLIO_DATA = {
  profile: {
    name: "Manuel Zian Kyle Piangco",
    shortName: "Zian Kyle",
    email: "ziankyle.mi@gmail.com",
    availability: "3rd-yr ComSci · Open for freelance",
    portraitSrc: "assets/portrait.jpg",
    portraitAlt: "Portrait of Manuel Zian Kyle Piangco",
    bioLead: "I'm a 3rd-year",
    bioPills: [
      { icon: "code", text: "ComSci student" },
      { icon: "globe", text: "websites & UI" },
      { icon: "layers", text: "automation" }
    ],
    bioMiddle: "and freelancer building",
    bioEnd: "along with thesis and school projects.",
    bioPersonalIntro: "Outside of school and client work, I keep a section for",
    bioPersonalLink: "hobbies & life",
    bioPersonalTail: "further down the page.",
    socialHint: ""
  },

  socials: [
    { label: "github", href: "https://github.com/ziankyle-mi" },
    { label: "linkedin", href: "https://www.linkedin.com/in/ziankyle-piangco-1166a043b/" },
    { label: "instagram", href: "https://www.instagram.com/ziankyle.mi/" }
  ],

  highlights: [
    {
      icon: "briefcase",
      title: "3rd-Year ComSci",
      subtitle: "Student & Freelancer"
    },
    {
      icon: "sparkles",
      title: "Web, UI & Automation",
      subtitle: "Thesis, school & client builds"
    },
    {
      icon: "compass",
      title: "Personal Wing",
      subtitle: "Hobbies & life outside work",
      href: "#personal"
    }
  ],

  metrics: [
    { value: "3rd Yr", label: "BS Computer Science", href: "#experience" },
    { value: "Open", label: "Freelance & thesis builds", href: "#projects" },
    { value: "5", label: "Core hobbies & interests", href: "#hobbies" }
  ],

  projects: [
    {
      title: "LostLink",
      year: "2026",
      role: "Web App",
      summary: "Campus lost-and-found web app for DLSAU built with Astro and Supabase. Handles item reports, photo uploads, and admin claim verification on PostgreSQL.",
      stack: ["Astro", "Supabase", "PostgreSQL"],
      liveUrl: "https://lostlink-mi.pages.dev",
      repoUrl: "",
      previewSrc: "assets/projects/lostlink.png"
    },
    {
      title: "AccessV2",
      year: "2026",
      role: "LMS Platform",
      summary: "Room-based learning platform on Astro, PostgreSQL, and Cloudflare. Splits each class into its own workspace with notes, flashcards, and AI study help tied to course material.",
      stack: ["Astro", "PostgreSQL", "Cloudflare"],
      liveUrl: "https://accessv2.pages.dev",
      repoUrl: "",
      previewSrc: "assets/projects/accessv2.png"
    },
    {
      title: "HackaPH",
      year: "2025",
      role: "Automation & Web",
      summary: "Hackathon tracker for Philippine and global events. A Python scraper pulls listings from developer platforms and feeds a static HTML, CSS, and JavaScript board with instant filtering.",
      stack: ["Python", "JavaScript", "HTML & CSS"],
      liveUrl: "https://hackaph.pages.dev/?mode=ph",
      repoUrl: "https://github.com/ziankyle-mi/HackaPH",
      previewSrc: "assets/projects/hackaph.png"
    },
    {
      title: "Skilled",
      year: "2025",
      role: "Web Directory",
      summary: "Searchable directory of agent skills and developer tools built in plain HTML, CSS, and JavaScript. Runs instant client-side search with no framework or build step.",
      stack: ["HTML", "CSS", "JavaScript"],
      liveUrl: "https://skilled-mi.pages.dev/",
      repoUrl: "https://github.com/ziankyle-mi/skilled",
      previewSrc: "assets/projects/skilled.png"
    },
    {
      title: "LARP (Local AI Refinement Platform)",
      year: "2025",
      role: "Hackathon Build",
      summary: "Offline terminal AI workspace and prompt refiner built in Python on top of local Ollama (Gemma 3 4B). Keyboard-driven and runs locally without sending prompts to the cloud.",
      stack: ["Python", "Ollama", "Terminal"],
      liveUrl: "",
      repoUrl: "https://github.com/huwaffle/LARP-HACK",
      previewSrc: "assets/projects/larp.png"
    },
    {
      title: "Trying to Read Again",
      year: "2025",
      role: "Reader App",
      summary: "Minimal EPUB and PDF reader in JavaScript built for long novels and dense study readings without distracting chrome.",
      stack: ["EPUB", "PDF", "JavaScript"],
      liveUrl: "",
      repoUrl: "https://github.com/ziankyle-mi/tryingtoreadagain",
      previewSrc: ""
    }
  ],

  experience: [
    {
      role: "Freelance Developer & UI Designer",
      company: "Independent",
      period: "Present",
      summary: "Design and build custom websites, UI layouts, Python automation scripts, and full-stack thesis or school systems for student and independent clients. Handle everything from Figma wireframes to database setup and deployment."
    },
    {
      role: "BS Computer Science (3rd Year)",
      company: "De La Salle Araneta University",
      period: "Present",
      summary: "Coursework in software engineering, data structures, and database systems, alongside campus tools like LostLink and hackathon builds such as LARP."
    }
  ],

  stack: [
    { group: "Web & Frontend", items: ["HTML", "CSS", "JavaScript", "Astro", "Tailwind CSS"] },
    { group: "Backend & Data", items: ["Python", "PostgreSQL", "Supabase", "Cloudflare"] },
    { group: "UI & Automation", items: ["Figma", "Git & GitHub", "Workflow Automation", "Ollama"] }
  ],

  recommendations: [
    {
      name: "Anonymous",
      context: "Facebook",
      quote: "5 star ka sakin pare",
      proofSrc: "",
      proofUrl: ""
    },
    {
      name: "Anonymous",
      context: "Messenger",
      quote: "Professional and accommodating.",
      proofSrc: "",
      proofUrl: ""
    },
    {
      name: "Anonymous",
      context: "Facebook",
      quote: "This dude made my life easier",
      proofSrc: "",
      proofUrl: ""
    }
  ],

  hobbies: [
    {
      icon: "book",
      title: "Reading",
      category: "Mind",
      cadence: "Daily",
      note: "Mostly Dostoevsky, Cormac McCarthy, Nietzsche, and Alexandre Dumas. Favorites include The Brothers Karamazov, The Idiot, The Metamorphosis, and The Count of Monte Cristo."
    },
    {
      icon: "pen",
      title: "Writing",
      category: "Creative",
      cadence: "Weekly",
      note: "Notes, reflections, and short essays written to think more clearly."
    },
    {
      icon: "terminal",
      title: "Programming",
      category: "Building",
      cadence: "Ongoing",
      note: "Side projects, small scripts, and UI experiments outside of school requirements."
    },
    {
      icon: "columns",
      title: "Philosophy",
      category: "Mind",
      cadence: "Ongoing",
      note: "Reading Nietzsche and existential writers on meaning, ethics, and how to live."
    },
    {
      icon: "crown",
      title: "Chess",
      category: "Mind",
      cadence: "Spare time",
      note: "Playing blitz games and solving puzzles to unwind."
    }
  ],

  shelves: [
    {
      title: "Books",
      ratio: "book",
      subtitle: "Novels I keep coming back to",
      items: [
        { title: "The Brothers Karamazov", sub: "Dostoevsky", coverSrc: "assets/covers/book-karamazov.jpg" },
        { title: "The Idiot", sub: "Dostoevsky", coverSrc: "assets/covers/book-idiot.jpg" },
        { title: "The Metamorphosis", sub: "Kafka", coverSrc: "assets/covers/book-metamorphosis.jpg" },
        { title: "The Count of Monte Cristo", sub: "Dumas", coverSrc: "assets/covers/book-monte-cristo.jpg" }
      ]
    },
    {
      title: "Music",
      ratio: "album",
      subtitle: "Albums always on repeat",
      items: [
        { title: "Abbey Road", sub: "The Beatles", coverSrc: "assets/covers/music-abbey-road.jpg" },
        { title: "Graduation", sub: "Kanye West", coverSrc: "assets/covers/music-graduation.jpg" },
        { title: "In Rainbows", sub: "Radiohead", coverSrc: "assets/covers/music-in-rainbows.jpg" },
        { title: "Currents", sub: "Tame Impala", coverSrc: "assets/covers/music-currents.jpg" },
        { title: "Blonde", sub: "Frank Ocean", coverSrc: "assets/covers/music-blonde.jpg" }
      ]
    },
    {
      title: "Anime",
      ratio: "poster",
      subtitle: "Shows I rewatch and recommend",
      items: [
        { title: "Monster", sub: "Urasawa", coverSrc: "assets/covers/anime-monster.jpg" },
        { title: "Attack on Titan", sub: "Isayama", coverSrc: "assets/covers/anime-aot.jpg" },
        { title: "One Piece", sub: "Oda", coverSrc: "assets/covers/anime-one-piece.jpg" },
        { title: "Erased", sub: "Sanbe", coverSrc: "assets/covers/anime-erased.jpg" },
        { title: "Black Clover", sub: "Tabata", coverSrc: "assets/covers/anime-black-clover.jpg" },
        { title: "My Hero Academia", sub: "Horikoshi", coverSrc: "assets/covers/anime-mha.jpg" }
      ]
    }
  ],

  lifeThings: [
    { label: "Favorite Authors", value: "Fyodor Dostoevsky, Cormac McCarthy, Friedrich Nietzsche, Alexandre Dumas" },
    { label: "Also On Repeat", value: "Pink Floyd (The Dark Side of the Moon) and late-night study playlists" },
    { label: "School", value: "De La Salle Araneta University" }
  ],

  now: [
    { key: "Studying", value: "3rd-year Computer Science coursework and projects" },
    { key: "Freelancing", value: "Taking on websites, UI design, automation, and thesis or school builds" },
    { key: "Reading & Writing", value: "Working through Russian literature, philosophy notes, and short essays" }
  ]
};
