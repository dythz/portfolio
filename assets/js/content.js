/*
  DYTHZ: the site's texts, prices and lists.
  The easy way to change them: open http://localhost:8000/editar.html on your PC.
  The projects themselves are in meus-projetos.js (the editor changes that file too).
  The `projects` list further down only lends stand-in covers; the site reads meus-projetos.js.
*/
window.SITE = {
  // fixed texts around the page (the editor lists them all)
  texts: {
    navWork: 'Portfolio', navPricing: 'Pricing', navAbout: 'About',
    startButton: 'Start a project', search: 'Search a video', scrollHint: 'Scroll down',
    heroTag1: 'VFX artist for', heroTag2: 'US music videos',
    workLabel: 'Selected work', workTitle: 'The work', searchEmpty: 'No video with that name. Try another word.',
    svcLabel: 'Services', svcTitle: 'What I add to your video', svcHint: 'Tap one to ask about it on Instagram',
    priceLabel: 'Pricing', priceLead: 'Pick a package and send it to me on Instagram. I reply with the details for your video.',
    contactLabel: 'Contact', contactTitle: 'Want this in your video?', dmButton: 'DM “VFX” on Instagram',
    footer: 'Dythz, VFX and compositing for music videos'
  },

  // Turn this to false before going live: it hides the yellow "placeholder" marks.
  showPlaceholderTags: true,

  // Dropbox's own player (all its qualities) opens over the project when this has your app key.
  // Empty: only the site's own player. Make the key at dropbox.com/developers (Chooser / Embedder domains).
  dropbox: { appKey: '' },

  instagram: {
    handle: 'dythzfx_',
    profile: 'https://www.instagram.com/dythzfx_/',
    dm: 'https://ig.me/m/dythzfx_',
    bio: 'VFX ARTIST | MOTION'
  },

  hero: {
    // the words that change under the logo
    morph: ['3D titles', 'Compositing', 'Rotoscoping', 'Tracking', 'Cleanup'],
    statement: "The shot your budget couldn't film.",
    // the big headline over the Instagram carousel morphs between these lines
    // wrap words in *stars* to paint them with the green-to-red gradient
    morphLines: ["The shot your *budget couldn't film.*", '*3D titles* for your music video.', 'Compositing that *sells the shot.*'],
    lead: 'VFX & compositing for music videos. Working remote with artists and directors in the US.'
  },

  // big statement after the carousel; `hot` is drawn in red with a hand-drawn line under it
  manifesto: { text: 'No crane. No explosion. No budget for it.', hot: 'Still in your video.' },

  // the services list (rows that open an Instagram DM); edit the names and the short line under each
  services: [
    { name: '3D titles', note: 'Your song or your name, built and lit in 3D' },
    { name: 'Compositing', note: 'Effects blended in until they look shot for real' },
    { name: 'Tracking', note: 'Every effect locked to the camera move' },
    { name: 'Rotoscoping', note: 'Clean cut-outs of the artist, frame by frame' },
    { name: 'Cleanup', note: 'Rigs, crew and slip-ups painted out of the shot' }
  ],

  ribbon: 'No VFX → With VFX • DM “VFX” on Instagram • ',

  /*
    Projects, newest first. Order taken from the Instagram grid (Dec 2026).
    poster:  { material, scene } draws a stand-in frame until `thumb` has a real image.
             material: chrome | copper | wood | stone | blue | glitch
             scene:    warm | bw | street | night | day
    video:   Dropbox link of the final clip (With VFX). For a quality menu, give versions instead:
             video: { '4K': link, '1080p': link, '720p': link }  (phones start on the lightest >= 720p)
    before:  Dropbox link of the same clip without VFX (optional: turns on the No VFX / With VFX button)
    post:    link of the Instagram post
  */
  projects: [
    { id: 'memorized', title: 'Memorized', artist: 'BabyRu78 x Topoppgen', year: '', services: '3D title', poster: { material: 'wood', scene: 'warm' }, thumb: 'assets/ig/memorized.jpg', video: 'https://www.dropbox.com/scl/fi/h96ot4e2nmhc61ltdfydi/BabyRu78-X-Topoppgen-Memorized-Render-_V1.mp4?rlkey=nl8aigo5ooq5rbugib7vhk5kg&dl=0', before: '', post: 'https://www.instagram.com/p/DgyCKC9FV15/',
      story: { brief: '', did: '', result: '' } },
    { id: 'doa', title: 'DOA', artist: '', year: '', services: '3D title', poster: { material: 'copper', scene: 'bw' }, thumb: 'assets/ig/doa.jpg', video: '', before: '', post: 'https://www.instagram.com/p/DginDeulR6l/',
      story: { brief: '', did: '', result: '' } },
    { id: 'no-hook', title: 'No Hook', artist: 'Lil Timm', year: '', services: '3D title · compositing', poster: { material: 'chrome', scene: 'street' }, thumb: 'assets/ig/no-hook.jpg', video: 'https://www.dropbox.com/scl/fi/3fga7y04ljxczcdfw142q/Lil-Timm-No-Hook_Half_prob4.mp4?rlkey=b4lajktkkyk9z7fftardua49t&dl=0', before: '', post: 'https://www.instagram.com/p/Df-iUO6Gieh/',
      story: { brief: '', did: '', result: '' } },
    { id: 'dennis-rodman', title: 'Dennis Rodman', artist: '', year: '', services: '3D title', poster: { material: 'blue', scene: 'night' }, thumb: 'assets/ig/dennis-rodman.jpg', video: '', before: '', post: 'https://www.instagram.com/p/DfF7DJlCZsG/',
      story: { brief: '', did: '', result: '' } },
    { id: 'ronda-rousey', title: 'Ronda Rousey', artist: '', year: '', services: '3D title', poster: { material: 'stone', scene: 'day' }, thumb: 'assets/ig/ronda-rousey.jpg', video: '', before: '', post: 'https://www.instagram.com/p/De2e3UHCaEY/',
      story: { brief: '', did: '', result: '' } },
    { id: 'highhoe', title: 'HighHoe', artist: '', year: '', services: '3D title · glitch', poster: { material: 'glitch', scene: 'night' }, thumb: 'assets/ig/highhoe.jpg', video: 'https://www.dropbox.com/scl/fi/4b747fzozccl4a8vuou36/NML_final_v2.mp4?rlkey=0i9pav6hyjfk090y6o3g2pkvk&dl=0', before: '', post: 'https://www.instagram.com/p/DekkMXTCVZx/',
      story: { brief: '', did: '', result: '' } },
    { id: 'ducking-investigation', title: 'Ducking Investigation', artist: '', year: '', services: '3D title', poster: { material: 'chrome', scene: 'warm' }, thumb: 'assets/ig/ducking-investigation.jpg', video: 'https://www.dropbox.com/scl/fi/bxqehcmix1y795arvdgwq/Ducking-Ivestigation_Edited.mp4?rlkey=fjifqel68ok7o55dat67nsg6w&dl=0', before: '', post: 'https://www.instagram.com/p/DeP27SAiWk8/',
      story: { brief: '', did: '', result: '' } },
    { id: 'dvd-evom', title: 'DVD EVOM', artist: '', year: '', services: '3D · concept teaser with @sammnovaes', poster: { material: 'stone', scene: 'night' }, thumb: 'assets/ig/dvd-evom.jpg', video: '', before: '', post: 'https://www.instagram.com/reel/Dd_wcEjBSSC/',
      story: { brief: '', did: '', result: '' } },
    { id: 'vfx-study-2', title: 'VFX Study Part 2', artist: '', year: '', services: 'Compositing study · Infinite VFX course', poster: { material: 'glitch', scene: 'bw' }, thumb: 'assets/ig/vfx-study-2.jpg', video: '', before: '', post: 'https://www.instagram.com/p/Dde-WQpiU1j/',
      story: { brief: '', did: '', result: '' } },
    { id: 'vfx-study-1', title: 'VFX Study Part 1', artist: '', year: '', services: 'Compositing study · Infinite VFX course', poster: { material: 'glitch', scene: 'bw' }, thumb: 'assets/ig/vfx-study-1.jpg', video: '', before: '', post: 'https://www.instagram.com/p/DdM5rzhiWPc/',
      story: { brief: '', did: '', result: '' } },
    { id: 'top-dog', title: 'Top Dog', artist: 'IamUnTay', year: '', services: '3D title', poster: { material: 'stone', scene: 'street' }, thumb: 'assets/ig/top-dog.jpg', video: 'https://www.dropbox.com/scl/fi/xwlcwa7lu4oq8umhf9jea/IamUnTay-Top-Dog_edited_2.mp4?rlkey=t19nanfaex8ruxyxj1xhoaw68&dl=0', before: '', post: 'https://www.instagram.com/p/DcmSjSICQ_e/',
      story: { brief: '', did: '', result: '' } },
    { id: 'why-sneeze', title: 'Why Sneeze', artist: 'Baccendz Bo', year: '', services: '3D title', poster: { material: 'chrome', scene: 'bw' }, thumb: 'assets/ig/why-sneeze.jpg', video: 'https://www.dropbox.com/scl/fi/3ykhxppbgxqy1zhu2un9u/Baccendz-Bo-Why-Sneeze_Edited.mp4?rlkey=1df5x6otmchxid1f58oayex2j&dl=0', before: '', post: 'https://www.instagram.com/p/Db_mPjNiWuU/',
      story: { brief: '', did: '', result: '' } },
    { id: 'barricaded', title: 'Barricaded', artist: '', year: '', services: '3D title', poster: { material: 'chrome', scene: 'night' }, thumb: 'assets/ig/barricaded.jpg', video: 'https://www.dropbox.com/scl/fi/ucmfv6rz2fpxylh12rtzp/BARRICADED_EDITED.mp4?rlkey=7fm0bo6vq206xj4rv1twf117a&dl=0', before: '', post: '',
      story: { brief: '', did: '', result: '' } },
    { id: 'bodies', title: 'Bodies', artist: 'Choppfrm15th', year: '', services: '3D title', poster: { material: 'copper', scene: 'street' }, thumb: 'assets/ig/bodies.jpg', video: 'https://www.dropbox.com/scl/fi/0atynq1hav6jblzg9r47n/Bodies-choppfrm15th.mp4?rlkey=e0dwoapndiq59cxl8673vps22&dl=0', before: '', post: '',
      story: { brief: '', did: '', result: '' } }
  ],

  /*
    The 3 before/after pieces. `project` is the id of a project above.
    beforeImg / afterImg: a still of the same frame without and with VFX (jpg or png link).
    Until they arrive, the stand-in frames are used.
  */
  beforeAfter: [
    { project: 'memorized', beforeImg: '', afterImg: '' },
    { project: 'no-hook', beforeImg: '', afterImg: '' },
    { project: 'dennis-rodman', beforeImg: '', afterImg: '' }
  ],

  /* Pricing: VFX for music videos only. Prices in USD; '' shows "$ —". Names are examples. */
  pricing: {
    currency: 'USD',
    packages: [
      { name: 'Single Shot', price: '', includes: ['1 VFX shot', '3D title or compositing', 'Review on Frame.io'] },
      { name: 'Music Video', price: '', includes: ['Several VFX shots', '3D titles', 'Review on Frame.io', 'Final files on Dropbox'], highlight: true },
      { name: 'Full Package', price: '', includes: ['Every VFX shot in the video', '3D titles + cleanup', 'Priority delivery', 'Final files on Dropbox'] }
    ],
    rules: ['<b>50%</b> to start', '<b>50%</b> on delivery', 'Review on <b>Frame.io</b>', 'Final files on <b>Dropbox</b>']
  },

  /* Effects shown in the pinned "About" scroll, then the tools. Tools list is an example: tell Claude which ones you use. */
  effects: ['3D titles', 'Compositing', 'Rotoscoping', 'Tracking', 'Cleanup', 'CGI'],
  tools: [
    { short: 'Ae', name: 'After Effects', color: '#3b2d6b' },
    { short: 'C4D', name: 'Cinema 4D', color: '#2c4a6b' },
    { short: 'Bl', name: 'Blender', color: '#b5642b' },
    { short: 'Nk', name: 'Nuke', color: '#3d3d3d' },
    { short: 'Dv', name: 'DaVinci Resolve', color: '#386641' },
    { short: 'Pr', name: 'Premiere Pro', color: '#4a2d6b' },
    { short: 'Ps', name: 'Photoshop', color: '#1f4a7a' },
    { short: 'Mo', name: 'Mocha', color: '#BC4749' }
  ],
  toolsAreExample: true,

  about: {
    photo: '',
    title: 'About me',
    text: [
      'VFX artist from Brazil, working remote with artists and directors in the US.',
      ''
    ]
  }
};
