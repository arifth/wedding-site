// Single source of truth for invitation wording.
const mapsUrl = (q) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(q)}`

export const invitation = {
  shortNames: 'Arif & Livvya',
  dateLong: 'Minggu, 20 Desember 2026',
  salam: "Assalamu'alaikum Warahmatullahi Wabarakatuh",
  salamClosing: "Wassalamu'alaikum Warahmatullahi Wabarakatuh",
  opening: 'Maha Suci Allah SWT yang menciptakan manusia berpasang-pasangan.',
  invite: 'Kami mengharap kehadiran Bapak/Ibu/Saudara/Saudari pada acara Akad & Intimate Wedding:',
  thanks: 'Atas kehadiran serta doa restunya, kami mengucapkan banyak terimakasih.',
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
      time: 'Pukul 07.30 WIB',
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
  // TODO: DUMMY DATA, replace with the real accounts and address before sharing the link.
  gift: {
    intro: 'Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun jika Anda ingin memberikan tanda kasih, Anda dapat memberikannya melalui:',
    accounts: [
      { bank: 'BCA', number: '1234567890', holder: 'Arif Muhamad Thalhah' },
      { bank: 'Mandiri', number: '0987654321000', holder: 'Livvya Laksmitha Cahyaningtyas' },
    ],
    address: {
      recipient: 'Arif Muhamad Thalhah',
      phone: '0812-3456-7890',
      lines: 'Jl. Contoh Alamat No. 123, RT.001/RW.002, Kel. Contoh, Kec. Contoh, Kota Bekasi, Jawa Barat 17100',
    },
  },
}
