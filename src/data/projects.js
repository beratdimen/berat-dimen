// YENİ PROJE EKLEMEK İÇİN
// 1. Görselleri public/images/projects/ içine koy.
// 2. Aşağıdaki listeye aynı yapıda bir nesne ekle.
// Liste, detay sayfası ve sitemap kendiliğinden güncellenir.
// "live" ve "stack" isteğe bağlıdır; yoksa sayfada görünmez.
const shots = (name, count) =>
  Array.from({ length: count }, (_, i) => `/images/projects/${name}-${i + 1}.webp`);

export const projects = [
  {
    slug: "cosmetic-med",
    title: "Cosmetic Med",
    color: "#e9b27c",
    live: "https://cosmeticmed.com.tr/",
    images: shots("cosmetic-med", 3),
    kind: { tr: "Kurumsal web sitesi", en: "Company website" },
    summary: {
      tr: "Cilt bakım ürünleri ve cihazları için iki dilli tanıtım sitesi.",
      en: "A bilingual showcase site for skincare products and devices.",
    },
    description: {
      tr: "Cosmetic Med'in ürünlerini ve markasını tek yerde anlatan bir site. Ziyaretçi ürün kataloğuna, marka bilgilerine ve iletişime Türkçe ya da İngilizce ulaşıyor.",
      en: "A site that presents Cosmetic Med's products and brand in one place. Visitors reach the product catalogue, brand information and contact details in Turkish or English.",
    },
    features: {
      tr: ["Türkçe ve İngilizce içerik", "Ürün kataloğu", "Marka ve kurumsal sayfalar", "Telefon ve tablete uyumlu tasarım"],
      en: ["Turkish and English content", "Product catalogue", "Brand and company pages", "Layout that adapts to phones and tablets"],
    },
  },
  {
    slug: "seri-makina",
    title: "Seri Makina",
    color: "#c3cad3",
    live: "https://serimakina.com/",
    stack: ["Next.js", "React"],
    images: shots("seri-makina", 4),
    kind: { tr: "Kurumsal web sitesi", en: "Company website" },
    summary: {
      tr: "Oluklu mukavva ambalaj makinaları üreten bir firmanın kurumsal sitesi.",
      en: "A company website for a maker of corrugated cardboard packaging machines.",
    },
    description: {
      tr: "Seri Makina, oluklu mukavva ambalaj makinaları üretiyor. Site, makinaları çalışırken gösteren videolarla birlikte tanıtıyor. Ziyaretçi ürünleri tam ve yarı otomatik olarak ayırabiliyor, kataloğa ulaşıyor ve firmanın katıldığı fuarları görebiliyor.",
      en: "Seri Makina manufactures corrugated cardboard packaging machines. The site presents them alongside videos of the machines at work. Visitors can switch between fully and semi-automatic models, open the catalogue and see the trade fairs the company has attended.",
    },
    features: {
      tr: ["Tam ve yarı otomatik ürün sayfaları", "Makina videoları", "Fuar arşivi", "Türkçe ve İngilizce içerik", "Katalog, 2. el ve iş başvurusu sayfaları"],
      en: ["Fully and semi-automatic product pages", "Machine videos", "Trade fair archive", "Turkish and English content", "Catalogue, second-hand and job application pages"],
    },
  },
  {
    slug: "val-holding",
    title: "Val Holding",
    color: "#9cc9e8",
    images: shots("val-holding", 3),
    kind: { tr: "Kurumsal web sitesi", en: "Company website" },
    summary: {
      tr: "İthalat ve ihracat yapan bir holding için kurumsal site.",
      en: "A corporate site for an import and export holding.",
    },
    description: {
      tr: "Val Holding'in ithalat ve ihracat alanındaki faaliyetlerini anlatan kurumsal site. Firma profili, hizmet alanları ve iletişim bilgileri ayrı sayfalarda, kolay bulunacak şekilde düzenlendi.",
      en: "A corporate site covering Val Holding's import and export business. The company profile, service areas and contact details each have their own easy-to-find page.",
    },
    features: {
      tr: ["Firma profili", "Hizmet alanları", "İletişim sayfası", "Telefon ve tablete uyumlu tasarım"],
      en: ["Company profile", "Service areas", "Contact page", "Layout that adapts to phones and tablets"],
    },
  },
  {
    slug: "quiz-app",
    title: "Quiz App",
    color: "#c9a7f5",
    live: "https://front-end-quiz-app-next-4iqq.vercel.app/",
    stack: ["React", "JavaScript"],
    images: shots("quiz-app", 5),
    kind: { tr: "Web uygulaması", en: "Web app" },
    summary: {
      tr: "Frontend bilgisini ölçen, dört konulu bir test uygulaması.",
      en: "A quiz app that tests front-end knowledge across four topics.",
    },
    description: {
      tr: "HTML, CSS, JavaScript ve erişilebilirlik konularında onar soruluk testler. Her cevabın doğru olup olmadığı hemen görünüyor, test bitince doğru ve yanlış sayısı çıkıyor.",
      en: "Ten-question quizzes on HTML, CSS, JavaScript and accessibility. Each answer is marked right away, and the totals appear at the end of the quiz.",
    },
    features: {
      tr: ["Dört ayrı konu", "Anında doğru ve yanlış gösterimi", "Test sonu puanı", "Açık ve koyu tema"],
      en: ["Four separate topics", "Instant right or wrong feedback", "Score at the end", "Light and dark themes"],
    },
  },
];

export const getProject = (slug) => projects.find((p) => p.slug === slug);
