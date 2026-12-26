export const site = {
  name: "Berat Dimen",
  url: "https://www.beratdimen.com.tr",
  // Hizmet verilen şehir: yerel aramalarda kullanılır
  city: { tr: "İstanbul", en: "Istanbul" },
  email: "beratefedimen@hotmail.com",
  phone: "+905396729215",
  phoneLabel: "+90 539 672 92 15",
  whatsapp: "905396729215",
  github: "https://github.com/beratdimen",
  linkedin: "https://www.linkedin.com/in/berat-dimen/",
  cv: "/berat-dimen-cv.pdf",
};

export const whatsappLink = (text) =>
  `https://wa.me/${site.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ""}`;

export const navItems = ["services", "projects", "about", "games", "contact"];
