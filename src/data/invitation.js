// Single source of truth for invitation wording.
const mapsUrl = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`

export const invitation = {
  shortNames: 'Arif & Livvya',
  dateLong: 'Minggu, 20 Desember 2026',
  salam: "Assalamu'alaikum Warahmatullahi Wabarakatuh",
  salamClosing: "Wassalamu'alaikum Warahmatullahi Wabarakatuh",
  opening: 'Maha Suci Allah SWT yang menciptakan manusia berpasang-pasangan.',
  heroTagline: 'We would love for you to be there—not just as a guest, but to mingle, share stories, and celebrate this special milestone with us.',
  invite: 'Dengan memohon rahmat dan ridho Allah SWT, serta rasa syukur atas perjalanan yang telah mempertemukan kami, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan menjadi bagian dari perayaan langkah awal hidup baru kami pada acara Akad & Intimate Mingle Wedding:',
  coupleNote: 'Tanpa mengurangi rasa hormat, acara ini diselenggarakan secara intimate berkonsep Syukuran & Ramah Tamah (Intimate Mingle Wedding). Acara ini kami rancang dengan nuansa simple, fun, hangat, dan penuh kekeluargaan yang dihadiri khusus oleh keluarga, kerabat, serta sahabat terdekat. Kami sangat menyambut kehadiran Bapak/Ibu/Saudara/i untuk berbaur, berbincang santai, dan menikmati hidangan bersama kami.',
  dressCode: {
    title: 'Celebration Note & Dress Code',
    note: 'We are hosting a relaxed, mingle-style celebration so we can freely catch up, share stories, and enjoy the afternoon together.',
    code: 'Smart Casual / Semi-Formal',
    tip: 'Comfortable footwear is highly encouraged!',
  },
  guestDressCode: {
    rows: [
      { who: 'Pria', text: 'Menggunakan Kemeja atau Batik' },
      { who: 'Wanita', text: 'Dibebaskan namun tetap sopan dan tidak terbuka' },
    ],
    // Hex values are approximated from the palette image.
    palette: [
      { name: 'White', hex: '#FFFFFF' },
      { name: 'Cream / Light Yellow', hex: '#FFF6E6' },
      { name: 'Baby Pink', hex: '#FFE2DA' },
      { name: 'Light Green', hex: '#EFF5EE' },
      { name: 'Light Blue', hex: '#D2E3EB' },
      { name: 'Light Gray', hex: '#F2F2F2' },
      { name: 'Light Taupe', hex: '#E4D9D6' },
    ],
    advice: 'Disarankan untuk menggunakan warna netral, pastel, nude, dan cerah.',
    avoid: 'Kami sangat menghargai jika para tamu tidak menggunakan warna hitam dan bold.',
  },
  rsvpNote: 'Karena acara ini diselenggarakan secara intimate bagi orang-orang terdekat, konfirmasi kehadiran Bapak/Ibu/Saudara/i sangat membantu kami dalam menyiapkan kenyamanan tempat dan hidangan.',
  thanks: 'Tiada kesan yang paling indah selain kehangatan canda tawa serta doa restu dari keluarga, kerabat, dan sahabat terdekat di hari bahagia kami. Doa baik dari Bapak/Ibu/Saudara/i menjadi bekal berharga bagi kami dalam membangun keluarga yang sakinah, mawaddah, warahmah. Atas kehadiran serta doa restunya, kami mengucapkan terima kasih yang sebesar-besarnya.',
  people: [
    {
      role: 'Mempelai Pria',
      name: 'Arif Muhamad Thalhah',
      parents: 'Putra Pertama dari Bapak Salnoveri dan Ibu (Almh.) Rildafarni - Ibu Iin',
    },
    {
      role: 'Mempelai Wanita',
      name: 'Livvya Laksmitha Cahyaningtyas',
      parents: 'Putri Pertama dari Bapak (Alm.) Widodo Laksana Nurtjahjo - Bapak Sumarno dan Ibu Devi',
    },
  ],
  events: [
    {
      key: 'akad',
      tab: 'Akad Nikah',
      date: 'Minggu, 20 Desember 2026',
      time: 'Pukul 07.30 - 09.00 WIB',
      venue: 'Masjid Baiturrahman Grand Galaxy',
      address: 'Jl. Taman Agave VIII, RT.006/RW.014, Jaka Setia, Kec. Bekasi Sel., Kota Bks, Jawa Barat 17147',
      map: mapsUrl('Masjid Baiturrahman Grand Galaxy, Jl. Taman Agave VIII, Bekasi Selatan'),
    },
    {
      key: 'intimate',
      tab: 'Intimate Wedding',
      date: 'Minggu, 20 Desember 2026',
      time: 'Pukul 11.00 - 13.00 WIB',
      venue: 'Hotel Grand Travello',
      address: 'Jl. Grand Kota Bintang RT.006/RW.017, Jakasampurna, Kec. Bekasi Bar., Kota Bks, Jawa Barat 17145',
      map: mapsUrl('Hotel Grand Travello, Jl. Grand Kota Bintang, Bekasi Barat'),
    },
  ],
  // `video` is optional: the card shows `src` as a frozen frame and plays the video when opened.
  // Media lives in /public/media (sources in /cards). Without `src` a placeholder colour shows.
  gallery: [
    { title: 'Awal Bertemu', desc: 'Cerita kami bermula dari pertemuan yang sederhana, tanpa rencana dan tanpa kata yang istimewa. Dari obrolan singkat itu tumbuh rasa nyaman yang perlahan mengubah segalanya.', src: '/media/card1.jpg', video: '/media/card1.mp4' },
    { title: 'Perjalanan Kami', desc: 'Kami tumbuh bersama melewati hari-hari yang penuh tawa dan juga ujian. Setiap langkah mengajarkan kami untuk saling percaya, saling menguatkan, dan tidak pernah menyerah.', src: '/media/card2.jpg' },
    { title: 'Lamaran', desc: 'Dengan restu keluarga, kami mengambil langkah pertama menuju ikatan yang suci. Hari itu menjadi awal dari janji untuk berjalan bersama selamanya.', src: '/media/card3.jpg', video: '/media/card3.mp4' },
    { title: 'Menuju Hari Bahagia', desc: 'Dengan doa restu dari keluarga dan sahabat, kami siap melangkah bersama. Kami berharap Anda hadir untuk berbagi kebahagiaan di hari istimewa kami.', src: '' },
  ],
  gift: {
    intro: 'Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun jika Anda ingin memberikan tanda kasih, Anda dapat memberikannya melalui:',
    accounts: [
      { bank: 'BCA', number: '6631293457', holder: 'Arif Muhamad Thalhah' },
      { bank: 'SeaBank', number: '901236077370', holder: 'Livvya Laksmitha Cahyaningtyas' },
    ],
    address: {
      recipient: 'Arif Muhamad Thalhah',
      phone: '0822-6863-3146',
      lines: 'Apartemen Center Point Tower A, No. 1016, Jl. Ahmad Yani No.Kav 20, RT.005/RW.002, Marga Jaya, Kec. Bekasi Sel., Kota Bks, Jawa Barat 17141',
    },
  },
}
