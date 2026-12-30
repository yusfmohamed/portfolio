/* ═════════ DATA — edit this part ═════════
   PROJECTS: each project page   CARDS: the numbered grid (image: null = big text card)
   STATEMENT: the big sentence ({0},{1}… show INLINE pictures)   w/h = picture size in pixels */

var STATEMENT = "Cairo-based {0} graphic designer working across music, {1} merch, {2} posters and 3D. {3} I turn sound and culture {4} into pictures {5} people remember.";

var INLINE = [
  {
    "src": "assets/artworks/artwork1.jpg",
    "w": 3000,
    "h": 3000,
    "alt": "Official artwork 1"
  },
  {
    "src": "img/seniors/Front-SIS.png",
    "w": 2342,
    "h": 2692,
    "alt": "Seniors kit — T-shirt front"
  },
  {
    "src": "assets/cairoke_poster.jpg",
    "w": 1080,
    "h": 1080,
    "alt": "Cairoke poster"
  },
  {
    "src": "assets/3D/Render2.png",
    "w": 1080,
    "h": 1920,
    "alt": "CGI 02",
    "video": "https://www.instagram.com/reel/DAQ794HtPtz/"
  },
  {
    "src": "img/my-artworks/art-06.webp",
    "w": 750,
    "h": 914,
    "alt": "Artwork 6"
  },
  {
    "src": "img/my-artworks/art-02.webp",
    "w": 1024,
    "h": 1024,
    "alt": "Artwork 2"
  }
];

var SERVICES = [
  [
    "Poster design",
    "Official posters for concerts, releases and events, with strong type and cinematic visuals."
  ],
  [
    "Cover artwork",
    "Album and single artwork and visual identity pieces for artists and labels."
  ],
  [
    "Social content",
    "Posts and stories that stay consistent with an artist's or brand's identity."
  ],
  [
    "Merch + seniors kits",
    "Apparel, banners, identity templates and keepsakes designed as one package."
  ],
  [
    "3D + motion",
    "Product CGI, logo animation and motion renders made in Blender."
  ],
  [
    "Live stage visuals",
    "Backscreen visuals for concerts and events, run through Resolume Arena."
  ]
];

var CLIENTS = [
  {
    "name": "Cairokee",
    "logo": ""
  },
  {
    "name": "Marwan Moussa",
    "logo": ""
  },
  {
    "name": "Husayen",
    "logo": ""
  },
  {
    "name": "Young Amr",
    "logo": ""
  },
  {
    "name": "ElMalahy",
    "logo": ""
  },
  {
    "name": "Sout Sharq",
    "logo": "img/brands/sout-sharq.webp"
  },
  {
    "name": "OLYVE",
    "logo": "img/brands/olyve.webp"
  },
  {
    "name": "IM Rubiks",
    "logo": "img/brands/im-rubiks.webp"
  },
  {
    "name": "Mtown Studios",
    "logo": "img/brands/mtown-studios-thumb.webp"
  },
  {
    "name": "Buscar Brand",
    "logo": "img/brands/buscar.webp.webp"
  }
];

var EXPERIENCE = [
  {
    "name": "MGA Events",
    "years": "2026 – Present",
    "logo": "img/brands/mga.png"
  },
  {
    "name": "Sout Sharq",
    "years": "2022 – Present",
    "logo": "img/brands/sout-sharq.webp"
  },
  {
    "name": "OLYVE",
    "years": "2025 – 2026",
    "logo": "img/brands/olyve.webp"
  },
  {
    "name": "IM Rubiks",
    "years": "2024 – 2025",
    "logo": "img/brands/im-rubiks.webp"
  },
  {
    "name": "Mtown Studios",
    "years": "2022 – 2024",
    "logo": "img/brands/mtown-studios-thumb.webp"
  },
  {
    "name": "Buscar Brand",
    "years": "Freelancing",
    "logo": "img/brands/buscar.webp.webp"
  }
];

