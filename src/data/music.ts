export interface Track {
  title: string
  audio: string
  preview?: string
  cover?: string
  appleMusic: string
}
export interface Artist {
  name: string
  isTwice: boolean
  sticker: [string, string]
  tracks: Track[]
}

// Metadata matched against the iTunes catalogue. The performer search term for Maomao is 毛不易.
export const artists: Artist[] = [
  {
    "name": "TWICE",
    "isTwice": true,
    "sticker": [
      "#FCC89B",
      "#F279A8"
    ],
    "tracks": [
      {
        "title": "Talk That Talk",
        "audio": "/audio/twice-talk-that-talk.mp3",
        "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/af/06/2d/af062de7-ce45-0e8f-d8b9-0ae4adf05bb4/mzaf_10856190615663409571.plus.aac.p.m4a",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/6d/80/45/6d8045ba-5b0e-c88a-0736-87fd14665e69/738676859874_Cover.jpg/600x600bb.jpg",
        "appleMusic": "https://music.apple.com/us/album/talk-that-talk/1635656322?i=1635656417&uo=4"
      },
      {
        "title": "Dance The Night Away",
        "audio": "/audio/twice-dance-the-night-away.mp3",
        "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/f5/c0/fd/f5c0fd36-75e3-f179-dbde-b0777d4a575f/mzaf_4606128928435497098.plus.aac.p.m4a",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music124/v4/5d/8d/ae/5d8daec6-bf17-9220-6ffb-d69981dd4ef6/00602508874840_Cover.jpg/600x600bb.jpg",
        "appleMusic": "https://music.apple.com/us/album/dance-the-night-away/1555401452?i=1555401454&uo=4"
      },
      {
        "title": "ONE SPARK",
        "audio": "/audio/twice-one-spark.mp3",
        "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/a9/a0/50/a9a05036-f5de-f9d9-c48e-0ce3ec601474/mzaf_9312888476283040924.plus.aac.p.m4a",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music122/v4/20/f5/ad/20f5ad4c-4ff6-6aa2-a68d-1deb790d8fd3/8809928951805_Cover.jpg/600x600bb.jpg",
        "appleMusic": "https://music.apple.com/us/album/one-spark/1726087580?i=1726087590&uo=4"
      },
      {
        "title": "Feel Special",
        "audio": "/audio/twice-feel-special.mp3",
        "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/8f/14/4d/8f144d3e-2064-debe-445f-f7d62714beaa/mzaf_1892723014686349236.plus.aac.p.m4a",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music114/v4/75/bb/cc/75bbcc8c-bc12-983b-196f-bb6e355cc978/00602508875281_Cover.jpg/600x600bb.jpg",
        "appleMusic": "https://music.apple.com/us/album/feel-special/1556087002?i=1556087008&uo=4"
      },
      {
        "title": "Strategy",
        "audio": "/audio/twice-strategy.mp3",
        "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/aa/cd/bb/aacdbbf5-894c-a547-1642-c6805422d877/mzaf_3671953991573159804.plus.aac.p.m4a",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/e1/15/42/e1154273-8ecd-5702-e6e6-597f28001681/25UMGIM82363.rgb.jpg/600x600bb.jpg",
        "appleMusic": "https://music.apple.com/us/album/strategy/1820264137?i=1820264153&uo=4"
      }
    ]
  },
  {
    "name": "Maomao",
    "isTwice": false,
    "sticker": [
      "#adc5c5",
      "#6f8793"
    ],
    "tracks": [
      {
        "title": "小王",
        "audio": "/audio/maomao-xiao-wang.mp3",
        "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/e4/35/36/e43536c0-b226-5096-db4c-10b6122485b0/mzaf_8669810183230067371.plus.aac.p.m4a",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/bd/af/50/bdaf5052-ac3a-9d96-1147-fb80f77df15d/4711228301225.jpg/600x600bb.jpg",
        "appleMusic": "https://music.apple.com/tw/album/%E5%B0%8F%E7%8E%8B/1689696233?i=1689696237&uo=4"
      },
      {
        "title": "想起他们",
        "audio": "/audio/maomao-xiang-qi-ta-men.mp3",
        "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/d8/93/32/d8933299-e5bb-3a83-6f13-c42dea7be227/mzaf_10182480914655012612.plus.aac.p.m4a",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/af/34/eb/af34eb63-ed15-9273-6906-3a52e3cea33a/4894965284928.jpg/600x600bb.jpg",
        "appleMusic": "https://music.apple.com/tw/album/%E6%83%B3%E8%B5%B7%E4%BB%96%E5%80%91/1767971107?i=1767971366&uo=4"
      },
      {
        "title": "纯净无比",
        "audio": "/audio/maomao-chun-jing-wu-bi.mp3",
        "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/40/02/b4/4002b456-48c9-91f2-8d1b-71772f61f38e/mzaf_1432788735282508293.plus.aac.p.m4a",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/d6/a9/2e/d6a92e7d-6ac9-1341-e3df-613ae69aa9ac/4711099662081.jpg/600x600bb.jpg",
        "appleMusic": "https://music.apple.com/us/album/%E7%BA%AF%E5%87%80%E6%97%A0%E6%AF%94/1787484072?i=1787484073&uo=4"
      },
      {
        "title": "水乡",
        "audio": "/audio/maomao-shui-xiang.mp3",
        "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/e0/c7/a0/e0c7a017-c0c3-0b04-daa6-efb8b2b4ef5c/mzaf_3770942969783674518.plus.aac.p.m4a",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music126/v4/bd/af/50/bdaf5052-ac3a-9d96-1147-fb80f77df15d/4711228301225.jpg/600x600bb.jpg",
        "appleMusic": "https://music.apple.com/tw/album/%E6%B0%B4%E9%84%89/1689696233?i=1689696235&uo=4"
      },
      {
        "title": "若有缘由",
        "audio": "/audio/maomao-ruo-you-yuan-you.mp3",
        "preview": "https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/92/92/74/9292748f-6cc9-a990-0ed8-43f49afdb427/mzaf_16409756718487383822.plus.aac.p.m4a",
        "cover": "https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/d6/a9/2e/d6a92e7d-6ac9-1341-e3df-613ae69aa9ac/4711099662081.jpg/600x600bb.jpg",
        "appleMusic": "https://music.apple.com/tw/album/%E8%8B%A5%E6%9C%89%E7%B7%A3%E7%94%B1/1787484072?i=1787484450&uo=4"
      }
    ]
  }
]
