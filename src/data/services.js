export const services = [
  {
    slug: "pc-laptop",
    icon: "laptop",
    short: { tr: "PC ve laptop", en: "PC and laptop" },
    title: { tr: "Bilgisayar ve laptop tamiri, bakımı", en: "Computer and laptop repair" },
    summary: {
      tr: "Açılmayan, ısınan ya da yavaşlayan bilgisayarın sorununu bulur ve gideririm.",
      en: "I find and fix what makes your computer slow, hot or unwilling to start.",
    },
    intro: {
      tr: "Laptop servislerinde başladığım işi hâlâ sürdürüyorum: önce arızanın kaynağını bulurum, sonra parçayı değiştirir ya da yazılımı düzeltirim.",
      en: "I started out in laptop repair shops and still do the same work: find the source of the fault first, then replace the part or fix the software.",
    },
    items: {
      tr: ["Donanım arızası tespiti ve onarımı", "Parça değişimi ve sistem yükseltme", "İşletim sistemi, sürücü ve program kurulumu", "Bakım ve performans iyileştirme"],
      en: ["Hardware diagnosis and repair", "Part replacement and upgrades", "Operating system, driver and software setup", "Maintenance and performance tuning"],
    },
    steps: {
      tr: [["Sorunu anlatın", "Cihazın modelini ve ne zaman sorun çıkardığını yazın."], ["Arızayı bulayım", "Cihazı inceler, neyin bozulduğunu size açıklarım."], ["Onarım", "Siz onayladıktan sonra parçayı değiştirir ya da yazılımı düzeltirim."], ["Test ve teslim", "Cihazı çalışır halde denedikten sonra teslim ederim."]],
      en: [["Describe the problem", "Send me the model and when the fault happens."], ["Diagnosis", "I inspect the device and explain what has failed."], ["Repair", "Once you approve, I replace the part or fix the software."], ["Test and hand over", "I test the device before giving it back to you."]],
    },
  },
  {
    slug: "web-development",
    icon: "code",
    short: { tr: "Web sitesi", en: "Websites" },
    title: { tr: "Kurumsal ve kişisel web sitesi", en: "Business and personal websites" },
    summary: {
      tr: "Şirketiniz ya da kendiniz için hızlı, telefona uyumlu web siteleri yaparım.",
      en: "I build fast, mobile-friendly websites for your company or for yourself.",
    },
    intro: {
      tr: "İhtiyaca göre Next.js ve React ile sıfırdan geliştiririm ya da içeriği kendiniz yönetmek istiyorsanız WordPress kurarım.",
      en: "Depending on what you need, I build from scratch with Next.js and React, or set up WordPress if you want to manage the content yourself.",
    },
    items: {
      tr: ["Kurumsal tanıtım siteleri", "Kişisel site ve portfolyo", "WordPress kurulumu ve düzenleme", "Çok dilli ve koyu temalı arayüzler", "Yayına alma"],
      en: ["Company websites", "Personal sites and portfolios", "WordPress setup and customisation", "Multilingual and dark-mode interfaces", "Launch and deployment"],
    },
    steps: {
      tr: [["İhtiyacı konuşalım", "Sitenin kime, ne anlatacağını belirleriz."], ["Tasarım", "Sayfa düzenini ve görünümü sizinle netleştiririm."], ["Geliştirme", "Siteyi kodlar, telefonda ve bilgisayarda denerim."], ["Yayın", "Alan adına bağlar ve yayına alırım."]],
      en: [["Talk it through", "We decide who the site is for and what it should say."], ["Design", "I settle the layout and look with you."], ["Build", "I code the site and test it on phones and computers."], ["Launch", "I connect your domain and put the site live."]],
    },
  },
  {
    slug: "network-server",
    icon: "network",
    short: { tr: "Ağ ve sunucu", en: "Network and server" },
    title: { tr: "Ofis ağı, sunucu ve IT desteği", en: "Office network, server and IT support" },
    summary: {
      tr: "Ofisinizin ağını, sunucusunu ve kullanıcı hesaplarını kurar, çalışır tutarım.",
      en: "I set up your office network, server and user accounts, and keep them running.",
    },
    intro: {
      tr: "Bugün de kurumsal bir ekibin IT altyapısıyla ilgileniyorum: Active Directory'den dosya sunucusuna, bağlantı sorunlarından son kullanıcı desteğine kadar.",
      en: "I look after a company's IT infrastructure today: from Active Directory and file servers to connection problems and end-user support.",
    },
    items: {
      tr: ["Sunucu kurulumu ve yapılandırma", "Active Directory, kullanıcı ve yetki yönetimi", "Dosya sunucusu ve ortak klasörler", "Ağ kurulumu ve bağlantı sorunları", "Uzaktan ve yerinde kullanıcı desteği"],
      en: ["Server setup and configuration", "Active Directory, users and permissions", "File servers and shared folders", "Network setup and connection issues", "Remote and on-site user support"],
    },
    steps: {
      tr: [["Mevcut durum", "Kaç kullanıcı, hangi cihazlar, nerede sorun var, bakarım."], ["Plan", "Ağ, sunucu ve yetki yapısını birlikte belirleriz."], ["Kurulum", "Sistemi kurar, bilgisayarları bağlarım."], ["Destek", "Sorun çıktığında uzaktan ya da yerinde müdahale ederim."]],
      en: [["Current state", "I look at your users, devices and trouble spots."], ["Plan", "We agree on the network, server and permission structure."], ["Setup", "I install the system and connect the computers."], ["Support", "When something breaks, I help remotely or on site."]],
    },
  },
  {
    slug: "nas-backup",
    icon: "nas",
    short: { tr: "NAS ve yedekleme", en: "NAS and backup" },
    title: { tr: "QNAP NAS ve yedekleme", en: "QNAP NAS and backup" },
    summary: {
      tr: "Dosyalarınızı tek yerde toplar, her gün otomatik yedeklenmesini sağlarım.",
      en: "I bring your files together in one place and have them backed up every day.",
    },
    intro: {
      tr: "QNAP cihazının kurulumundan disk yapısına, kullanıcı yetkilerinden günlük yedeklemeye kadar bütün süreci kurarım.",
      en: "I handle the whole process, from installing the QNAP device and arranging its disks to user permissions and daily backups.",
    },
    items: {
      tr: ["QNAP NAS kurulumu", "RAID ve depolama havuzu yapılandırma", "Klasör bazında kullanıcı yetkileri", "Günlük otomatik yedekleme ve takibi"],
      en: ["QNAP NAS installation", "RAID and storage pool configuration", "Per-folder user permissions", "Daily automatic backups and monitoring"],
    },
    steps: {
      tr: [["Veriyi tanıyalım", "Ne kadar veri var, kim neye erişecek, belirleriz."], ["Disk yapısı", "Uygun RAID ve depolama havuzunu kurarım."], ["Yetki ve erişim", "Kullanıcıları ve klasör izinlerini tanımlarım."], ["Yedekleme", "Otomatik yedeği kurar, çalıştığını kontrol ederim."]],
      en: [["Know the data", "We work out how much there is and who needs what."], ["Disk layout", "I set up a suitable RAID and storage pool."], ["Access", "I create the users and folder permissions."], ["Backup", "I schedule automatic backups and check that they run."]],
    },
  },
  {
    slug: "printers",
    icon: "printer",
    short: { tr: "Yazıcı", en: "Printers" },
    title: { tr: "Yazıcı tamiri, bakımı ve kiralama", en: "Printer repair, service and rental" },
    summary: {
      tr: "Yazıcınızı kurar, bakımını yapar, isterseniz kiralık yazıcı sağlarım.",
      en: "I install and service your printer, or supply a rental one if you prefer.",
    },
    intro: {
      tr: "Tek bir ev yazıcısı ya da ofisteki herkesin kullandığı ağ yazıcısı olabilir. Kurulumdan arızaya kadar ilgilenirim.",
      en: "It can be a single home printer or a network printer the whole office shares. I take care of it from setup to repair.",
    },
    items: {
      tr: ["Yazıcı ve ağ yazıcısı kurulumu", "Periyodik bakım", "Arıza tespiti ve onarım", "Yazıcı kiralama"],
      en: ["Local and network printer setup", "Regular maintenance", "Diagnosis and repair", "Printer rental"],
    },
    steps: {
      tr: [["İhtiyacı yazın", "Yazıcının modelini ya da aylık baskı miktarınızı iletin."], ["Öneri", "Onarım, bakım ya da kiralama arasında size uyanı söylerim."], ["Kurulum veya onarım", "Yazıcıyı kurar ya da arızasını gideririm."], ["Deneme baskısı", "Bütün bilgisayarlardan çıktı alındığını kontrol ederim."]],
      en: [["Tell me what you need", "Send the printer model or how much you print a month."], ["Recommendation", "I suggest repair, maintenance or rental."], ["Setup or repair", "I install the printer or fix the fault."], ["Test print", "I check that every computer can print."]],
    },
  },
  {
    slug: "electronics-repair",
    icon: "chip",
    short: { tr: "Elektronik tamir", en: "Electronics" },
    title: { tr: "Elektronik alet tamiri", en: "Electronics repair" },
    summary: {
      tr: "Bozulan elektronik aletinizi atmadan önce bir de ben bakayım.",
      en: "Before you throw that broken device away, let me have a look at it.",
    },
    intro: {
      tr: "Elektrik-elektronik lisesi ve Elektronik Teknolojisi eğitimim var. Kartı okur, arızalı parçayı bulur, onarmaya değip değmeyeceğini açıkça söylerim.",
      en: "I trained in electrical and electronic technology. I read the board, find the failed part and tell you plainly whether a repair is worth it.",
    },
    items: {
      tr: ["Elektronik kartta arıza tespiti", "Arızalı parça değişimi", "Besleme ve bağlantı sorunları", "Onarım öncesi değerlendirme"],
      en: ["Fault finding on circuit boards", "Replacing failed components", "Power and connection problems", "Assessment before repair"],
    },
    steps: {
      tr: [["Aleti tarif edin", "Ne olduğunu, ne yaptığını ve varsa fotoğrafını gönderin."], ["Ölçüm", "Kartı ve beslemeyi ölçer, arızayı bulurum."], ["Karar", "Onarmaya değip değmeyeceğini söylerim, siz karar verirsiniz."], ["Onarım", "Parçayı değiştirir, aleti deneyip teslim ederim."]],
      en: [["Describe the device", "Say what it is and what it does. Add a photo if you can."], ["Measurement", "I test the board and power supply to find the fault."], ["Decision", "I tell you whether it is worth repairing. You decide."], ["Repair", "I replace the part, test the device and hand it back."]],
    },
  },
];

export const getService = (slug) => services.find((s) => s.slug === slug);