var CARDS = [
  {
    "project": "posters",
    "tags": [
      "Posters",
      "Music"
    ],
    "title": "Cairokee",
    "sub": "Official poster",
    "year": "",
    "image": {
      "src": "assets/cairoke_poster.jpg",
      "w": 1080,
      "h": 1080,
      "alt": "Cairoke poster"
    }
  },
  {
    "project": "seniors",
    "tags": [
      "Merch design"
    ],
    "title": "Seniors Kits",
    "sub": "Apparel and identity",
    "year": "",
    "image": null
  },
  {
    "project": "3d",
    "tags": [
      "3D",
      "CGI"
    ],
    "title": "ElMalahy",
    "sub": "CGI in Blender",
    "year": "",
    "image": {
      "src": "img/3d/Render1.png",
      "w": 1080,
      "h": 1920,
      "alt": "CGI For ElMalahy",
      "video": "https://www.instagram.com/reel/DAawdnnNGBM/"
    }
  },
  {
    "project": "my-artworks",
    "tags": [
      "Artwork",
      "Print"
    ],
    "title": "My Artworks",
    "sub": "Personal collection",
    "year": "",
    "image": {
      "src": "img/my-artworks/art-07.webp",
      "w": 1439,
      "h": 1800,
      "alt": "Artwork 7"
    }
  },
  {
    "project": "social",
    "tags": [
      "Social media"
    ],
    "title": "Social Posts",
    "sub": "Artists and brands",
    "year": "",
    "image": null
  },
  {
    "project": "seniors",
    "tags": [
      "Apparel"
    ],
    "title": "Seniors Kits",
    "sub": "Graduation collection",
    "year": "",
    "image": {
      "src": "img/seniors/Front-SIS.png",
      "w": 2342,
      "h": 2692,
      "alt": "Seniors kit — T-shirt front"
    }
  },
  {
    "project": "artworks",
    "tags": [
      "Cover art"
    ],
    "title": "Official Artworks",
    "sub": "Albums and singles",
    "year": "",
    "image": {
      "src": "assets/artworks/artwork3.jpg",
      "w": 3000,
      "h": 3000,
      "alt": "Official artwork 3"
    }
  },
  {
    "project": "3d",
    "tags": [
      "3D",
      "Logo"
    ],
    "title": "SoutSharq",
    "sub": "3D logo",
    "year": "",
    "image": {
      "src": "assets/3D/Render4.png",
      "w": 1080,
      "h": 1920,
      "alt": "Logo 3D for SOUTSHARQ",
      "video": "https://www.instagram.com/tv/CaYH5bjPho7/"
    }
  },
  {
    "project": "stories",
    "tags": [
      "Stories",
      "Music"
    ],
    "title": "Husayen",
    "sub": "Official story",
    "year": "",
    "image": {
      "src": "img/stories/husayen_story.jpg",
      "w": 1080,
      "h": 1920,
      "alt": "Husayen story"
    }
  },
  {
    "project": "collab",
    "tags": [
      "Visualizer"
    ],
    "title": "Snitch",
    "sub": "Marwan Moussa",
    "year": "2022",
    "image": {
      "src": "img/collab/snitch.webp",
      "w": 1800,
      "h": 1013,
      "alt": "Snitch visualizer — Marwan Moussa",
      "video": "https://youtu.be/YvSO_C6XwZ4?si=XqxBdUTgSkTjDhp9"
    }
  },
  {
    "project": "posters",
    "tags": [
      "Posters"
    ],
    "title": "M-Town",
    "sub": "Official poster",
    "year": "",
    "image": {
      "src": "img/posters/mtown.webp",
      "w": 1800,
      "h": 1800,
      "alt": "M-Town poster"
    }
  },
  {
    "project": "backscreen",
    "tags": [
      "Live visuals",
      "3D"
    ],
    "title": "Backscreen",
    "sub": "Concert projections",
    "year": "",
    "image": null
  },
  {
    "project": "exhibitions",
    "tags": [
      "Exhibition"
    ],
    "title": "Exhibitions",
    "sub": "Dubai and Cairo",
    "year": "2021",
    "image": {
      "src": "assets/exhibition/exhibition1.jpg",
      "w": 750,
      "h": 858,
      "alt": "Exhibition 01",
      "cap": "Zeman Awwal Exhibition — Dubai Mall, 2021"
    }
  },
  {
    "project": "my-artworks",
    "tags": [
      "Artwork"
    ],
    "title": "Street Culture",
    "sub": "Printed art",
    "year": "",
    "image": {
      "src": "img/my-artworks/art-02.webp",
      "w": 1024,
      "h": 1024,
      "alt": "Artwork 2"
    }
  },
  {
    "project": "social",
    "tags": [
      "Social media",
      "Design"
    ],
    "title": "Social Media",
    "sub": "Post design",
    "year": "",
    "image": {
      "src": "img/social/01.png",
      "w": 4500,
      "h": 8000,
      "alt": "Post 01"
    }
  }
];

