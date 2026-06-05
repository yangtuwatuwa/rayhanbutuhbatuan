// Posts data — userId references JSONPlaceholder API user IDs (1-10)
export const posts = [
  {
    id: 1, userId: 2, username: "", displayName: "", avatar: "",
    content: "gila lu tau gak sih? ducati menang lomba motor gp 2011 gak canda doang",
    image: null,
    likes: 234, isLiked: false,
    comments: [
      { id: 1, userId: 3, username: "", avatar: "", content: "gak lucu bang", timestamp: "2026-05-25T14:30:00Z" },
      { id: 2, userId: 7, username: "", avatar: "", content: "dikit lagi lucu bang", timestamp: "2026-05-25T15:10:00Z" },
    ],
    timestamp: "2026-05-25T12:00:00Z", shares: 45,
  },
  {
    id: 2, userId: 3, username: "", displayName: "", avatar: "",
    content: "info burung yang bagus mas buat lomba",
    image: null,
    likes: 892, isLiked: false,
    comments: [
      { id: 3, userId: 2, username: "", avatar: "", content: "perkutut nih 200 ambil", timestamp: "2026-05-24T19:20:00Z" },
      { id: 3, userId: 1, username: "", avatar: "", content: "burung merpati nih 450 lok bekasi cod di depok", timestamp: "2026-05-24T19:20:00Z" },
      
      { id: 3, userId: 9, username: "", avatar: "", content: "burung lu aje bang cakep tuh", timestamp: "2026-05-24T19:20:00Z" },
    ],
    timestamp: "2026-02-24T18:30:00Z", shares: 126,
  },
  {
    id: 3, userId: 5, username: "", displayName: "", avatar: "",
    content: "siang mas jangan lupa bersyukur ya",
    image: null,
    likes: 1543, isLiked: false,
    comments: [
      { id: 4, userId: 1, username: "", avatar: "", content: "salam intermilan bang", timestamp: "2026-05-26T09:00:00Z" },
    ],
    timestamp: "2026-05-26T07:00:00Z", shares: 312,
  },
  {
    id: 4, userId: 8, username: "", displayName: "", avatar: "",
    content: "diam bukan berarti penakut justru itulah kunci nya",
    image: null,
    likes: 456, isLiked: false,
    comments: [
      { id: 5, userId: 6, username: "", avatar: "", content: "enak nih gw susupin judol😋", timestamp: "2026-05-23T20:30:00Z" },
    ],
    timestamp: "2026-05-23T19:00:00Z", shares: 67,
  },
  {
    id: 5, userId: 4, username: "", displayName: "", avatar: "",
    content: "New digital painting dropped! 🎨 This one took me about 40 hours. Inspired by the aurora borealis in Iceland.",
    image: null,
    likes: 2103, isLiked: false,
    comments: [
      { id: 6, userId: 10, username: "", avatar: "", content: "salam interkuler kak", timestamp: "2026-05-22T16:45:00Z" },
      { id: 7, userId: 2, username: "", avatar: "", content: "yang mau telor asin wa saya ya", timestamp: "2026-05-22T17:30:00Z" },
    ],
    timestamp: "2026-05-22T15:00:00Z", shares: 289,
  },
  {
    id: 6, userId: 7, username: "", displayName: "", avatar: "",
    content: "New track is finally done! 🎵 3 months of production, countless late nights. Link in bio!",
    image: null,
    likes: 567, isLiked: false,
    comments: [
      { id: 7, userId: 2, username: "", avatar: "", content: "ngomong apa sih lu?", timestamp: "2026-05-22T17:30:00Z" },
    ],
    timestamp: "2026-05-24T21:00:00Z", shares: 78,
  },
  {
    id: 7, userId: 9, username: "", displayName: "", avatar: "",
    content: "'masyakarat gak pake dolar' palelu gendeng",
    image: null,
    likes: 3421, isLiked: false,
    comments: [
      { id: 8, userId: 3, username: "", avatar: "", content: "jangan salah banyak loh proyek beliau yang strategis", timestamp: "2026-05-20T08:30:00Z" },
      { id: 8, userId: 2, username: "", avatar: "", content: "kamu jangan remehin proyek beliau beliau banyak berkorban untuk negri ini", timestamp: "2026-05-20T08:30:00Z" },
      { id: 8, userId: 1, username: "", avatar: "", content: "kalian boleh benci tapi kita lihat di akhirat yang membenci ini akan di mintai pertanggung jawaban loh", timestamp: "2026-05-20T08:30:00Z" },
      { id: 8, userId: 4, username: "", avatar: "", content: "yaelah bang pasti golput", timestamp: "2026-05-20T08:30:00Z" },
      { id: 8, userId: 5, username: "", avatar: "", content: "jangan iri bos kalo abah kalah", timestamp: "2026-05-20T08:30:00Z" },
      { id: 8, userId: 6, username: "", avatar: "", content: "ia adalah panutan hidup ku", timestamp: "2026-05-20T08:30:00Z" },
      { id: 8, userId: 7, username: "", avatar: "", content: "hidup jkw", timestamp: "2026-05-20T08:30:00Z" },
      { id: 8, userId: 8, username: "", avatar: "", content: "gilak langsung di serang anjir, gini amat demi uang ribuan doang", timestamp: "2026-05-20T08:30:00Z" },
      { id: 8, userId: 9, username: "", avatar: "", content: "bazzer 02 banyak banget anjay", timestamp: "2026-05-20T08:30:00Z" },
      { id: 8, userId: 1, username: "", avatar: "", content: "kamu udh mampu apa untuk negri ini", timestamp: "2026-05-20T08:30:00Z" },
      { id: 8, userId: 3, username: "", avatar: "", content: "pasti iri ya jagoan nya kalah", timestamp: "2026-05-20T08:30:00Z" },
      { id: 8, userId: 3, username: "", avatar: "", content: "sono pergi aja ke yordania anak abah", timestamp: "2026-05-20T08:30:00Z" },
      { id: 8, userId: 3, username: "", avatar: "", content: "anak abah nih pasti", timestamp: "2026-05-20T08:30:00Z" },
      
      { id: 8, userId: 3, username: "", avatar: "", content: "jangan salah banyak loh proyek beliau yang strategis", timestamp: "2026-05-20T08:30:00Z" },
    ],
    timestamp: "2026-05-20T06:00:00Z", shares: 534,
  },
  {
    id: 8, userId: 1, username: "", displayName: "", avatar: "",
    content: "gelo ulangan rpl susah banget anjay, ada yang bisa jokiin gak?",
    image: null,
    likes: 198, isLiked: false,
    comments: [
      { id: 9, userId: 2, username: "", avatar: "", content: "gw aja sini 300k udh siap deploy mas", timestamp: "2026-05-25T18:00:00Z" },
    ],
    timestamp: "2026-05-25T16:00:00Z", shares: 23,
  },
  {
    id: 9, userId: 6, username: "", displayName: "", avatar: "",
    content: "mas event balap deket kampung rambutan daerah mana?",
    image: null,
    likes: 321, isLiked: false,
    comments: [],
    timestamp: "2026-05-21T13:00:00Z", shares: 54,
  },
  {
    id: 10, userId: 10, username: "", displayName: "", avatar: "",
    content: "wowok kepeleset lantai kamar mandi bang",
    image: null,
    likes: 445, isLiked: false,
    comments: [],
    timestamp: "2026-05-23T11:00:00Z", shares: 92,
  },
];
