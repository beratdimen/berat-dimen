// Arama sonuçlarında görünen başlık ve açıklamalar ile hizmet sayfalarındaki sorular.
// Başlıklar insanların Google'a yazdığı sözcüklerle başlar; sonuna " | Berat Dimen" eklenir.
export const serviceSeo = {
  "pc-laptop": {
    title: { tr: "Bilgisayar ve laptop tamiri İstanbul", en: "Computer and laptop repair in Istanbul" },
    description: {
      tr: "İstanbul'da bilgisayar ve laptop tamiri, bakımı, parça değişimi, format ve program kurulumu. Açılmayan, ısınan ya da yavaşlayan cihazınız için WhatsApp'tan yazın.",
      en: "Computer and laptop repair, maintenance, part replacement and system setup in Istanbul. Message me about a device that is slow, hot or won't start.",
    },
    faq: {
      tr: [
        ["Laptopum açılmıyor, ne yapmalıyım?", "Önce şarj aletini ve prizi değiştirip deneyin. Yine açılmıyorsa cihazın modelini, ışık yanıp yanmadığını ve ses gelip gelmediğini bana yazın. Sorun adaptörde, ekranda, bellekte ya da anakartta olabilir, incelemeden kesin bir şey söylenmez."],
        ["Bilgisayarım neden yavaşladı?", "En sık nedenler dolu ya da eski bir disk, yetersiz bellek, açılışta çalışan fazla program ve tozdan dolayı ısınmadır. Çoğu durumda bakım, SSD ya da bellek yükseltmesi yeni cihaz almaktan önce denenmeye değer."],
        ["Format atınca dosyalarım silinir mi?", "Format, işletim sisteminin bulunduğu bölümdeki dosyaları siler. Bu yüzden önce hangi dosyaların kalması gerektiğini konuşur, onları yedekler, sonra kuruluma geçerim."],
        ["Laptop tamiri ne kadar tutar?", "Ücret arızaya ve gereken parçaya göre değişir. Önce arızayı bulur, ne gerektiğini size söylerim. Siz onaylamadan onarıma başlamam."],
      ],
      en: [
        ["My laptop won't turn on. What should I do?", "Try another charger and wall socket first. If it still won't start, send me the model and tell me whether any lights or sounds come on. The fault could be in the adapter, screen, memory or motherboard, so it needs an inspection."],
        ["Why has my computer become slow?", "The usual causes are a full or ageing disk, too little memory, too many startup programs and overheating from dust. A service, an SSD or more memory is often worth trying before buying a new computer."],
        ["Will I lose my files if the system is reinstalled?", "Reinstalling erases the files on the system partition. We first agree on what must be kept, I back it up, and only then do I start."],
        ["How much does a laptop repair cost?", "It depends on the fault and the part. I find the problem first and tell you what is needed. I don't start the repair until you approve."],
      ],
    },
  },
  "web-development": {
    title: { tr: "Web sitesi yapımı ve tasarımı İstanbul", en: "Web design and development in Istanbul" },
    description: {
      tr: "Kurumsal ve kişisel web sitesi yapımı. Next.js, React ve WordPress ile hızlı, telefona uyumlu, Google'da bulunabilen siteler. Yaptığım projelere bakın, fikrinizi yazın.",
      en: "Business and personal websites built with Next.js, React and WordPress. Fast, mobile friendly and easy for Google to find. See my projects and tell me your idea.",
    },
    faq: {
      tr: [
        ["Web sitesi yaptırmak için neye ihtiyacım var?", "Sitenin amacını, beğendiğiniz birkaç örneği ve varsa logonuzu, metinlerinizi ve fotoğraflarınızı göndermeniz yeterli. Alan adınız ya da barındırmanız yoksa birlikte seçeriz."],
        ["Web sitesi fiyatı neye göre değişir?", "Sayfa sayısına, tasarımın özel olup olmamasına, dil sayısına ve yönetim paneli gibi ek ihtiyaçlara göre değişir. Ne istediğinizi yazarsanız kapsamı netleştirip size bir fiyat söylerim."],
        ["WordPress mi, Next.js mi seçmeliyim?", "İçeriği sık sık kendiniz değiştirecekseniz WordPress daha rahattır. Hız ve özel tasarım öndeyse Next.js daha uygundur. İhtiyacınızı dinleyip size uyanı öneririm."],
        ["Sitem Google'da çıkar mı?", "Siteyi başlıkları, açıklamaları, site haritası ve hızıyla Google'ın okuyabileceği şekilde hazırlarım. Sıralama ise rekabete, içeriğe ve zamana bağlıdır, kimse belirli bir sırayı garanti edemez."],
      ],
      en: [
        ["What do I need before you build my website?", "Tell me what the site is for and send a few examples you like, plus your logo, text and photos if you have them. If you don't have a domain or hosting yet, we choose them together."],
        ["What affects the price of a website?", "The number of pages, how custom the design is, how many languages it needs and extras such as an admin panel. Tell me what you want and I'll define the scope and give you a price."],
        ["Should I choose WordPress or Next.js?", "WordPress is more comfortable if you will change the content often yourself. Next.js fits better when speed and a custom design matter most. I'll recommend one after hearing what you need."],
        ["Will my site appear on Google?", "I prepare the titles, descriptions, sitemap and speed so that Google can read the site well. The ranking depends on competition, content and time, and nobody can guarantee a position."],
      ],
    },
  },
  "network-server": {
    title: { tr: "Ofis ağ kurulumu ve IT desteği İstanbul", en: "Office network and IT support in Istanbul" },
    description: {
      tr: "Ofisler için ağ ve sunucu kurulumu, Active Directory, dosya sunucusu ve kullanıcı desteği. İstanbul'da yerinde, diğer şehirlerde uzaktan IT desteği.",
      en: "Network and server setup, Active Directory, file servers and user support for offices. On site in Istanbul, remotely elsewhere.",
    },
    faq: {
      tr: [
        ["Küçük bir ofisin sunucuya ihtiyacı var mı?", "Her ofisin yok. Birkaç kişi yalnızca dosya paylaşıyorsa bir NAS yetebilir. Kullanıcı hesaplarını, yetkileri ve bilgisayarları tek yerden yönetmek istiyorsanız sunucu ve Active Directory mantıklı olur."],
        ["Uzaktan destek veriyor musunuz?", "Evet. Yazılım, kullanıcı hesabı ve ayar sorunlarının çoğu uzaktan bağlanarak çözülür. Kablo, donanım ya da cihaz arızası varsa yerinde bakmak gerekir."],
        ["Ofiste internet sürekli kopuyor, neden olabilir?", "Sorun internet hattında, modemde, switch'te, kabloda ya da Wi-Fi'da olabilir. Kopmanın bütün cihazlarda mı yoksa bazılarında mı yaşandığını yazarsanız arızanın yeri çok daha hızlı bulunur."],
      ],
      en: [
        ["Does a small office need a server?", "Not always. If a few people only share files, a NAS may be enough. A server with Active Directory makes sense when you want to manage accounts, permissions and computers from one place."],
        ["Do you offer remote support?", "Yes. Most software, account and settings problems can be solved over a remote connection. Cable, hardware and device faults need a visit."],
        ["Our office internet keeps dropping. What could it be?", "It could be the line, modem, switch, cabling or Wi-Fi. Tell me whether every device loses the connection or only some, and the fault becomes much quicker to find."],
      ],
    },
  },
  "nas-backup": {
    title: { tr: "QNAP NAS kurulumu ve veri yedekleme", en: "QNAP NAS setup and data backup" },
    description: {
      tr: "QNAP NAS kurulumu, RAID ve depolama havuzu yapılandırma, kullanıcı yetkileri ve günlük otomatik yedekleme. Ofisinizin dosyaları tek yerde ve yedekli olsun.",
      en: "QNAP NAS installation, RAID and storage pools, user permissions and daily automatic backups. Keep your office files in one place and backed up.",
    },
    faq: {
      tr: [
        ["RAID yedekleme yerine geçer mi?", "Hayır. RAID bir disk bozulduğunda çalışmaya devam etmenizi sağlar, ama silinen ya da şifrelenen dosyayı geri getirmez. Bu yüzden ayrı bir cihaza ya da konuma yedek almak gerekir."],
        ["Hangi NAS bana uygun?", "Kullanıcı sayısına, veri miktarına ve cihazda ne çalıştıracağınıza bağlıdır. Bunları yazarsanız disk sayısını ve modeli birlikte belirleriz."],
        ["Mevcut dosyalarım NAS'a taşınabilir mi?", "Evet. Bilgisayarlardaki ve eski sunucudaki dosyalar klasör düzeni ve yetkileri belirlendikten sonra NAS'a aktarılır."],
      ],
      en: [
        ["Is RAID a backup?", "No. RAID keeps you working when a disk fails, but it won't bring back a deleted or encrypted file. You still need a copy on a separate device or in another location."],
        ["Which NAS is right for me?", "It depends on the number of users, the amount of data and what you want to run on it. Send me those details and we'll choose the model and disks together."],
        ["Can my existing files be moved to the NAS?", "Yes. Files from computers and an old server are moved once the folder structure and permissions are settled."],
      ],
    },
  },
  printers: {
    title: { tr: "Yazıcı tamiri, bakımı ve kiralama İstanbul", en: "Printer repair, service and rental in Istanbul" },
    description: {
      tr: "İstanbul'da yazıcı tamiri, onarımı, bakımı, kurulumu ve yazıcı kiralama. Kağıt sıkıştıran, çizgili basan ya da ağda görünmeyen yazıcınız için WhatsApp'tan yazın.",
      en: "Printer repair, maintenance, setup and rental in Istanbul. Message me if your printer jams, prints lines or doesn't show up on the network.",
    },
    faq: {
      tr: [
        ["Yazıcım neden çizgili ya da soluk basıyor?", "Mürekkepli yazıcılarda genellikle kafa tıkanır, lazer yazıcılarda ise toner ya da drum aşınır. Bir deneme çıktısının fotoğrafını gönderirseniz nedenini tahmin etmek kolaylaşır."],
        ["Yazıcı sürekli kağıt sıkıştırıyor, tamir edilir mi?", "Çoğu zaman evet. Sebep genellikle aşınmış kağıt alma lastikleri, içeride kalmış bir kağıt parçası ya da uygun olmayan kağıttır. Temizlik ve parça değişimiyle düzelebilir."],
        ["Yazıcı bilgisayarda görünmüyor, ne yapmalıyım?", "Yazıcının ve bilgisayarın aynı ağda olduğundan emin olun, ikisini de yeniden başlatın. Sorun sürerse sürücü ya da IP adresi ayarı gerekir, bunu çoğunlukla uzaktan da çözebilirim."],
        ["Yazıcı kiralamak mı, satın almak mı mantıklı?", "Aylık baskınız yüksekse ya da bakımla uğraşmak istemiyorsanız kiralama rahat olur. Ayda az sayıda çıktı alıyorsanız satın almak genellikle yeterlidir. Baskı miktarınızı yazın, birlikte karşılaştıralım."],
      ],
      en: [
        ["Why does my printer print lines or faded pages?", "On inkjet printers the head is usually clogged. On laser printers the toner or drum is often worn. A photo of a test page makes the cause easier to guess."],
        ["My printer keeps jamming. Can it be repaired?", "Usually, yes. Worn pickup rollers, a scrap of paper left inside or unsuitable paper are the common causes. Cleaning and a part replacement can fix it."],
        ["My computer can't find the printer. What should I do?", "Check that both are on the same network and restart them. If it still doesn't appear, the driver or IP address needs attention, which I can often sort out remotely."],
        ["Is it better to rent or buy a printer?", "Renting is convenient if you print a lot or don't want to deal with maintenance. If you print only a little each month, buying is usually enough. Tell me your volume and we'll compare."],
      ],
    },
  },
  "electronics-repair": {
    title: { tr: "Elektronik alet tamiri ve kart onarımı İstanbul", en: "Electronics and circuit board repair in Istanbul" },
    description: {
      tr: "İstanbul'da elektronik alet tamiri, elektronik kart onarımı ve arıza tespiti. Cihazınızı atmadan önce fotoğrafını gönderin, onarmaya değer mi söyleyeyim.",
      en: "Electronics repair, circuit board repair and fault finding in Istanbul. Send me a photo before you throw the device away and I'll say if it's worth fixing.",
    },
    faq: {
      tr: [
        ["Hangi elektronik aletleri tamir ediyorsunuz?", "Aletin ne olduğunu, modelini ve arızasını bir fotoğrafla birlikte yazın. Onarabileceğim bir cihazsa inceleme için ne gerektiğini, değilse bunu açıkça söylerim."],
        ["Bozulan aleti tamir ettirmek mantıklı mı?", "Arıza sigorta, kondansatör ya da bağlantı gibi küçük bir parçadaysa çoğu zaman mantıklıdır. Parça bulunmuyorsa ya da onarım yenisinin fiyatına yaklaşıyorsa size tamir ettirmemenizi öneririm."],
        ["Cihaza sıvı döküldü, ne yapmalıyım?", "Hemen fişini çekin, pili çıkıyorsa çıkarın ve çalıştırmayı denemeyin. Kart temizlenmeden elektrik verilirse arıza büyüyebilir."],
      ],
      en: [
        ["Which devices do you repair?", "Send me the type, model and fault with a photo. If I can repair it, I'll tell you what the inspection needs. If I can't, I'll say so plainly."],
        ["Is it worth repairing a broken device?", "Often yes, when the fault is a small part such as a fuse, capacitor or connector. If parts aren't available or the repair costs almost as much as a new one, I'll advise against it."],
        ["I spilled liquid on a device. What should I do?", "Unplug it at once, remove the battery if you can and don't try to switch it on. Powering the board before it is cleaned can make the damage worse."],
      ],
    },
  },
};