var PROJECTS = [
  {
    "id": "posters",
    "title": "Official Posters",
    "short": "Posters for concerts, releases and events.",
    "about": "Official posters for brands and artists: concerts, releases and events, built in Photoshop and Illustrator with strong type and cinematic visuals.",
    "images": [
      {
        "src": "assets/cairoke_poster.jpg",
        "w": 1080,
        "h": 1080,
        "alt": "Cairoke poster"
      },
      {
        "src": "img/posters/mtown.webp",
        "w": 1800,
        "h": 1800,
        "alt": "M-Town poster"
      },
      {
        "src": "img/posters/husayen.webp",
        "w": 1500,
        "h": 1500,
        "alt": "Husayen poster"
      },
      {
        "src": "img/posters/young-amr.webp",
        "w": 1800,
        "h": 1800,
        "alt": "Young Amr poster"
      }
    ]
  },
  {
    "id": "seniors",
    "title": "Seniors Kits",
    "short": "Graduation kit design series.",
    "about": "Full graduation kits for seniors: identity templates, banners, apparel and keepsakes, designed in Photoshop and Illustrator.",
    "images": [
      {
        "src": "img/seniors/Front-SIS.png",
        "w": 2342,
        "h": 2692,
        "alt": "Seniors kit — T-shirt front"
      },
      {
        "src": "img/seniors/Back-SIS.png",
        "w": 2342,
        "h": 2692,
        "alt": "Seniors kit — T-shirt back"
      },
      {
        "src": "img/seniors/FrontALS.jpg",
        "w": 4000,
        "h": 4000,
        "alt": "Seniors kit design 01"
      },
      {
        "src": "img/seniors/BackALS.jpg",
        "w": 4000,
        "h": 4000,
        "alt": "Seniors kit design 02"
      },
      {
        "src": "img/seniors/JerseyALS.jpg",
        "w": 6850,
        "h": 3543,
        "alt": "Seniors kit design 03"
      },
      {
        "src": "img/seniors/FrontGLS.jpg",
        "w": 4000,
        "h": 4000,
        "alt": "Seniors kit design 04"
      },
      {
        "src": "img/seniors/BackGLS.jpg",
        "w": 4000,
        "h": 4000,
        "alt": "Seniors kit design 05"
      },
      {
        "src": "img/seniors/Jersey-BUC.png",
        "w": 6850,
        "h": 3543,
        "alt": "Seniors kit design 07"
      },
      {
        "src": "img/seniors/FrontMEIS.jpg",
        "w": 4000,
        "h": 4000,
        "alt": "Seniors kit design 08"
      },
      {
        "src": "img/seniors/BackMEIS.jpg",
        "w": 4000,
        "h": 4000,
        "alt": "Seniors kit design 09"
      },
      {
        "src": "assets/seniors/OlYVE X DESIGNS 2025-10.png",
        "w": 8000,
        "h": 4500,
        "alt": "Seniors kit design 10"
      },
      {
        "src": "img/seniors/FrontRLS.jpg",
        "w": 4000,
        "h": 4000,
        "alt": "Seniors kit design 11"
      },
      {
        "src": "img/seniors/BackRLS.jpg",
        "w": 4000,
        "h": 4000,
        "alt": "Seniors kit — polo"
      },
      {
        "src": "img/seniors/Hoodie-RLS.png",
        "w": 3425,
        "h": 1926,
        "alt": "Seniors kit — polo"
      },
      {
        "src": "img/seniors/FrontESC.jpg",
        "w": 4000,
        "h": 4000,
        "alt": "Seniors kit — polo"
      },
      {
        "src": "img/seniors/BackESC.jpg",
        "w": 4000,
        "h": 4000,
        "alt": "Seniors kit — polo"
      },
      {
        "src": "img/seniors/HoodieESC.png",
        "w": 3425,
        "h": 1926,
        "alt": "Seniors kit — polo"
      },
      {
        "src": "img/seniors/hoodieAZ.png",
        "w": 3425,
        "h": 1926,
        "alt": "Seniors kit — polo"
      },
      {
        "src": "img/seniors/HoodieSIS.png",
        "w": 3425,
        "h": 1926,
        "alt": "Seniors kit — polo"
      }
    ]
  },
  {
    "id": "3d",
    "title": "3D Projects",
    "short": "Product CGI, logo animation and motion.",
    "about": "3D work made in Blender: product CGI, logo animations and motion renders for artists, brands and live events.",
    "images": [
      {
        "src": "img/3d/Render1.png",
        "w": 1080,
        "h": 1920,
        "alt": "CGI For ElMalahy",
        "video": "https://www.instagram.com/reel/DAawdnnNGBM/"
      },
      {
        "src": "assets/3D/Render2.png",
        "w": 1080,
        "h": 1920,
        "alt": "CGI 02",
        "video": "https://www.instagram.com/reel/DAQ794HtPtz/"
      },
      {
        "src": "assets/3D/Render3.png",
        "w": 2160,
        "h": 3840,
        "alt": "CGI 03",
        "video": "https://www.instagram.com/reel/DM8cgzTND1q/"
      },
      {
        "src": "assets/3D/Render4.png",
        "w": 1080,
        "h": 1920,
        "alt": "Logo 3D for SOUTSHARQ",
        "video": "https://www.instagram.com/tv/CaYH5bjPho7/"
      }
    ]
  },
  {
    "id": "artworks",
    "title": "Official Artworks",
    "short": "Album and single covers.",
    "about": "Artwork for official releases: album covers, single artwork and visual identity pieces for artists and labels.",
    "images": [
      {
        "src": "assets/artworks/artwork1.jpg",
        "w": 3000,
        "h": 3000,
        "alt": "Official artwork 1"
      },
      {
        "src": "assets/artworks/artwork2.jpg",
        "w": 3000,
        "h": 3000,
        "alt": "Official artwork 2"
      },
      {
        "src": "assets/artworks/artwork3.jpg",
        "w": 3000,
        "h": 3000,
        "alt": "Official artwork 3"
      },
      {
        "src": "assets/artworks/artwork4.jpg",
        "w": 1500,
        "h": 1500,
        "alt": "Official artwork 4"
      },
      {
        "src": "assets/artworks/artwork7.jpeg",
        "w": 3000,
        "h": 3000,
        "alt": "Official artwork 5"
      },
      {
        "src": "assets/artworks/artwork8.jpg",
        "w": 3000,
        "h": 3000,
        "alt": "Official artwork 6"
      }
    ]
  },
  {
    "id": "stories",
    "title": "Official Stories",
    "short": "Vertical stories for social.",
    "about": "Vertical story formats for Instagram and social platforms, consistent with each artist's identity.",
    "images": [
      {
        "src": "img/stories/cairoke_story.png",
        "w": 1080,
        "h": 1920,
        "alt": "Cairoke story"
      },
      {
        "src": "img/stories/story_poster.jpg",
        "w": 1080,
        "h": 1920,
        "alt": "Story poster"
      },
      {
        "src": "img/stories/husayen_story.jpg",
        "w": 1080,
        "h": 1920,
        "alt": "Husayen story"
      },
      {
        "src": "img/stories/young_amr_story.jpg",
        "w": 1080,
        "h": 1920,
        "alt": "Young Amr story"
      }
    ]
  },
  {
    "id": "social",
    "title": "Social Media Posts",
    "short": "Posts for artists and brands.",
    "about": "Social content for artists and brands, balancing strong type, bold colour and brand consistency.",
    "images": [
      {
        "src": "img/social/01.png",
        "w": 4500,
        "h": 8000,
        "alt": "Post 01"
      },
      {
        "src": "img/social/02.png",
        "w": 1080,
        "h": 1920,
        "alt": "Post 02"
      },
      {
        "src": "img/social/03.jpg",
        "w": 1080,
        "h": 1920,
        "alt": "Post 03"
      }
    ]
  },
  {
    "id": "my-artworks",
    "title": "My Artworks",
    "short": "Personal printed art.",
    "about": "A personal collection that has been showcased, printed and sold: graphic pieces mixing raw visual energy and street culture.",
    "images": [
      {
        "src": "img/my-artworks/art-07.webp",
        "w": 1439,
        "h": 1800,
        "alt": "Artwork 7"
      },
      {
        "src": "img/my-artworks/art-06.webp",
        "w": 750,
        "h": 914,
        "alt": "Artwork 6"
      },
      {
        "src": "img/my-artworks/art-05.webp",
        "w": 960,
        "h": 1280,
        "alt": "Artwork 5"
      },
      {
        "src": "img/my-artworks/art-01.webp",
        "w": 1134,
        "h": 1440,
        "alt": "Artwork 1"
      },
      {
        "src": "img/my-artworks/art-02.webp",
        "w": 1024,
        "h": 1024,
        "alt": "Artwork 2"
      },
      {
        "src": "img/my-artworks/art-03.webp",
        "w": 1500,
        "h": 1500,
        "alt": "Artwork 3"
      },
      {
        "src": "img/my-artworks/art-04.webp",
        "w": 1080,
        "h": 810,
        "alt": "Artwork 4"
      },
      {
        "src": "img/my-artworks/art-08.webp",
        "w": 1800,
        "h": 1800,
        "alt": "Artwork 8"
      },
      {
        "src": "img/my-artworks/art-09.webp",
        "w": 1500,
        "h": 1500,
        "alt": "Artwork 9"
      },
      {
        "src": "img/artworks/artwork09.png",
        "w": 1080,
        "h": 1350,
        "alt": "Artwork 9"
      },
      {
        "src": "img/artworks/artwork10.png",
        "w": 3598,
        "h": 4887,
        "alt": "Artwork 10"
      }
    ]
  },
  {
    "id": "exhibitions",
    "title": "Exhibitions",
    "short": "Dubai and Cairo, 2021.",
    "about": "Printed artwork and photography shown in physical exhibitions, from Dubai to Cairo.",
    "images": [
      {
        "src": "assets/exhibition/exhibition1.jpg",
        "w": 750,
        "h": 858,
        "alt": "Exhibition 01",
        "cap": "Zeman Awwal Exhibition — Dubai Mall, 2021"
      },
      {
        "src": "assets/exhibition/exhibition2.jpg",
        "w": 4032,
        "h": 3024,
        "alt": "Exhibition 02",
        "cap": "Bedoun NEQAT Exhibition — Cairo, 2021"
      }
    ]
  },
  {
    "id": "collab",
    "title": "Snitch — Marwan Moussa",
    "short": "Official visualizer, 2022.",
    "about": "Collaboration with @marwnxo on the official visualizer video for Marwan Moussa — Snitch, released in 2022.",
    "images": [
      {
        "src": "img/collab/snitch.webp",
        "w": 1800,
        "h": 1013,
        "alt": "Snitch visualizer — Marwan Moussa",
        "video": "https://youtu.be/YvSO_C6XwZ4?si=XqxBdUTgSkTjDhp9"
      }
    ]
  },
  {
    "id": "backscreen",
    "title": "Visuals Backscreen",
    "short": "Live stage visuals.",
    "about": "3D video content made in Blender to run as live backscreen projections at concerts, operated through Resolume Arena.",
    "images": [
      {
        "src": "assets/3D/visual.png",
        "w": 1920,
        "h": 1080,
        "alt": "Visual backscreen 01"
      }
    ]
  }
];

