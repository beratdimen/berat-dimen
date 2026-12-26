export const games = [
  {
    slug: "network",
    icon: "network",
    title: { tr: "Ağı bağla", en: "Connect the network" },
    summary: { tr: "Kabloları çevirin, modemden gelen internet her bilgisayara ulaşsın.", en: "Rotate the cables until every computer is online." },
    how: { tr: "Bir kareye dokununca kablo çeyrek tur döner. Bütün kareler maviye dönünce ağ hazır.", en: "Tap a tile to turn its cable a quarter. When every tile is blue, the network is up." },
  },
  {
    slug: "bug-hunt",
    icon: "bug",
    title: { tr: "Bug avı", en: "Bug hunt" },
    summary: { tr: "30 saniyede kaç hata yakalarsınız? Sağlam dosyalara dokunmayın.", en: "How many bugs can you catch in 30 seconds? Leave the good files alone." },
    how: { tr: "Böceğe dokunursanız 1 puan kazanır, sağlam dosyaya dokunursanız 1 puan kaybedersiniz.", en: "Tap a bug to gain a point. Tap a good file and you lose one." },
  },
  {
    slug: "memory",
    icon: "ram",
    title: { tr: "Donanım hafızası", en: "Hardware memory" },
    summary: { tr: "Aynı donanım parçalarını eşleştirin.", en: "Match the pairs of hardware parts." },
    how: { tr: "Her hamlede iki kart açın. Ne kadar az hamle, o kadar iyi.", en: "Turn over two cards per move. The fewer moves, the better." },
  },
  {
    slug: "snake",
    icon: "cable",
    title: { tr: "Kablo yılanı", en: "Cable snake" },
    summary: { tr: "Veri paketlerini topladıkça kablo uzar. Kendinize dolanmayın.", en: "The cable grows with every data packet. Don't get tangled." },
    how: { tr: "Ok tuşlarıyla, kaydırarak ya da alttaki tuşlarla yön verin.", en: "Steer with the arrow keys, by swiping or with the buttons below." },
  },
];

export const getGame = (slug) => games.find((g) => g.slug === slug);
