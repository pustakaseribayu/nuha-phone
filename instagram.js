/* =====================================================================
   NUHA 🏅'S INSTAGRAM  (@nuha.vibes)
   This one file is shown on ALL SIX phones. Edit it here only, once.

   ADDING A PICTURE
   1. Upload the picture into this repository (Add file > Upload files).
      Name it simply, all lowercase, no spaces, e.g. rendang.jpg
   2. Find the empty  "img": ""  next to the "idea" that describes it.
   3. Type the name inside the quotes:  "img": "rendang.jpg"
   4. Commit changes. Wait 2 minutes. All six phones update.
   Profile picture goes in "pic". A highlight circle uses its first picture
   automatically ("cover" only if you want a different one).

   "idea" is a note for you. Readers never see it.
   ===================================================================== */

PSB_IG("nuha", {

  // ---------- PROFILE ----------
  user: {
    "handle": "nuha.vibes",
    "name": "Nuha 🏅",
    "pic": "https://images.pexels.com/photos/8454901/pexels-photo-8454901.jpeg?auto=compress&cs=tinysrgb&w=400",
    "pic_idea": "Gambar kasut sukan / gambar dari belakang / gambar medal / gambar raket",
    "bio": "Atlet | Skuad negeri\nYour future jaguh badminton🏸\nPerlawanan pertama: 5 Disember",
    "followers": 5310,
    "following": 342,
    "highlights": [   // the circles under the bio
      {"title": "Badminton 🏸", "cover": "", "frames": [
        {"text": "New racket", "img": "https://images.pexels.com/photos/5204828/pexels-photo-5204828.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar raket"},
        {"text": "Atul✨", "img": "https://images.pexels.com/photos/11053297/pexels-photo-11053297.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar main sama-sama dengan Atul"},
        {"text": "with Bulan", "img": "https://images.pexels.com/photos/35300321/pexels-photo-35300321.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar main sama-sama dengan Bulan"},
        {"text": "💪🏃🏻‍♀️", "img": "https://images.pexels.com/photos/11748274/pexels-photo-11748274.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar lari di court / padang / tasik"},
      ]},
      {"title": "Kita Gemilang Squad 🌟", "cover": "", "frames": [
        {"text": "Skuad negeri!", "img": "", "idea": "Gambar jersi"},
        {"text": "", "img": "", "idea": "Gambar kaki pakai kasut sukan ramai-ramai"},
        {"text": "", "img": "", "idea": "Gambar di court"},
        {"text": "", "img": "", "idea": "Gambar badminton vibe"},
      ]},
      {"title": "Science Com 💻", "cover": "", "frames": [
        {"text": "", "img": "https://images.pexels.com/photos/226232/pexels-photo-226232.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar coding"},
        {"text": "", "img": "", "idea": "Gambar study"},
        {"text": "", "img": "", "idea": "Gambar assignments / kertas"},
      ]},
      {"title": "Achievement 🏆", "cover": "", "frames": [
        {"text": "", "img": "", "idea": "Gambar naik pentas"},
        {"text": "", "img": "", "idea": "Gambar result UPSR"},
        {"text": "", "img": "", "idea": "Gambar medal / trofi"},
      ]},
    ]
  },

  // ---------- STORIES (the ring around the profile picture) ----------
  stories: [
    {"text": "Kena belajar swing 100 kali", "img": "https://images.pexels.com/photos/34926918/pexels-photo-34926918.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar raket", "time": "4h"},
    {"text": "Tak rasa tangan", "img": "https://images.pexels.com/photos/236372/pexels-photo-236372.jpeg?auto=compress&cs=tinysrgb&w=1080", "idea": "Gambar tangan / gambar terduduk", "time": "2h"},
  ],

  // ---------- POSTS (newest first) ----------
  posts: [
    {
      "img": "https://images.pexels.com/photos/31790661/pexels-photo-31790661.jpeg?auto=compress&cs=tinysrgb&w=1080",   "idea": "Gambar Nuha dengan team / di court / pertandingan",
      "caption": "SKUAD NEGERI 🔥 12 tahun aku tunggu benda ni. Terima kasih @jebat.f_mutiara sebab percaya dulu masa semua orang tak percaya",
      "time": "6 hours ago",
      "likes": ["atul"], "extra": 168,
      "comments": [
        {"by": "bulan", "t": "KAK NUHAAA 😭😭", "time": "6h"},
        {"by": "harun", "t": "bangga dengan kau", "time": "6h"},
        {"by": "jebat", "t": "Told you", "time": "6h"},
        {"by": "nuha", "t": "@jebat.f_mutiara bang, tak pernah cakap pun", "time": "6h"},
        {"by": "anggun", "t": "Alhamdulillah. Bangga dengan Nuha ❤️", "time": "6h"},
        {"by": "atul", "t": "💕", "time": "6h"},
      ]
    },
    {
      "img": "https://images.pexels.com/photos/35855781/pexels-photo-35855781.jpeg?auto=compress&cs=tinysrgb&w=1080",   "idea": "Gambar tasik / gambar lari dengan Atul",
      "caption": "Partner lari pagi @lembayung.atul. Dia lari laju daripada aku 🫢 Jangan bagitahu coach",
      "time": "2 days ago",
      "likes": ["bulan"], "extra": 74, "tagged": ["atul"],
      "comments": [
        {"by": "harun", "t": "Atul kan, dia dari dulu lari laju", "time": "2d"},
        {"by": "atul", "t": "🤫", "time": "2d"},
      ]
    },
    {
      "img": "https://images.pexels.com/photos/8099695/pexels-photo-8099695.jpeg?auto=compress&cs=tinysrgb&w=1080",   "idea": "Gambar buku warna merah / buku terbuka dengan tulisan",
      "caption": "Terima kasih sang permata yang memberi bakti",
      "time": "5 days ago",
      "likes": ["jebat"], "extra": 183,
      "comments": [
        {"by": "bulan", "t": "Rinduuu 🥹", "time": "5d"},
        {"by": "anggun", "t": "Jangan buat akak menyesal pulangkan buku tu balik 😔", "time": "5d"},
      ]
    },
    {
      "img": "https://images.pexels.com/photos/15616259/pexels-photo-15616259.jpeg?auto=compress&cs=tinysrgb&w=1080",   "idea": "Gambar test paper / coding / assignments",
      "caption": "Once aku dah habis exam, habis bulu tangkis aku kerjakan",
      "time": "1 week ago",
      "likes": ["jebat"], "extra": 120,
      "comments": [
        {"by": "jebat", "t": "Sabar Nuha. Fikir belajar dulu", "time": "1w"},
        {"by": "atul", "t": "💪", "time": "1w"},
      ]
    },
    {
      "img": "https://images.pexels.com/photos/16539682/pexels-photo-16539682.jpeg?auto=compress&cs=tinysrgb&w=1080",   "idea": "Gambar kasut baru",
      "caption": "New shoes! 👟",
      "time": "2 weeks ago",
      "likes": ["atul"], "extra": 64,
      "comments": [
      ]
    },
    {
      "img": "https://images.pexels.com/photos/8371880/pexels-photo-8371880.jpeg?auto=compress&cs=tinysrgb&w=1080",   "idea": "Gambar tangan berbalut / kecederaan dengan peace sign",
      "caption": "Sikit je & dah biasa ✌️",
      "time": "3 weeks ago",
      "likes": ["anggun"], "extra": 140,
      "comments": [
        {"by": "anggun", "t": "Ya Allah, macam mana boleh jadi tu?!", "time": "3w"},
        {"by": "nuha", "t": "@anggun.omar nuha… jatuh…?", "time": "3w"},
        {"by": "anggun", "t": "@nuha.vibes Kamu ni Nuhaaa", "time": "3w"},
        {"by": "jebat", "t": "@anggun.omar Athletes memang prone to injury. Tak apalah", "time": "3w"},
        {"by": "anggun", "t": "@jebat.f_mutiara Jangan jadi enabler eh!", "time": "3w"},
        {"by": "bulan", "t": "Get well soon kak Nuha", "time": "3w"},
        {"by": "nuha", "t": "@sate_bulan 😻", "time": "3w"},
      ]
    },
    {
      "img": "https://images.pexels.com/photos/29162702/pexels-photo-29162702.jpeg?auto=compress&cs=tinysrgb&w=1080",   "idea": "Gambar sungai",
      "caption": "The sound reminds me of home",
      "time": "1 month ago",
      "likes": ["harun"], "extra": 88,
      "comments": [
        {"by": "harun", "t": "mungkin aku pun kena pergi healing tepi sungai", "time": "4w"},
        {"by": "nuha", "t": "@harunila_ cubalah. best gila", "time": "4w"},
      ]
    },
    {
      "img": "https://images.pexels.com/photos/16384679/pexels-photo-16384679.jpeg?auto=compress&cs=tinysrgb&w=1080",   "idea": "Gambar pegang/gigit medal / Strava / fun run",
      "caption": "First time join fun run dekat universiti. The best thing ever 🏃🏻‍♀️",
      "time": "2 months ago",
      "likes": ["jebat"], "extra": 151,
      "comments": [
        {"by": "jebat", "t": "Kemain aktif ya kau sejak masuk uni", "time": "8w"},
        {"by": "nuha", "t": "@jebat.f_mutiara atlet kan, kenalah fit", "time": "8w"},
        {"by": "atul", "t": "Bestnya", "time": "8w"},
      ]
    },
    {
      "img": "https://images.pexels.com/photos/8454928/pexels-photo-8454928.jpeg?auto=compress&cs=tinysrgb&w=1080",   "idea": "Gambar dari belakang sambil stretching",
      "caption": "A little bit of freedom is nice, don't you think? Hope this degree life bring me happiness",
      "time": "4 months ago",
      "likes": ["anggun"], "extra": 203,
      "comments": [
        {"by": "anggun", "t": "Semoga Nuha seronok dekat tempat baru ❤️", "time": "16w"},
        {"by": "atul", "t": "🌻", "time": "16w"},
        {"by": "harun", "t": "dulu banyak main. sekarang tak boleh main-main dah", "time": "16w"},
        {"by": "nuha", "t": "@harunila_ diammm", "time": "16w"},
        {"by": "bulan", "t": "Bulan doakan yang terbaik untuk Kak Nuha", "time": "16w"},
        {"by": "jebat", "t": "All the best Nuha", "time": "16w"},
      ]
    },
  ]
});