var WALL = [
  {
    "src": "assets/cairoke_poster.jpg",
    "w": 1080,
    "h": 1080,
    "alt": "Cairoke poster"
  },
  {
    "src": "img/posters/mtown.webp",
    "w": 1800,
    "h": 1800,
    "alt": "M-Town poster"
  },
  {
    "src": "img/posters/husayen.webp",
    "w": 1500,
    "h": 1500,
    "alt": "Husayen poster"
  },
  {
    "src": "img/posters/young-amr.webp",
    "w": 1800,
    "h": 1800,
    "alt": "Young Amr poster"
  },
  {
    "src": "img/seniors/FrontALS.jpg",
    "w": 4000,
    "h": 4000,
    "alt": "Seniors kit design 01"
  },
  {
    "src": "img/seniors/BackGLS.jpg",
    "w": 4000,
    "h": 4000,
    "alt": "Seniors kit design 05"
  },
  {
    "src": "img/seniors/FrontMEIS.jpg",
    "w": 4000,
    "h": 4000,
    "alt": "Seniors kit design 08"
  },
  {
    "src": "img/seniors/BackMEIS.jpg",
    "w": 4000,
    "h": 4000,
    "alt": "Seniors kit design 09"
  },
  {
    "src": "img/seniors/FrontRLS.jpg",
    "w": 4000,
    "h": 4000,
    "alt": "Seniors kit design 11"
  },
  {
    "src": "img/seniors/FrontESC.jpg",
    "w": 4000,
    "h": 4000,
    "alt": "Seniors kit — polo"
  },
  {
    "src": "img/seniors/BackESC.jpg",
    "w": 4000,
    "h": 4000,
    "alt": "Seniors kit — polo"
  },
  {
    "src": "assets/3D/Render4.png",
    "w": 1080,
    "h": 1920,
    "alt": "Logo 3D for SOUTSHARQ",
    "video": "https://www.instagram.com/tv/CaYH5bjPho7/"
  },
  {
    "src": "img/stories/story_poster.jpg",
    "w": 1080,
    "h": 1920,
    "alt": "Story poster"
  },
  {
    "src": "img/stories/husayen_story.jpg",
    "w": 1080,
    "h": 1920,
    "alt": "Husayen story"
  },
  {
    "src": "img/stories/young_amr_story.jpg",
    "w": 1080,
    "h": 1920,
    "alt": "Young Amr story"
  },
  {
    "src": "img/my-artworks/art-07.webp",
    "w": 1439,
    "h": 1800,
    "alt": "Artwork 7"
  },
  {
    "src": "img/my-artworks/art-06.webp",
    "w": 750,
    "h": 914,
    "alt": "Artwork 6"
  },
  {
    "src": "img/my-artworks/art-05.webp",
    "w": 960,
    "h": 1280,
    "alt": "Artwork 5"
  },
  {
    "src": "img/my-artworks/art-01.webp",
    "w": 1134,
    "h": 1440,
    "alt": "Artwork 1"
  },
  {
    "src": "img/my-artworks/art-02.webp",
    "w": 1024,
    "h": 1024,
    "alt": "Artwork 2"
  },
  {
    "src": "img/my-artworks/art-03.webp",
    "w": 1500,
    "h": 1500,
    "alt": "Artwork 3"
  },
  {
    "src": "img/my-artworks/art-04.webp",
    "w": 1080,
    "h": 810,
    "alt": "Artwork 4"
  },
  {
    "src": "img/my-artworks/art-08.webp",
    "w": 1800,
    "h": 1800,
    "alt": "Artwork 8"
  },
  {
    "src": "img/my-artworks/art-09.webp",
    "w": 1500,
    "h": 1500,
    "alt": "Artwork 9"
  },
  {
    "src": "assets/exhibition/exhibition1.jpg",
    "w": 750,
    "h": 858,
    "alt": "Exhibition 01",
    "cap": "Zeman Awwal Exhibition — Dubai Mall, 2021"
  },
  {
    "src": "assets/exhibition/exhibition2.jpg",
    "w": 4032,
    "h": 3024,
    "alt": "Exhibition 02",
    "cap": "Bedoun NEQAT Exhibition — Cairo, 2021"
  },
  {
    "src": "img/collab/snitch.webp",
    "w": 1800,
    "h": 1013,
    "alt": "Snitch visualizer — Marwan Moussa",
    "video": "https://youtu.be/YvSO_C6XwZ4?si=XqxBdUTgSkTjDhp9"
  },
  {
    "src": "assets/3D/visual.png",
    "w": 1920,
    "h": 1080,
    "alt": "Visual backscreen 01"
  }
];

