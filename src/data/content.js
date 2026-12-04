export const content = {
  names: {
    girlfriend: 'Dinar',
    sender: 'Bagus',
  },

  opening: {
    heading: 'A letter for you',
    subheading: 'A tender keepsake waiting in ink',
    ctaLabel: 'Tap to open',
    creditPrefix: 'made by',
    envelopeAriaLabel: 'Open your sealed letter',
  },

  hero: {
    headingLine1: 'For The Prettiest Girl',
    headingLine2: 'In The World',
    musicLabel: 'Play Music',
    musicHint: 'Listen while you read...',
    scrollHint: 'Scroll down to unfold',
  },

  music: {
    title: 'Slide Away',
    artist: 'Oasis',
    cover: '/images/cover.jpg',
    coverAlt: 'Album cover placeholder for our song',
    // Drop your MP3 in /public/audio/song.mp3 (or change this path).
    // Missing files are handled gracefully without crashing.
    audioSrc: '/audio/song.mp3',
    unavailableText: 'Song preview unavailable',
    playAriaLabel: 'Play music',
    pauseAriaLabel: 'Pause music',
    progressAriaLabel: 'Music playback progress',
  },

  letter: {
    heading: 'Love Letters For You',
    greeting: 'Dear Dinar,',
    paragraphs: [
      'I found you completely by accident and honestly, I still didn’t see it coming. It happened at a time when I wasn’t really interested in dating anyone, yet meeting you changed my mind entirely. What started as a simple acquaintance and conversations that only happened because of Alex and Wawa slowly grew into something much closer and deeper over time.',
      'Moving forward, I don’t want us to stay “just friends” anymore. I want more with you. I want us to build something healthy together: a space where we truly understand each other, care deeply, put our egos aside, and become a safe place to rest along with so much more than I could ever fit into these words.',
      'That’s everything I’ve been wanting to tell you. Thank you for taking the time to read this, Dinar.',
    ],
    signature: 'Ayik',
  },

  reasonsSection: {
    heading: `Reasons Why You're So Special To Me`,
  },

  reasons: [
    {
      number: '01',
      title: 'The Way You Smile',
      description:
        'The way you smile makes the whole world feel right again. Even after the heaviest days, one look is enough to lift the weight right off.',
    },
    {
      number: '02',
      title: 'The Way You Talk',
      description:
        'I love how soft and thoughtful you sound whenever you speak. And when you get carried away telling me stories, I could listen forever.',
    },
    {
      number: '03',
      title: 'The Way You Act Angry, Cute, Clingy',
      description:
        'Your playful moods, soft side, and grace in handling everything make you unforgettable. Simply being yourself makes life feel more alive.',
    },
    {
      number: '04',
      title: 'The Way You Notice Everything',
      description:
        'You never miss even the smallest details about me. Those quiet gestures always leave me feeling deeply cared for and genuinely loved.',
    },
    {
      number: '05',
      title: 'A Home When I Need To Lean On',
      description:
        'You’ve become the home where I can finally rest and share everything on my mind. Being with you brings a sense of comfort and safety.',
    },
  ],

  gallerySection: {
    heading: 'About You',
    subheading: 'Some picture of you',
    openPhotoAriaPrefix: 'View memory:',
    dialogAriaLabel: 'Photo viewer',
    closeAriaLabel: 'Close photo viewer',
    prevAriaLabel: 'Previous photo',
    nextAriaLabel: 'Next photo',
    imageUnavailableText: 'Photo unavailable',
  },

  gallery: [
    {
      id: 1,
      src: '/images/gallery/image-1.jpeg',
      alt: 'Memory 1: Golden hour in the meadow',
      caption: 'First time you send me a photo',
      dateLabel: 'Aug 29 • 11:00 AM',
      width: 600,
      height: 780,
    },
    {
      id: 2,
      src: '/images/gallery/image-2.jpeg',
      alt: 'Memory 2: Coffee cups and quiet laughter',
      caption: 'First time you sent me a coffee',
      dateLabel: 'Fore Coffee',
      width: 600,
      height: 660,
    },
    {
      id: 3,
      src: '/images/gallery/photo-03.svg',
      alt: 'Memory 3: Your favorite bookshop corner',
      caption: 'When we had to fix a problem',
      width: 600,
      height: 840,
    },
    {
      id: 4,
      src: '/images/gallery/image-4.jpeg',
      alt: 'Memory 4: Pressed autumn camellia',
      caption: 'When you bought me these food that I never try before',
      dateLabel: 'Chikuro & Solaria',
      width: 600,
      height: 600,
    },
    {
      id: 5,
      src: '/images/gallery/image-5.jpeg',
      alt: 'Memory 5: When it suddenly rained',
      caption: 'My Dinar Kecil',
      width: 600,
      height: 660,
    },
    {
      id: 6,
      src: '/images/gallery/image-6.jpeg',
      alt: 'Memory 6: By the ocean at dusk',
      caption: 'Our First Photobooth',
      width: 600,
      height: 900,
    },
    {
      id: 7,
      src: '/images/gallery/photo-07.svg',
      alt: 'Memory 7: Hand in hand at the market',
      caption: 'When we first met',
      dateLabel: 'Coming Soon',
      width: 600,
      height: 720,
    },
    {
      id: 8,
      src: '/images/gallery/photo-08.svg',
      alt: 'Memory 8: The smile I never forget',
      caption: 'First photobooth in real life',
      dateLabel: 'Coming Soon',
      width: 600,
      height: 780,
    },
  ],

  proposal: {
    headingLine1: 'And now, do you want to be my',
    headingHighlight: 'Girlfriend?',
    subheading:
      'Everything I wrote and felt has quietly led to this one question.',
    yesLabel: 'Yes, Forever',
    yesAriaLabel: 'Yes, be my girlfriend',
    noInitialLabel: 'No',
    noAriaDescription:
      'Playful button that moves away whenever you try to press it',
    footerText: 'All this, is for you My Dinar',
    noTaunts: [
      'Are you sure?',
      'Apa Iya?',
      'Wleee',
      'Still no?',
    ],
  },

  celebration: {
    tapeLabel: 'Love U',
    chipLabel: 'Promise Accepted',
    headingLine1: 'Finally We’re Official,',
    headingHighlight: 'Thankyou So Much Sayang',
    subheading: 'From today, let’s start our journey together ya sayang.',
    signOffPrefix: 'From your man,',
    imageUnavailableText: 'Photo unavailable',
    photo: '/images/image-9.jpg',
    photoAlt: 'Celebration photo placeholder of us together',
    caption: 'Our day one',
    width: 800,
    height: 800,
  },
}