/* ═════════ below here is the page machinery — edit the DATA above ═════════ */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  function el(tag, cls, text) { var n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* pictures: lazy, then fade in */
  function img(item, eager) {
    var i = el('img', 'fade');
    i.alt = item.alt || ''; i.width = item.w; i.height = item.h; i.decoding = 'async';
    if (!eager) i.loading = 'lazy';
    i.onload = i.onerror = function () { i.classList.add('on'); };
    i.src = item.src;
    return i;
  }

  /* theme + menu */
  $('#theme').onclick = function () {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  };
  $('.menu').onclick = function () { $('.nav').classList.toggle('open'); };
  $('.nav').addEventListener('click', function (e) { if (e.target.closest('a')) $('.nav').classList.remove('open'); });

  /* typed title */
  var h = $('#page-title'), text = h.textContent, n = 0;
  if (!reduce) {
    h.setAttribute('aria-label', text);
    var done = el('span', 'done'), rest = el('span', 'rest');
    h.textContent = ''; h.appendChild(done); h.appendChild(rest);
    (function tick() { done.textContent = text.slice(0, n); rest.textContent = text.slice(n); if (n++ < text.length) setTimeout(tick, 80); })();
  }
  Array.prototype.forEach.call(document.querySelectorAll('.wave'), function (w) {
    for (var k = 0; k < 9; k++) { var d = el('i'); d.style.animationDelay = (k % 5) * -.23 + 's'; w.appendChild(d); }
  });

  /* Cairo time */
  function clock() {
    var t = $('#clock');
    if (t) t.textContent = 'Cairo — ' + new Date().toLocaleTimeString('en-GB', { timeZone: 'Africa/Cairo', hour: '2-digit', minute: '2-digit' });
  }
  clock(); setInterval(clock, 30000);

  /* full-screen viewer */
  var viewer = $('.viewer'), big = $('img', viewer), list = [], at = 0;
  function show(items, k) { list = items; at = (k + items.length) % items.length; big.src = list[at].src; big.alt = list[at].alt || ''; viewer.hidden = false; }
  $('.x', viewer).onclick = function () { viewer.hidden = true; };
  $('.prev', viewer).onclick = function () { show(list, at - 1); };
  $('.nxt', viewer).onclick = function () { show(list, at + 1); };
  viewer.onclick = function (e) { if (e.target === viewer) viewer.hidden = true; };
  var x0 = null;
  viewer.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; }, { passive: true });
  viewer.addEventListener('touchend', function (e) { var d = e.changedTouches[0].clientX - x0; if (Math.abs(d) > 50) show(list, at + (d < 0 ? 1 : -1)); });

  /* featured slider */
  var f = 0;
  function feature() {
    var p = PROJECTS.filter(function (q) { return q.images.length >= 3; });
    if (!p.length) return;
    var cur = p[f % p.length], nxt = p[(f + 1) % p.length];
    $('#f-name').textContent = cur.title;
    $('#f-about').textContent = cur.short;
    $('#f-count').textContent = pad(f % p.length + 1) + ' / ' + pad(p.length) + ' next';
    $('#f-next').textContent = nxt.title;
    var strip = $('.strip'); strip.textContent = ''; strip.scrollLeft = 0;
    cur.images.slice(0, 3).forEach(function (im, k) {
      var b = el('button'); b.type = 'button'; b.setAttribute('aria-label', 'Open ' + cur.title + ' image ' + (k + 1));
      b.appendChild(img(im, true)); b.onclick = function () { show(cur.images, k); };
      strip.appendChild(b);
    });
  }
  $('.next').onclick = function () { f++; feature(); };
  feature();

  /* statement pictures: each {0} {1}… in STATEMENT becomes one */
  STATEMENT.split(/(\{\d+\})/).forEach(function (part) {
    var m = part.match(/^\{(\d+)\}$/);
    if (m && INLINE[m[1]]) $('.statement').appendChild(img(INLINE[m[1]]));
    else $('.statement').appendChild(document.createTextNode(part));
  });

  /* numbered grid (fills the shortest column) */
  var grid = $('.grid'), lastCols = 0;
  function build() {
    var count = innerWidth > 1300 ? 5 : innerWidth > 950 ? 4 : innerWidth > 720 ? 3 : innerWidth > 520 ? 2 : 1;
    if (count === lastCols) return;
    lastCols = count; grid.textContent = '';
    var cols = [], tall = [];
    for (var c = 0; c < count; c++) { cols.push(grid.appendChild(el('div', 'col'))); tall.push(0); }
    CARDS.forEach(function (card, k) {
      var p = PROJECTS.filter(function (q) { return q.id === card.project; })[0];
      var a = el('a', 'card'); a.href = '#p/' + p.id;
      var tags = el('div', 'tags'); tags.appendChild(el('b', '', pad(k + 1)));
      card.tags.forEach(function (t) { tags.appendChild(el('span', '', t)); });
      a.appendChild(tags);
      var height;
      if (card.image) {
        var im = card.image, ratio = Math.min(1.5, Math.max(.6, im.h / im.w));
        var ph = el('span', 'ph'); ph.style.aspectRatio = '1 / ' + ratio; ph.appendChild(img(im));
        a.appendChild(ph);
        var meta = el('p', 'mono'); meta.style.color = 'inherit';
        [card.title, card.sub, card.year].forEach(function (t) { if (t) { meta.appendChild(document.createTextNode(t)); meta.appendChild(el('br')); } });
        a.appendChild(meta); height = ratio + .5;
      } else {
        a.appendChild(el('h3', '', card.title));
        a.appendChild(el('p', 'mono', [card.sub, card.year].filter(Boolean).join(' — ')));
        height = .55;
      }
      var s = tall.indexOf(Math.min.apply(null, tall));
      cols[s].appendChild(a); tall[s] += height;
    });
  }

  /* archive wall */
  var wall = $('.wall'), wallCols = 0;
  function buildWall() {
    var count = innerWidth > 1100 ? 7 : innerWidth > 700 ? 4 : 3;
    if (count === wallCols) return;
    wallCols = count; wall.textContent = '';
    var cols = [];
    for (var c = 0; c < count; c++) cols.push(wall.appendChild(el('div', 'col')));
    var need = count * 6;
    for (var k = 0; k < Math.max(need, WALL.length); k++) {
      (function (j) {
        var b = el('button'); b.type = 'button'; b.setAttribute('aria-label', 'Open image');
        b.appendChild(img(WALL[j])); b.onclick = function () { show(WALL, j); };
        cols[k % count].appendChild(b);
      })(k % WALL.length);
    }
    drift();
  }
  function drift() {   // columns slide at different speeds while you scroll
    if (reduce) return;
    var r = wall.getBoundingClientRect();
    if (r.bottom < 0 || r.top > innerHeight) return;
    var t = (innerHeight - r.top) / (innerHeight + r.height);
    Array.prototype.forEach.call(wall.children, function (c, k) {
      var room = Math.max(0, c.offsetHeight - wall.offsetHeight);
      c.style.transform = 'translateY(' + -room * (k % 2 ? 1 - t * .8 : t * .8) + 'px)';
    });
  }
  addEventListener('scroll', function () { requestAnimationFrame(drift); }, { passive: true });
  addEventListener('resize', function () { build(); buildWall(); });
  build(); buildWall();

  /* services, clients, experience */
  SERVICES.forEach(function (s, k) {
    var row = el('div', 'service');
    row.appendChild(el('span', 'mono', pad(k + 1))); row.appendChild(el('h3', '', s[0])); row.appendChild(el('p', '', s[1]));
    $('#service-list').appendChild(row);
  });
  CLIENTS.forEach(function (c) {
    var box = el('div', 'client');
    if (c.logo) { var i = el('img'); i.src = c.logo; i.alt = ''; i.loading = 'lazy'; box.appendChild(i); }
    box.appendChild(el('span', '', c.name));
    $('#client-list').appendChild(box);
  });
  EXPERIENCE.forEach(function (j, k) {
    var row = el('div', 'job');
    row.appendChild(el('span', 'mono', pad(k + 1)));
    var logo = el('span', 'logo'); var i = el('img'); i.src = j.logo; i.alt = j.name + ' logo'; i.loading = 'lazy'; logo.appendChild(i);
    row.appendChild(logo); row.appendChild(el('h3', '', j.name)); row.appendChild(el('span', 'mono', j.years));
    $('#job-list').appendChild(row);
  });

  /* project view (#p/name) */
  var project = $('.project'), back = 0;
  function route() {
    var m = location.hash.match(/^#p\/([\w-]+)/);
    var k = m ? PROJECTS.map(function (p) { return p.id; }).indexOf(m[1]) : -1;
    viewer.hidden = true;
    if (k < 0) {
      if (!project.hidden) { project.hidden = true; document.body.style.overflow = ''; scrollTo({ top: back, behavior: 'instant' }); }
      return;
    }
    if (project.hidden) back = scrollY;
    var p = PROJECTS[k], nxt = PROJECTS[(k + 1) % PROJECTS.length];
    $('#p-title').textContent = p.title + '.';
    $('#p-about').textContent = p.about;
    $('#p-count').textContent = pad(k + 1) + ' / ' + pad(PROJECTS.length) + ' next';
    $('#p-next').textContent = nxt.title;
    $('#p-link').href = '#p/' + nxt.id;
    var shots = $('.shots'); shots.textContent = '';
    p.images.forEach(function (im, i) {
      var fig = el('figure'), b = el('button'); b.type = 'button'; b.setAttribute('aria-label', 'Enlarge ' + (im.alt || 'image'));
      b.appendChild(img(im, i < 3)); b.onclick = function () { show(p.images, i); }; fig.appendChild(b);
      if (im.cap) fig.appendChild(el('figcaption', 'mono', im.cap));
      if (im.video) { var a = el('a', 'mono', '▶ watch the video'); a.href = im.video; a.target = '_blank'; a.rel = 'noopener'; fig.appendChild(a); }
      shots.appendChild(fig);
    });
    project.hidden = false; project.scrollTop = 0; document.body.style.overflow = 'hidden';
  }
  addEventListener('hashchange', route);
  addEventListener('keydown', function (e) {
    if (!viewer.hidden) {
      if (e.key === 'Escape') viewer.hidden = true;
      if (e.key === 'ArrowLeft') show(list, at - 1);
      if (e.key === 'ArrowRight') show(list, at + 1);
    } else if (e.key === 'Escape' && !project.hidden) location.hash = 'index';
  });
  route();
})();
